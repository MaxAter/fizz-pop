(function () {
  "use strict";

  var MUTE_STORAGE_KEY = "fizz_pop_muted";
  var MUSIC_MUTE_STORAGE_KEY = "fizz_pop_music_muted";
  var HAPTICS_STORAGE_KEY = "fizz_pop_haptics_enabled";
  var BGM_URL = "bgm-main.m4a";
  var BGM_GAIN = 0.25;
  var BGM_DUCK_GAIN = 0.07;

  function readBoolPref(key, fallback) {
    try {
      var val = window.localStorage && window.localStorage.getItem(key);
      if (val === "1" || val === "true") return true;
      if (val === "0" || val === "false") return false;
    } catch (e) {}
    return fallback;
  }

  function writeBoolPref(key, val) {
    try {
      if (window.localStorage) {
        window.localStorage.setItem(key, val ? "1" : "0");
      }
    } catch (e) {}
  }

  var ctx = null;
  var muted = readBoolPref(MUTE_STORAGE_KEY, false);
  var musicMuted = readBoolPref(MUSIC_MUTE_STORAGE_KEY, false);
  var hapticsEnabled = readBoolPref(HAPTICS_STORAGE_KEY, true);
  var lastHapticTime = 0;
  var noiseBuffer = null;

  var HAPTIC_WEB_MS = {
    selection: 8,
    soft: 10,
    light: 12,
    medium: 20,
    rigid: 24,
    heavy: 34,
    success: [18, 45, 28],
    warning: [20, 40, 20],
    error: [30, 45, 30]
  };

  function triggerHaptic(style, intensity, minGapMs) {
    if (!hapticsEnabled) return;
    var gap = typeof minGapMs === "number" ? minGapMs : (style === "selection" ? 18 : 28);
    var now = (typeof performance !== "undefined" && performance.now) ? performance.now() : Date.now();
    if (gap > 0 && (now - lastHapticTime) < gap) return;
    lastHapticTime = now;

    var s = style || "light";
    var power = typeof intensity === "number" ? Math.min(1, Math.max(0.1, intensity)) : 0.8;

    try {
      if (window.webkit && window.webkit.messageHandlers && window.webkit.messageHandlers.haptics) {
        window.webkit.messageHandlers.haptics.postMessage({ style: s, intensity: power });
        return;
      }
    } catch (e) {}

    try {
      if (typeof navigator !== "undefined" && typeof navigator.vibrate === "function") {
        navigator.vibrate(HAPTIC_WEB_MS[s] || 14);
      }
    } catch (e) {}
  }

  var bgmBuffer = null;
  var bgmRawBytes = null;
  var bgmDecoding = false;
  var bgmSource = null;
  var bgmGain = null;
  var bgmPlaying = false;
  var bgmOffset = 0;
  var bgmStartTime = 0;
  var bgmDuckTimer = null;
  var bgmFallbackEl = null;
  var bgmUnlocked = false;
  var bgmFetchFailed = false;
  var pendingOnRunning = [];

  function flushPendingOnRunning(c) {
    if (!c || c.state !== "running" || pendingOnRunning.length === 0) return;
    var nowMs = Date.now();
    var queue = pendingOnRunning.slice();
    pendingOnRunning = [];
    for (var i = 0; i < queue.length; i++) {
      if (nowMs <= queue[i].expiresAt) {
        try { queue[i].fn(c); } catch (e) {}
      }
    }
  }

  function shouldPlayBgm() {
    if (muted || musicMuted || document.hidden) return false;
    if (bgmUnlocked) return true;
    return Boolean(ctx && ctx.state === "running");
  }

  function resumeContext(c, onRunning) {
    if (!c || c.state === "closed") return;
    if (c.state === "running") {
      if (typeof onRunning === "function") onRunning(c);
      flushPendingOnRunning(c);
      return;
    }
    if (typeof onRunning === "function") {
      pendingOnRunning.push({ fn: onRunning, expiresAt: Date.now() + 3500 });
    }
    try {
      var p = c.resume();
      if (p && typeof p.then === "function") {
        p.then(function () {
          if (c && c.state === "running") {
            bgmUnlocked = true;
            flushPendingOnRunning(c);
            syncBgm();
          }
        }).catch(function () {});
      }
    } catch (e) {}
  }

  function whenContextRunning(fn) {
    if (muted || typeof fn !== "function") return;
    var c = getContext();
    if (!c || c.state === "closed") return;
    if (c.state === "running") {
      fn(c);
    } else {
      resumeContext(c, fn);
    }
  }

  var PENTATONIC = [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5, 1174.66, 1318.5, 1567.98, 1760.0];

  var allSamples = [];

  function decodeSample(sample, c) {
    if (!c || sample.buffer || sample.loading || !sample.rawBytes) return;
    sample.loading = true;
    try {
      var copy = sample.rawBytes.slice(0);
      c.decodeAudioData(
        copy,
        function (decoded) {
          sample.buffer = decoded;
          sample.loading = false;
        },
        function () {
          sample.loading = false;
        }
      );
    } catch (e) {
      sample.loading = false;
    }
  }

  function createSample(url) {
    var sample = {
      url: url,
      buffer: null,
      rawBytes: null,
      loading: false,
      pool: [],
      poolIdx: 0
    };
    allSamples.push(sample);

    try {
      for (var i = 0; i < 4; i++) {
        var el = new Audio(url);
        el.preload = "auto";
        sample.pool.push(el);
      }
    } catch (e) {}

    if (typeof fetch === "function") {
      try {
        fetch(url)
          .then(function (res) {
            if (!res.ok) throw new Error("HTTP " + res.status);
            return res.arrayBuffer();
          })
          .then(function (buf) {
            sample.rawBytes = buf;
            if (ctx) decodeSample(sample, ctx);
          })
          .catch(function () {});
      } catch (e) {}
    }

    return sample;
  }

  var rowPopSample = createSample("sfx-row-pop.wav");
  var tilePressSample = createSample("sfx-tile-press.wav");
  var tileReleaseSample = createSample("sfx-tile-release.wav");
  var hammerSample = createSample("sfx-hammer.wav");
  var comboSample = createSample("sfx-combo.wav");
  var levelClearSample = createSample("sfx-level-clear.wav");
  var activeWinStopper = null;

  function initBgmFallback() {
    if (bgmFallbackEl) return bgmFallbackEl;
    try {
      bgmFallbackEl = new Audio(BGM_URL);
      bgmFallbackEl.loop = true;
      bgmFallbackEl.preload = "auto";
      bgmFallbackEl.volume = BGM_GAIN;
    } catch (e) {
      bgmFallbackEl = null;
    }
    return bgmFallbackEl;
  }

  function decodeBgm(c) {
    if (!c || bgmBuffer || bgmDecoding || !bgmRawBytes) return;
    bgmDecoding = true;
    try {
      var copy = bgmRawBytes.slice(0);
      c.decodeAudioData(
        copy,
        function (decoded) {
          bgmBuffer = decoded;
          bgmDecoding = false;
          syncBgm();
        },
        function () {
          bgmDecoding = false;
          bgmFetchFailed = true;
          syncBgm();
        }
      );
    } catch (e) {
      bgmDecoding = false;
      bgmFetchFailed = true;
    }
  }

  function loadBgm() {
    if (typeof fetch !== "function") {
      bgmFetchFailed = true;
      return;
    }
    try {
      fetch(BGM_URL)
        .then(function (res) {
          if (!res.ok) throw new Error("HTTP " + res.status);
          return res.arrayBuffer();
        })
        .then(function (buf) {
          bgmRawBytes = buf;
          if (ctx) {
            decodeBgm(ctx);
          } else if (!muted && !musicMuted) {
            var c = getContext();
            if (c) {
              decodeBgm(c);
              if (c.state === "running") {
                bgmUnlocked = true;
              }
            }
          }
        })
        .catch(function () {
          bgmFetchFailed = true;
          syncBgm();
        });
    } catch (e) {
      bgmFetchFailed = true;
    }
  }

  function clearDuckTimer() {
    if (bgmDuckTimer) {
      clearTimeout(bgmDuckTimer);
      bgmDuckTimer = null;
    }
  }

  function stopBgm(fadeSec) {
    clearDuckTimer();
    if (bgmFallbackEl) {
      try { bgmFallbackEl.pause(); } catch (e) {}
    }
    if (!bgmPlaying && !bgmSource) return;
    var src = bgmSource;
    bgmSource = null;
    bgmPlaying = false;

    if (ctx && bgmBuffer && bgmBuffer.duration > 0) {
      var elapsed = Math.max(0, ctx.currentTime - bgmStartTime);
      bgmOffset = (bgmOffset + elapsed) % bgmBuffer.duration;
    }

    if (src) {
      var dur = typeof fadeSec === "number" ? fadeSec : 0;
      if (ctx && bgmGain && dur > 0) {
        try {
          var now = ctx.currentTime;
          bgmGain.gain.cancelScheduledValues(now);
          bgmGain.gain.setValueAtTime(Math.max(0.0001, bgmGain.gain.value), now);
          bgmGain.gain.exponentialRampToValueAtTime(0.0001, now + dur);
          src.stop(now + dur + 0.02);
          return;
        } catch (e) {}
      }
      try { src.stop(); } catch (e) {}
    }
  }

  function startBgm() {
    if (muted || musicMuted || document.hidden || bgmPlaying) return;
    if (!shouldPlayBgm()) return;

    var AudioCtx = window.AudioContext || window.webkitAudioContext;
    var c = getContext();
    if (c && bgmBuffer) {
      if (c.state !== "running") {
        resumeContext(c, function () {
          if (!bgmPlaying && shouldPlayBgm()) {
            startBgm();
          }
        });
        return;
      }
      try {
        if (bgmSource) {
          try { bgmSource.stop(); } catch (e) {}
          bgmSource = null;
        }
        if (!bgmGain) {
          bgmGain = c.createGain();
          bgmGain.connect(c.destination);
        }
        var now = c.currentTime;
        var startOff = bgmBuffer.duration > 0 ? (bgmOffset % bgmBuffer.duration) : 0;
        var src = c.createBufferSource();
        src.buffer = bgmBuffer;
        src.loop = true;
        src.connect(bgmGain);

        bgmGain.gain.cancelScheduledValues(now);
        bgmGain.gain.setValueAtTime(0.0001, now);
        bgmGain.gain.exponentialRampToValueAtTime(BGM_GAIN, now + 0.25);

        src.start(now, startOff);
        bgmSource = src;
        bgmStartTime = now;
        bgmUnlocked = true;
        bgmPlaying = true;
        return;
      } catch (e) {
        bgmPlaying = false;
      }
    }

    if ((bgmFetchFailed || !AudioCtx) && !bgmPlaying && bgmUnlocked) {
      var el = initBgmFallback();
      if (el) {
        try {
          el.volume = BGM_GAIN;
          var p = el.play();
          if (p && typeof p.then === "function") {
            p.then(function () { bgmPlaying = true; })
              .catch(function () { bgmPlaying = false; });
          } else {
            bgmPlaying = true;
          }
        } catch (e) {
          bgmPlaying = false;
        }
      }
    }
  }

  function syncBgm() {
    if (muted || musicMuted || document.hidden) {
      stopBgm(document.hidden ? 0 : 0.1);
    } else if (shouldPlayBgm()) {
      startBgm();
    }
  }

  function unduckBgm() {
    clearDuckTimer();
    if (muted || musicMuted || !bgmPlaying) return;
    if (ctx && bgmGain) {
      try {
        var now = ctx.currentTime;
        bgmGain.gain.cancelScheduledValues(now);
        bgmGain.gain.setValueAtTime(Math.max(0.0001, bgmGain.gain.value), now);
        bgmGain.gain.linearRampToValueAtTime(BGM_GAIN, now + 0.25);
      } catch (e) {}
    } else if (bgmFallbackEl) {
      try { bgmFallbackEl.volume = BGM_GAIN; } catch (e) {}
    }
  }

  function duckBgm(durationMs) {
    if (muted || musicMuted || !bgmPlaying) return;
    clearDuckTimer();
    if (ctx && bgmGain) {
      try {
        var now = ctx.currentTime;
        bgmGain.gain.cancelScheduledValues(now);
        bgmGain.gain.setValueAtTime(Math.max(0.0001, bgmGain.gain.value), now);
        bgmGain.gain.linearRampToValueAtTime(BGM_DUCK_GAIN, now + 0.15);
      } catch (e) {}
    } else if (bgmFallbackEl) {
      try { bgmFallbackEl.volume = BGM_DUCK_GAIN; } catch (e) {}
    }
    bgmDuckTimer = setTimeout(unduckBgm, durationMs || 4300);
  }

  // Watchdog: iOS WebKit can leave the AudioContext "running" with a frozen clock
  // after the app returns from the background. Kick it with suspend() -> resume().
  var wdTimer = null, wdLastT = -1, wdBusy = false, wdFixes = 0;
  function audioWatchdogTick() {
    if (!ctx || document.hidden || muted || wdBusy) return;
    var st = ctx.state;
    if (st === "running") {
      var t = ctx.currentTime;
      if (t === wdLastT) {
        wdBusy = true; wdFixes += 1;
        var c = ctx;
        stopBgm(0);
        c.suspend().then(function () {
          setTimeout(function () {
            c.resume().then(function () { wdBusy = false; wdLastT = -1; syncBgm(); })
                      .catch(function () { wdBusy = false; });
          }, 200);
        }).catch(function () { wdBusy = false; });
        return;
      }
      wdLastT = t;
    } else if (st === "interrupted" || st === "suspended") {
      wdLastT = -1;
      try { ctx.resume().then(function () { syncBgm(); }).catch(function () {}); } catch (e) {}
    }
  }
  function startAudioWatchdog() { if (!wdTimer) { wdLastT = -1; wdTimer = setInterval(audioWatchdogTick, 700); } }
  function stopAudioWatchdog() { if (wdTimer) { clearInterval(wdTimer); wdTimer = null; } wdBusy = false; wdLastT = -1; }

  function getContext() {
    if (muted) return null;
    try {
      if (!ctx) {
        var AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) return null;
        ctx = new AudioCtx();
        ctx.onstatechange = function () {
          if (!ctx) return;
          if (ctx.state !== "running") {
            stopBgm(0);
          } else {
            bgmUnlocked = true;
            flushPendingOnRunning(ctx);
            if (!muted && !musicMuted && !document.hidden) {
              startBgm();
            }
          }
        };
        startAudioWatchdog();
      }
      if (ctx.state !== "running" && ctx.state !== "closed") {
        resumeContext(ctx);
      }
      for (var i = 0; i < allSamples.length; i++) {
        if (allSamples[i].rawBytes && !allSamples[i].buffer) {
          decodeSample(allSamples[i], ctx);
        }
      }
      if (bgmRawBytes && !bgmBuffer) {
        decodeBgm(ctx);
      }
      return ctx;
    } catch (e) {
      return null;
    }
  }

  if (!muted && !musicMuted) {
    getContext();
  }
  loadBgm();

  function playSample(sample, gainVal, rate, registerStop) {
    if (muted) return false;
    var c = getContext();
    if (c && sample.buffer) {
      try {
        var src = c.createBufferSource();
        src.buffer = sample.buffer;
        src.playbackRate.value = rate || 1.0;
        var g = c.createGain();
        g.gain.setValueAtTime(gainVal || 0.8, c.currentTime);
        src.connect(g);
        g.connect(c.destination);
        src.start(c.currentTime);
        if (registerStop) {
          registerStop(function () {
            try { src.stop(); } catch (err) {}
          });
        }
        return true;
      } catch (e) {}
    }
    if (sample.pool.length > 0) {
      try {
        var el = sample.pool[sample.poolIdx];
        sample.poolIdx = (sample.poolIdx + 1) % sample.pool.length;
        el.currentTime = 0;
        el.volume = gainVal || 0.8;
        el.playbackRate = rate || 1.0;
        var p = el.play();
        if (p && typeof p.catch === "function") p.catch(function () {});
        if (registerStop) {
          registerStop(function () {
            try {
              el.pause();
              el.currentTime = 0;
            } catch (err) {}
          });
        }
        return true;
      } catch (e) {}
    }
    return false;
  }

  function getNoiseBuffer(c) {
    if (noiseBuffer) return noiseBuffer;
    var length = Math.floor(c.sampleRate * 0.25);
    var buffer = c.createBuffer(1, length, c.sampleRate);
    var data = buffer.getChannelData(0);
    for (var i = 0; i < length; i++) {
      data[i] = Math.random() * 2 - 1;
    }
    noiseBuffer = buffer;
    return buffer;
  }

  function playTone(freqStart, freqEnd, duration, type, gainVal, delay) {
    var c = getContext();
    if (!c) return;
    try {
      var t = c.currentTime + (delay || 0);
      var osc = c.createOscillator();
      var g = c.createGain();
      osc.type = type || "sine";
      osc.frequency.setValueAtTime(freqStart, t);
      if (freqEnd && freqEnd !== freqStart) {
        osc.frequency.exponentialRampToValueAtTime(Math.max(20, freqEnd), t + duration);
      }
      g.gain.setValueAtTime(0.0001, t);
      g.gain.linearRampToValueAtTime(gainVal || 0.14, t + 0.012);
      g.gain.exponentialRampToValueAtTime(0.0001, t + duration);
      osc.connect(g);
      g.connect(c.destination);
      osc.start(t);
      osc.stop(t + duration + 0.02);
    } catch (e) {}
  }

  function playFizz(duration, gainVal, cutoff, delay) {
    var c = getContext();
    if (!c) return;
    try {
      var t = c.currentTime + (delay || 0);
      var src = c.createBufferSource();
      src.buffer = getNoiseBuffer(c);
      var filter = c.createBiquadFilter();
      filter.type = "highpass";
      filter.frequency.setValueAtTime(cutoff || 2800, t);
      var g = c.createGain();
      g.gain.setValueAtTime(0.0001, t);
      g.gain.linearRampToValueAtTime(gainVal || 0.08, t + 0.01);
      g.gain.exponentialRampToValueAtTime(0.0001, t + duration);
      src.connect(filter);
      filter.connect(g);
      g.connect(c.destination);
      src.start(t);
      src.stop(t + duration + 0.02);
    } catch (e) {}
  }

  window.FizzAudio = {
    unlock: function () {
      bgmUnlocked = true;
      var c = getContext();
      if (c && c.state !== "running" && c.state !== "closed") {
        resumeContext(c, function () {
          syncBgm();
        });
      } else {
        syncBgm();
      }
    },
    onAppActive: function () {
      if (muted) return;
      var c = getContext();
      startAudioWatchdog();
      setTimeout(audioWatchdogTick, 350);
      if (!c) {
        syncBgm();
        return;
      }
      if (c.state !== "running" && c.state !== "closed") {
        resumeContext(c, function () {
          syncBgm();
        });
      } else {
        bgmUnlocked = true;
        flushPendingOnRunning(c);
        syncBgm();
      }
    },
    whenReady: whenContextRunning,
    getDebugState: function () {
      return {
        contextState: ctx ? ctx.state : "none",
        bgmPlaying: bgmPlaying,
        bgmDecoded: Boolean(bgmBuffer),
        bgmUnlocked: bgmUnlocked,
        muted: muted,
        musicMuted: musicMuted,
        wdFixes: wdFixes
      };
    },
    isMuted: function () {
      return muted;
    },
    isMusicMuted: function () {
      return musicMuted;
    },
    toggleMute: function () {
      muted = !muted;
      writeBoolPref(MUTE_STORAGE_KEY, muted);
      if (muted) {
        this.stopWin();
        stopBgm(0.08);
      } else {
        bgmUnlocked = true;
        getContext();
        syncBgm();
      }
      return muted;
    },
    toggleMusicMute: function () {
      if (muted) {
        muted = false;
        musicMuted = false;
        writeBoolPref(MUTE_STORAGE_KEY, muted);
        writeBoolPref(MUSIC_MUTE_STORAGE_KEY, musicMuted);
        bgmUnlocked = true;
        getContext();
        syncBgm();
        return musicMuted;
      }
      musicMuted = !musicMuted;
      writeBoolPref(MUSIC_MUTE_STORAGE_KEY, musicMuted);
      if (musicMuted) {
        stopBgm(0.12);
      } else {
        bgmUnlocked = true;
        getContext();
        syncBgm();
      }
      return musicMuted;
    },
    playTilePress: function () {
      triggerHaptic("soft", 0.55);
      playSample(tilePressSample, 0.78, 1.0);
    },
    playTileRelease: function () {
      playSample(tileReleaseSample, 0.78, 1.0);
    },
    playSwap: function () {
      triggerHaptic("light", 0.65);
      playTone(320, 540, 0.09, "sine", 0.09);
    },
    playInvalid: function () {
      triggerHaptic("warning");
      playTone(210, 150, 0.1, "triangle", 0.11, 0);
      playTone(170, 120, 0.11, "triangle", 0.1, 0.08);
    },
    playPop: function (comboStep) {
      var step = Math.max(1, comboStep || 1);
      if (step >= 4) {
        triggerHaptic("rigid", 0.92);
      } else if (step >= 2) {
        triggerHaptic("medium", 0.78);
      } else {
        triggerHaptic("light", 0.65);
      }
      if (muted) return;
      var rate = 1.0 + Math.min(0.32, (step - 1) * 0.055);
      var playedSample = playSample(rowPopSample, 0.85, rate);

      if (!playedSample) {
        var idx = Math.min(PENTATONIC.length - 1, step - 1);
        var base = PENTATONIC[idx];
        playTone(base * 0.65, base * 1.35, 0.12, "sine", 0.15, 0);
        playFizz(0.09, 0.065, 3400, 0.01);
      }
    },
    playCombo: function (comboStep) {
      var step = Math.max(2, comboStep || 2);
      triggerHaptic("heavy", Math.min(1.0, 0.72 + (step - 2) * 0.1));
      if (muted) return;
      var rate = 1.0 + Math.min(0.24, (step - 2) * 0.05);
      playSample(comboSample, 0.88, rate);
    },
    playCapBlast: function () {
      triggerHaptic("heavy", 0.95);
      playTone(900, 240, 0.16, "triangle", 0.16, 0);
      playTone(1450, 720, 0.12, "sine", 0.11, 0.02);
      playFizz(0.22, 0.13, 2200, 0);
    },
    playRainbowZap: function () {
      triggerHaptic("heavy", 1.0);
      setTimeout(function () { triggerHaptic("rigid", 0.85, 0); }, 75);
      var notes = [523.25, 659.25, 783.99, 1046.5, 1318.5, 1567.98];
      for (var i = 0; i < notes.length; i++) {
        playTone(notes[i], notes[i] * 1.12, 0.14, "triangle", 0.1, i * 0.035);
      }
      playFizz(0.25, 0.12, 3200, 0.02);
    },
    playBoosterArm: function () {
      triggerHaptic("selection", 0.7, 18);
      playTone(660, 990, 0.08, "sine", 0.1, 0);
    },
    playWheelTick: function (pitchFactor) {
      triggerHaptic("selection", 0.65, 18);
      playTone(780 * (pitchFactor || 1), 390, 0.032, "triangle", 0.11, 0);
    },
    playHammer: function () {
      triggerHaptic("heavy", 1.0);
      if (playSample(hammerSample, 0.9, 1.0)) return;
      playTone(180, 68, 0.16, "sawtooth", 0.15, 0);
      playTone(720, 1280, 0.11, "triangle", 0.11, 0.02);
      playFizz(0.14, 0.1, 2600, 0.02);
    },
    playRocket: function () {
      triggerHaptic("rigid", 0.95);
      playTone(300, 1400, 0.2, "sawtooth", 0.11, 0);
      playFizz(0.22, 0.12, 2400, 0.04);
    },
    playShuffle: function () {
      triggerHaptic("light", 0.55, 0);
      setTimeout(function () { triggerHaptic("light", 0.55, 0); }, 55);
      setTimeout(function () { triggerHaptic("light", 0.55, 0); }, 110);
      var freqs = [440, 554, 659, 880];
      for (var i = 0; i < freqs.length; i++) {
        playTone(freqs[i], freqs[i] * 1.15, 0.08, "sine", 0.09, i * 0.045);
      }
    },
    stopWin: function () {
      if (activeWinStopper) {
        activeWinStopper();
        activeWinStopper = null;
      }
      unduckBgm();
    },
    playReward: function () {
      triggerHaptic("success");
      var chord = [523.25, 659.25, 783.99, 1046.5];
      for (var i = 0; i < chord.length; i++) {
        playTone(chord[i], chord[i] * 1.02, 0.32, "triangle", 0.12, i * 0.09);
      }
      playFizz(0.25, 0.08, 3500, 0.2);
    },
    playWin: function () {
      triggerHaptic("success");
      setTimeout(function () { triggerHaptic("medium", 0.8, 0); }, 160);
      this.stopWin();
      var played = playSample(levelClearSample, 0.88, 1.0, function (stopper) {
        activeWinStopper = stopper;
      });
      if (!played) {
        this.playReward();
      } else {
        duckBgm(4300);
      }
    },
    playLose: function () {
      triggerHaptic("error");
      playTone(392, 349, 0.18, "triangle", 0.11, 0);
      playTone(330, 262, 0.28, "triangle", 0.11, 0.18);
    }
  };

  window.FizzHaptics = {
    trigger: triggerHaptic,
    isEnabled: function () {
      return hapticsEnabled;
    },
    setEnabled: function (enabled) {
      hapticsEnabled = !!enabled;
      writeBoolPref(HAPTICS_STORAGE_KEY, hapticsEnabled);
      return hapticsEnabled;
    }
  };

  function handleGestureUnlock() {
    if (window.FizzAudio) window.FizzAudio.unlock();
  }

  window.addEventListener("pointerdown", handleGestureUnlock, { passive: true });
  window.addEventListener("touchstart", handleGestureUnlock, { passive: true });
  window.addEventListener("keydown", handleGestureUnlock, { passive: true });

  document.addEventListener("visibilitychange", function () {
    if (document.hidden) {
      stopAudioWatchdog();
      stopBgm(0);
    } else {
      startAudioWatchdog();
      if (window.FizzAudio && window.FizzAudio.onAppActive) {
        window.FizzAudio.onAppActive();
      }
    }
  });

  window.addEventListener("pageshow", function () {
    if (window.FizzAudio && window.FizzAudio.onAppActive) {
      window.FizzAudio.onAppActive();
    }
  });

  window.addEventListener("focus", function () {
    if (!document.hidden && window.FizzAudio && window.FizzAudio.onAppActive) {
      window.FizzAudio.onAppActive();
    }
  });

  window.addEventListener("pagehide", function () {
    stopBgm(0);
  });
})();
