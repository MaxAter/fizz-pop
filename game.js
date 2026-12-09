(function () {
  "use strict";

  var COLS = 7;
  var ROWS = 9;
  var NUM_COLORS = 5;

  var THEME_TILE_PALETTES = {
    classic: {
      boardA: "rgba(26, 36, 98, 0.72)",
      boardB: "rgba(38, 52, 128, 0.76)",
      tileRadiusRatio: 0.44,
      cellRadiusRatio: 0.2,
      rimWidth: 1.6,
      shadowBlur: 7,
      finish: "classic",
      colors: [
        { name: "red",    top: "#ff7285", mid: "#ff2a55", bot: "#b80d38", rim: "#ffbec8", glow: "rgba(255, 42, 85, 0.58)" },
        { name: "green",  top: "#9eff52", mid: "#35d41c", bot: "#14870a", rim: "#d5ffab", glow: "rgba(53, 212, 28, 0.58)" },
        { name: "blue",   top: "#63d8ff", mid: "#1588ff", bot: "#0948b5", rim: "#b8eeff", glow: "rgba(21, 136, 255, 0.58)" },
        { name: "yellow", top: "#fff266", mid: "#ffbe0b", bot: "#d97b00", rim: "#fff9b8", glow: "rgba(255, 190, 11, 0.58)" },
        { name: "purple", top: "#df7bff", mid: "#9e25ff", bot: "#5909ab", rim: "#f2c4ff", glow: "rgba(158, 37, 255, 0.58)" }
      ]
    },
    neon: {
      boardA: "rgba(10, 14, 44, 0.86)",
      boardB: "rgba(20, 22, 68, 0.88)",
      tileRadiusRatio: 0.44,
      cellRadiusRatio: 0.2,
      rimWidth: 1.8,
      shadowBlur: 12,
      finish: "neon",
      colors: [
        { name: "red",    top: "#ff6ea8", mid: "#ff1468", bot: "#9c0044", rim: "#ff99cc", glow: "rgba(255, 20, 120, 0.88)" },
        { name: "green",  top: "#8cff80", mid: "#15f55c", bot: "#008f3d", rim: "#b8ffb8", glow: "rgba(21, 245, 92, 0.86)" },
        { name: "blue",   top: "#78f5ff", mid: "#00c8ff", bot: "#0055c9", rim: "#bdfaff", glow: "rgba(0, 210, 255, 0.90)" },
        { name: "yellow", top: "#fff778", mid: "#ffd000", bot: "#c97400", rim: "#fffcb5", glow: "rgba(255, 214, 10, 0.86)" },
        { name: "purple", top: "#ea85ff", mid: "#b829ff", bot: "#5b00b8", rim: "#f5c2ff", glow: "rgba(184, 41, 255, 0.88)" }
      ]
    },
    sunset: {
      boardA: "rgba(56, 18, 44, 0.80)",
      boardB: "rgba(78, 28, 56, 0.84)",
      tileRadiusRatio: 0.44,
      cellRadiusRatio: 0.2,
      rimWidth: 1.7,
      shadowBlur: 7,
      finish: "sunset",
      colors: [
        { name: "red",    top: "#ff8c73", mid: "#f03e4d", bot: "#a3142e", rim: "#ffd4c2", glow: "rgba(255, 90, 82, 0.62)" },
        { name: "green",  top: "#c4ff6b", mid: "#63c924", bot: "#2a7d10", rim: "#e9ffb8", glow: "rgba(116, 214, 46, 0.56)" },
        { name: "blue",   top: "#7ce8e0", mid: "#1fa8c9", bot: "#105c85", rim: "#c4f7f2", glow: "rgba(42, 184, 209, 0.58)" },
        { name: "yellow", top: "#ffeb85", mid: "#ffa21a", bot: "#cc5c00", rim: "#fff5bd", glow: "rgba(255, 174, 42, 0.65)" },
        { name: "purple", top: "#f58cd4", mid: "#bd339e", bot: "#6e1163", rim: "#ffc7ed", glow: "rgba(209, 68, 168, 0.60)" }
      ]
    },
    obsidian_gold: {
      boardA: "rgba(16, 16, 22, 0.90)",
      boardB: "rgba(27, 26, 35, 0.92)",
      tileRadiusRatio: 0.42,
      cellRadiusRatio: 0.18,
      rimWidth: 2.1,
      shadowBlur: 9,
      finish: "obsidian_gold",
      colors: [
        { name: "red",    top: "#d9485f", mid: "#9e1430", bot: "#4d0516", rim: "#f5cd62", glow: "rgba(245, 205, 98, 0.52)" },
        { name: "green",  top: "#59c472", mid: "#14803e", bot: "#073d1d", rim: "#f5cd62", glow: "rgba(245, 205, 98, 0.52)" },
        { name: "blue",   top: "#4fa8e8", mid: "#1352a6", bot: "#072352", rim: "#f5cd62", glow: "rgba(245, 205, 98, 0.52)" },
        { name: "yellow", top: "#ffe07d", mid: "#c78612", bot: "#694104", rim: "#fff0ad", glow: "rgba(255, 214, 92, 0.66)" },
        { name: "purple", top: "#b569e6", mid: "#6b1ea8", bot: "#2f0952", rim: "#f5cd62", glow: "rgba(245, 205, 98, 0.52)" }
      ]
    },
    retro_arcade: {
      boardA: "rgba(20, 7, 48, 0.88)",
      boardB: "rgba(33, 12, 72, 0.92)",
      tileRadiusRatio: 0.16,
      cellRadiusRatio: 0.08,
      rimWidth: 2.2,
      shadowBlur: 0,
      finish: "retro_arcade",
      colors: [
        { name: "red",    top: "#ff3355", mid: "#ff1744", bot: "#d50032", rim: "#ffffff", glow: "rgba(255, 23, 68, 0.65)" },
        { name: "green",  top: "#39ff14", mid: "#00e639", bot: "#00b32c", rim: "#ffffff", glow: "rgba(0, 230, 57, 0.65)" },
        { name: "blue",   top: "#00e5ff", mid: "#00a2ff", bot: "#0066e6", rim: "#ffffff", glow: "rgba(0, 200, 255, 0.65)" },
        { name: "yellow", top: "#fff01f", mid: "#ffd500", bot: "#eb9e00", rim: "#ffffff", glow: "rgba(255, 213, 0, 0.65)" },
        { name: "purple", top: "#df40ff", mid: "#b01aff", bot: "#7c00d9", rim: "#ffffff", glow: "rgba(176, 26, 255, 0.65)" }
      ]
    }
  };

  var COLORS = THEME_TILE_PALETTES.classic.colors;
  var cachedThemeId = null;

  var BOOSTER_TEXT = {
    hammer: "Tap any tile to SMASH!",
    rocket: "Tap any tile to blast ROW & COLUMN!",
    rainbow: "Tap any gummy to zap ALL of its color!"
  };

  var appEl = document.getElementById("app");
  var stageEl = document.getElementById("board-stage");
  var bgCanvas = document.getElementById("bg-canvas");
  var bgCtx = bgCanvas.getContext("2d");
  var canvas = document.getElementById("game-canvas");
  var ctx = canvas.getContext("2d");
  var fxCanvas = document.getElementById("fx-overlay");
  var fxCtx = fxCanvas.getContext("2d");

  var dom = {
    level: document.getElementById("hud-level"),
    waveTag: document.getElementById("hud-wave-tag"),
    moves: document.getElementById("hud-moves"),
    movesCard: document.getElementById("moves-card"),
    coins: document.getElementById("hud-coins"),
    score: document.getElementById("hud-score"),
    scorePill: document.querySelector(".score-pill"),
    scoreFill: document.getElementById("score-fill"),
    hearts: document.getElementById("hud-hearts"),
    feverWrap: document.getElementById("fever-wrap"),
    feverFill: document.getElementById("fever-fill"),
    feverLabel: document.getElementById("fever-label"),
    btnMusic: document.getElementById("btn-music"),
    btnMute: document.getElementById("btn-mute"),
    btnRestart: document.getElementById("btn-restart"),
    boosterBanner: document.getElementById("booster-banner"),
    boosterBannerText: document.getElementById("booster-banner-text"),
    btnCancelBooster: document.getElementById("btn-cancel-booster"),
    boosterBtns: document.querySelectorAll(".booster-btn"),
    counts: {
      hammer: document.getElementById("count-hammer"),
      rocket: document.getElementById("count-rocket"),
      rainbow: document.getElementById("count-rainbow"),
      shuffle: document.getElementById("count-shuffle")
    },
    modalOverlay: document.getElementById("modal-overlay"),
    modalWin: document.getElementById("modal-win"),
    winRibbon: document.getElementById("win-ribbon"),
    modalLose: document.getElementById("modal-lose"),
    modalRestart: document.getElementById("modal-restart"),
    restartModalSub: document.getElementById("restart-modal-sub"),
    btnCloseRestart: document.getElementById("btn-close-restart"),
    btnCancelRestart: document.getElementById("btn-cancel-restart"),
    btnConfirmRestart: document.getElementById("btn-confirm-restart"),
    loseStreakWarning: document.getElementById("lose-streak-warning"),
    winStars: document.getElementById("win-stars"),
    winScore: document.getElementById("win-score"),
    winCoins: document.getElementById("win-coins"),
    winBoosterReward: document.getElementById("win-booster-reward"),
    loseScore: document.getElementById("lose-score"),
    btnNextLevel: document.getElementById("btn-next-level"),
    btnClutchSpin: document.getElementById("btn-clutch-spin"),
    btnBuyMoves: document.getElementById("btn-buy-moves"),
    btnRetryLevel: document.getElementById("btn-retry-level"),
    nearMissPill: document.getElementById("near-miss-pill")
  };

  var save = window.FizzMeta.getSave();
  var persistSave = window.FizzMeta.persist;

  var board = [];
  var nextPieceId = 1;
  var state = "IDLE"; // IDLE | SWAPPING | REVERTING | RESOLVING | FALLING | BONUS | MODAL
  var priorState = "IDLE";
  var resultModal = null; // "win" | "lose"
  var currentLevel = 1;
  var pendingSpawns = [];
  var isDailyMode = false;
  var dailyDateStr = null;
  var currentWave = "power";
  var activeRng = Math.random;

  var bonusShotsRemaining = 0;
  var bonusExcessMoves = 0;
  var bonusShotTimer = 0;
  var bonusDoneTimer = 0;
  var clutchSpinning = false;

  var score = 0;
  var displayScore = 0;
  var levelTarget = 3200;
  var moves = 22;
  var heartCommittedThisLevel = false;
  var failRecordedThisLevel = false;
  var continuesUsedThisLevel = 0;
  var CONTINUE_COSTS = [500, 900, 1200];
  var comboCount = 0;
  var armedBooster = null;
  var selectedCell = null;
  var hintMove = null;
  var lastActionTime = performance.now();

  // Fizz Fever state
  var fever = 0;
  var feverTimer = 0;
  var FEVER_DURATION = 10.0;

  // Sizing & animation state
  var dpr = 1;
  var fxDpr = 1;
  var bgDpr = 1;
  var boardW = 320;
  var boardH = 410;
  var cellSize = 44;
  var padPx = 5;
  var fxW = 430;
  var fxH = 860;
  var cachedCanvasRect = null;
  var cachedAppRect = null;
  var cachedWrapRect = null;
  var boardBgSprite = null;
  var tileSprites = [];
  var tileSpriteSize = 64;
  var bubbleSpriteMap = {};
  var bgBubbleSpriteMap = {};
  var feverOrbSprite = null;
  var coinOrbSprite = null;
  var fxCanvasDirty = true;
  var lastBgRenderTime = 0;
  var lastBgStateKey = "";
  var lastFeverText = "";
  var lastFeverPct = -1;

  var swapAnim = null;
  var fallTimer = 0;
  var resolveTimer = 0;
  var hitStopUntil = 0;
  var shakeTime = 0;
  var shakeAmp = 0;
  var spotlightAlpha = 0;

  // Board FX
  var particles = [];
  var lightningArcs = [];
  var beams = [];
  var shockwaves = [];
  var popups = [];
  var banners = [];

  // App-wide overlay FX (arcing coins, fever orbs, confetti, edge bubble bursts)
  var flyingOrbs = [];
  var confetti = [];
  var edgeBubbles = [];

  // Living background state
  var BURST_PALETTE = ["#ff2e93", "#00e5ff", "#ffe600", "#4dff5e", "#b84dff", "#ff7b00"];
  var bgBubbles = [];
  var bgBlobs = [
    { ax: 0.25, ay: 0.22, sx: 0.31, sy: 0.23, r: 0.36, phase: 0.0 },
    { ax: 0.78, ay: 0.34, sx: 0.24, sy: 0.35, r: 0.34, phase: 1.4 },
    { ax: 0.32, ay: 0.72, sx: 0.28, sy: 0.22, r: 0.38, phase: 2.7 },
    { ax: 0.72, ay: 0.78, sx: 0.34, sy: 0.27, r: 0.32, phase: 4.1 },
    { ax: 0.50, ay: 0.50, sx: 0.19, sy: 0.29, r: 0.40, phase: 5.3 }
  ];

  function initBgBubbles() {
    bgBubbles = [];
    for (var i = 0; i < 42; i++) {
      var layer = i < 18 ? 0 : (i < 34 ? 1 : 2);
      var rad = layer === 0 ? (2.4 + Math.random() * 1.8) : (layer === 1 ? (6 + Math.random() * 5) : (14 + Math.random() * 10));
      var spd = layer === 0 ? (58 + Math.random() * 35) : (layer === 1 ? (32 + Math.random() * 22) : (16 + Math.random() * 12));
      bgBubbles.push({
        x: Math.random(),
        y: Math.random(),
        r: rad,
        vy: spd,
        swayAmp: layer === 0 ? 4 : (layer === 1 ? 10 : 14),
        swayFreq: 1.1 + Math.random() * 1.4,
        phase: Math.random() * Math.PI * 2,
        layer: layer,
        tint: BURST_PALETTE[i % BURST_PALETTE.length]
      });
    }
  }
  initBgBubbles();

  var pointerState = {
    active: false,
    pointerId: null,
    startX: 0,
    startY: 0,
    cell: null,
    swapped: false,
    hasPressedTile: false
  };

  function getLevelConfig(lvl, daily) {
    if (daily) {
      return { target: 4200, moves: 22, wave: "daily" };
    }
    var wave = window.FizzMeta.getWaveType(lvl);
    var baseTarget = 3200 + (lvl - 1) * 1600;
    var baseMoves = Math.max(18, 22 - Math.floor((lvl - 1) / 4));
    var fails = window.FizzMeta.getConsecutiveFails();
    if ((save.winStreak || 0) >= 5 && wave !== "bonus") {
      baseTarget = Math.round(baseTarget * 1.06);
    }
    var pityMoves = fails >= 3 ? 2 : 0;

    if (wave === "hard") {
      return { target: Math.round(baseTarget * 1.18), moves: Math.max(17, baseMoves - 2) + pityMoves, wave: "hard" };
    }
    if (wave === "bonus") {
      return { target: Math.round(baseTarget * 0.9), moves: baseMoves + 2 + pityMoves, wave: "bonus" };
    }
    return { target: baseTarget, moves: baseMoves + pityMoves, wave: "power" };
  }

  function createPiece(color, r, c, special, startY) {
    return {
      id: nextPieceId++,
      color: color,
      special: special || null,
      ice: 0,
      x: c,
      y: typeof startY === "number" ? startY : r,
      targetX: c,
      targetY: r,
      velY: 0,
      scaleX: 1,
      scaleY: 1,
      offsetX: 0,
      offsetY: 0,
      velOffX: 0,
      velOffY: 0,
      alpha: 1,
      rot: 0,
      clearing: false,
      clearElapsed: 0,
      clearDelay: 0,
      popped: false,
      trail: []
    };
  }

  function randomColor() {
    return Math.floor(activeRng() * NUM_COLORS);
  }

  function createPlayableBoard(rngFn) {
    var rng = rngFn || Math.random;
    var pityCluster = !isDailyMode && window.FizzMeta.getConsecutiveFails() >= 2;
    var grid = [];
    for (var attempt = 0; attempt < 40; attempt++) {
      grid = [];
      for (var r = 0; r < ROWS; r++) {
        grid[r] = [];
        for (var c = 0; c < COLS; c++) {
          var forbidden = {};
          if (c >= 2 && grid[r][c - 1].color === grid[r][c - 2].color) {
            forbidden[grid[r][c - 1].color] = true;
          }
          if (r >= 2 && grid[r - 1][c].color === grid[r - 2][c].color) {
            forbidden[grid[r - 1][c].color] = true;
          }
          var pool = [];
          for (var k = 0; k < NUM_COLORS; k++) {
            if (!forbidden[k]) pool.push(k);
          }
          var col = pool[Math.floor(rng() * pool.length)];
          if (pityCluster && rng() < 0.36) {
            var nChoices = [];
            if (c > 0 && !forbidden[grid[r][c - 1].color]) nChoices.push(grid[r][c - 1].color);
            if (r > 0 && !forbidden[grid[r - 1][c].color]) nChoices.push(grid[r - 1][c].color);
            if (nChoices.length > 0) col = nChoices[Math.floor(rng() * nChoices.length)];
          }
          grid[r][c] = createPiece(col, r, c, null, r - 1.4);
        }
      }
      if (findValidMove(grid)) return grid;
    }
    return grid;
  }

  function pickAdaptiveRefillColor(r, c) {
    if (!isDailyMode && window.FizzMeta.getConsecutiveFails() >= 2 && activeRng() < 0.36) {
      var neighbors = [];
      if (r + 1 < ROWS && board[r + 1][c] && board[r + 1][c].color >= 0) neighbors.push(board[r + 1][c].color);
      if (c > 0 && board[r][c - 1] && board[r][c - 1].color >= 0) neighbors.push(board[r][c - 1].color);
      if (neighbors.length > 0) return neighbors[Math.floor(activeRng() * neighbors.length)];
    }
    return randomColor();
  }

  function placeStartingSpecial(specialType, rngFn) {
    var rng = rngFn || Math.random;
    var pool = [];
    for (var r = 1; r < ROWS - 1; r++) {
      for (var c = 1; c < COLS - 1; c++) {
        var p = board[r][c];
        if (p && !p.special && p.ice === 0) pool.push({ r: r, c: c });
      }
    }
    if (pool.length === 0) return;
    var pick = pool[Math.floor(rng() * pool.length)];
    var tile = board[pick.r][pick.c];
    tile.special = specialType;
    if (specialType === "rainbow") tile.color = -1;
  }

  function isMatchable(p) {
    return p && !p.clearing && p.special !== "rainbow" && p.color >= 0;
  }

  function findRuns(grid) {
    var hRuns = [];
    var vRuns = [];

    for (var r = 0; r < ROWS; r++) {
      var c = 0;
      while (c < COLS) {
        var p = grid[r][c];
        if (!isMatchable(p)) {
          c++;
          continue;
        }
        var end = c + 1;
        while (end < COLS && isMatchable(grid[r][end]) && grid[r][end].color === p.color) {
          end++;
        }
        if (end - c >= 3) {
          var cells = [];
          for (var x = c; x < end; x++) cells.push({ r: r, c: x });
          hRuns.push({ color: p.color, dir: "h", cells: cells });
        }
        c = end;
      }
    }

    for (var col = 0; col < COLS; col++) {
      var row = 0;
      while (row < ROWS) {
        var piece = grid[row][col];
        if (!isMatchable(piece)) {
          row++;
          continue;
        }
        var rowEnd = row + 1;
        while (rowEnd < ROWS && isMatchable(grid[rowEnd][col]) && grid[rowEnd][col].color === piece.color) {
          rowEnd++;
        }
        if (rowEnd - row >= 3) {
          var vCells = [];
          for (var y = row; y < rowEnd; y++) vCells.push({ r: y, c: col });
          vRuns.push({ color: piece.color, dir: "v", cells: vCells });
        }
        row = rowEnd;
      }
    }

    return hRuns.concat(vRuns);
  }

  function computeBlastCells(grid, seedMap) {
    var blastHit = {};
    var visitedSpecial = {};
    var queue = [];

    var keys = Object.keys(seedMap);
    for (var i = 0; i < keys.length; i++) {
      var cell = seedMap[keys[i]];
      var p = grid[cell.r] && grid[cell.r][cell.c];
      if (p && p.special) {
        var sk = cell.r + "," + cell.c;
        if (!visitedSpecial[sk]) {
          visitedSpecial[sk] = true;
          blastHit[sk] = true;
          queue.push({ r: cell.r, c: cell.c, piece: p });
        }
      }
    }

    function markHit(r, c) {
      if (r < 0 || r >= ROWS || c < 0 || c >= COLS) return;
      var k = r + "," + c;
      blastHit[k] = true;
      var q = grid[r][c];
      if (q && q.special && !visitedSpecial[k]) {
        visitedSpecial[k] = true;
        queue.push({ r: r, c: c, piece: q });
      }
    }

    while (queue.length > 0) {
      var item = queue.shift();
      var r = item.r;
      var c = item.c;
      var sp = item.piece.special;
      if (sp === "cap_h") {
        for (var col = 0; col < COLS; col++) markHit(r, col);
      } else if (sp === "cap_v") {
        for (var row = 0; row < ROWS; row++) markHit(row, c);
      } else if (sp === "rainbow") {
        var targetColor = mostAbundantColor({ r: r, c: c });
        for (var rr = 0; rr < ROWS; rr++) {
          for (var cc = 0; cc < COLS; cc++) {
            var cand = grid[rr][cc];
            if (cand && cand.color === targetColor) {
              markHit(rr, cc);
            }
          }
        }
      }
    }

    return blastHit;
  }

  function analyzeMatches(grid, priorityCells) {
    var runs = findRuns(grid);
    if (runs.length === 0) return { hasMatches: false, clearList: [], spawns: [] };

    var used = [];
    var clusters = [];
    var cellToRuns = {};
    for (var i = 0; i < runs.length; i++) {
      for (var j = 0; j < runs[i].cells.length; j++) {
        var key = runs[i].cells[j].r + "," + runs[i].cells[j].c;
        if (!cellToRuns[key]) cellToRuns[key] = [];
        cellToRuns[key].push(i);
      }
    }

    for (var idx = 0; idx < runs.length; idx++) {
      if (used[idx]) continue;
      var queue = [idx];
      used[idx] = true;
      var clusterRuns = [];
      var cellMap = {};
      while (queue.length > 0) {
        var curr = queue.shift();
        var run = runs[curr];
        clusterRuns.push(run);
        for (var k = 0; k < run.cells.length; k++) {
          var cell = run.cells[k];
          var ck = cell.r + "," + cell.c;
          cellMap[ck] = cell;
          var neighbors = cellToRuns[ck] || [];
          for (var n = 0; n < neighbors.length; n++) {
            var ni = neighbors[n];
            if (!used[ni] && runs[ni].color === run.color) {
              used[ni] = true;
              queue.push(ni);
            }
          }
        }
      }
      clusters.push({ color: clusterRuns[0].color, runs: clusterRuns, cellMap: cellMap });
    }

    var clearMap = {};
    var spawns = [];

    for (var cAll = 0; cAll < clusters.length; cAll++) {
      var clAll = clusters[cAll];
      var cKeys = Object.keys(clAll.cellMap);
      for (var ki = 0; ki < cKeys.length; ki++) {
        clearMap[cKeys[ki]] = clAll.cellMap[cKeys[ki]];
      }
    }

    var blastHitMap = computeBlastCells(grid, clearMap);

    for (var ci = 0; ci < clusters.length; ci++) {
      var cl = clusters[ci];
      var hasH = false;
      var hasV = false;
      var maxLen = 0;
      var mainDir = "h";
      for (var ri = 0; ri < cl.runs.length; ri++) {
        if (cl.runs[ri].dir === "h") hasH = true;
        if (cl.runs[ri].dir === "v") hasV = true;
        if (cl.runs[ri].cells.length > maxLen) {
          maxLen = cl.runs[ri].cells.length;
          mainDir = cl.runs[ri].dir;
        }
      }

      var clusterKeys = Object.keys(cl.cellMap);
      var spawnType = null;
      if (maxLen >= 5 || (hasH && hasV)) {
        spawnType = "rainbow";
      } else if (maxLen === 4) {
        spawnType = mainDir === "h" ? "cap_v" : "cap_h";
      }

      var spawnCell = null;
      if (spawnType) {
        var cleanKeys = [];
        for (var cki = 0; cki < clusterKeys.length; cki++) {
          var kClean = clusterKeys[cki];
          var cClean = cl.cellMap[kClean];
          var existingClean = grid[cClean.r][cClean.c];
          if ((!existingClean || !existingClean.special) && !blastHitMap[kClean]) {
            cleanKeys.push(kClean);
          }
        }

        if (cleanKeys.length > 0) {
          if (priorityCells) {
            for (var pi = 0; pi < priorityCells.length; pi++) {
              var pk = priorityCells[pi].r + "," + priorityCells[pi].c;
              if (cleanKeys.indexOf(pk) !== -1) {
                spawnCell = cl.cellMap[pk];
                break;
              }
            }
          }
          if (!spawnCell) {
            var midCleanKey = cleanKeys[Math.floor(cleanKeys.length / 2)];
            spawnCell = cl.cellMap[midCleanKey];
          }
        } else {
          if (priorityCells) {
            for (var pi2 = 0; pi2 < priorityCells.length; pi2++) {
              var pk2 = priorityCells[pi2].r + "," + priorityCells[pi2].c;
              if (cl.cellMap[pk2]) {
                spawnCell = cl.cellMap[pk2];
                break;
              }
            }
          }
          if (!spawnCell) {
            var midKey = clusterKeys[Math.floor(clusterKeys.length / 2)];
            spawnCell = cl.cellMap[midKey];
          }
        }

        var sourceCells = [];
        for (var skIdx = 0; skIdx < clusterKeys.length; skIdx++) {
          sourceCells.push(cl.cellMap[clusterKeys[skIdx]]);
        }
        spawns.push({
          r: spawnCell.r,
          c: spawnCell.c,
          special: spawnType,
          color: spawnType === "rainbow" ? -1 : cl.color,
          sourceCells: sourceCells
        });
      }
    }

    var spawnLookup = {};
    for (var si = 0; si < spawns.length; si++) {
      var sk = spawns[si].r + "," + spawns[si].c;
      spawnLookup[sk] = spawns[si];
    }

    var clearList = [];
    var allKeys = Object.keys(clearMap);
    for (var ai = 0; ai < allKeys.length; ai++) {
      var keyStr = allKeys[ai];
      var cellObj = clearMap[keyStr];
      if (spawnLookup[keyStr]) {
        var existing = grid[cellObj.r][cellObj.c];
        if ((existing && existing.special) || blastHitMap[keyStr]) {
          clearList.push(cellObj);
        }
      } else {
        clearList.push(cellObj);
      }
    }

    return { hasMatches: true, clearList: clearList, spawns: spawns };
  }

  function findValidMove(grid) {
    for (var r = 0; r < ROWS; r++) {
      for (var c = 0; c < COLS; c++) {
        var p = grid[r][c];
        if (!p) continue;
        var dirs = [[0, 1], [1, 0]];
        for (var d = 0; d < dirs.length; d++) {
          var nr = r + dirs[d][0];
          var nc = c + dirs[d][1];
          if (nr >= ROWS || nc >= COLS) continue;
          var q = grid[nr][nc];
          if (!q) continue;

          if (p.special === "rainbow" || q.special === "rainbow") {
            return { r1: r, c1: c, r2: nr, c2: nc };
          }
          if (p.special && q.special) {
            return { r1: r, c1: c, r2: nr, c2: nc };
          }

          grid[r][c] = q;
          grid[nr][nc] = p;
          var matchExists = findRuns(grid).length > 0;
          grid[r][c] = p;
          grid[nr][nc] = q;
          if (matchExists) {
            return { r1: r, c1: c, r2: nr, c2: nc };
          }
        }
      }
    }
    return null;
  }

  function startLevel(lvl, opts) {
    if (window.FizzAudio.stopWin) window.FizzAudio.stopWin();
    opts = opts || {};
    isDailyMode = Boolean(opts.dailyDate);
    dailyDateStr = opts.dailyDate || null;
    currentLevel = lvl;
    resultModal = null;
    pendingSpawns = [];

    if (!isDailyMode) {
      save.level = lvl;
      persistSave();
    }

    activeRng = isDailyMode ? window.FizzMeta.createDateRng(dailyDateStr) : Math.random;

    var cfg = getLevelConfig(lvl, isDailyMode);
    currentWave = cfg.wave;
    levelTarget = cfg.target;
    moves = cfg.moves;
    score = 0;
    displayScore = 0;
    heartCommittedThisLevel = false;
    failRecordedThisLevel = false;
    continuesUsedThisLevel = 0;
    comboCount = 0;
    fever = Math.min(90, window.FizzMeta.getStartingTapFever());
    feverTimer = 0;
    bonusShotsRemaining = 0;
    bonusExcessMoves = 0;
    bonusShotTimer = 0;
    bonusDoneTimer = 0;
    armedBooster = null;
    selectedCell = null;
    hintMove = null;
    spotlightAlpha = 0;
    particles = [];
    lightningArcs = [];
    beams = [];
    shockwaves = [];
    popups = [];
    banners = [];
    flyingOrbs = [];
    confetti = [];
    edgeBubbles = [];

    appEl.classList.remove("fever-active");
    dom.feverWrap.classList.remove("fever-overdrive");

    board = createPlayableBoard(activeRng);

    // Frosted Sugar Ice pattern on Hard & Daily boards
    if (currentWave === "hard" || currentWave === "daily") {
      var iceCoords = [[2,1],[2,5],[3,2],[3,4],[4,3],[5,2],[5,4],[6,1],[6,5]];
      for (var ii = 0; ii < iceCoords.length; ii++) {
        var ic = iceCoords[ii];
        if (board[ic[0]] && board[ic[0]][ic[1]]) {
          board[ic[0]][ic[1]].ice = 1;
        }
      }
    }

    // Win-Streak Escalator + Bonus Wave + Soda Shop Tap Perks
    var streak = save.winStreak || 0;
    if (!isDailyMode && streak >= 1) {
      placeStartingSpecial(activeRng() < 0.5 ? "cap_h" : "cap_v", activeRng);
    }
    if (!isDailyMode && streak >= 2) {
      placeStartingSpecial("rainbow", activeRng);
    }
    if (!isDailyMode && streak >= 3) {
      placeStartingSpecial(activeRng() < 0.5 ? "cap_h" : "cap_v", activeRng);
      fever = Math.max(fever, 50);
    }
    if (currentWave === "bonus") {
      placeStartingSpecial("cap_h", activeRng);
    }
    var extraCaps = window.FizzMeta.getExtraStartingCaps();
    for (var ec = 0; ec < extraCaps; ec++) {
      placeStartingSpecial(ec % 2 === 0 ? "cap_v" : "cap_h", activeRng);
    }
    if (!isDailyMode && window.FizzMeta.getConsecutiveFails() >= 3) {
      placeStartingSpecial("cap_h", activeRng);
    }

    state = "FALLING";
    fallTimer = 0.44;
    lastActionTime = performance.now();

    hideModal();
    updateBoosterBanner();
    updateHUD();

    if (isDailyMode) spawnBanner("DAILY CHALLENGE!");
    else if (streak >= 3) spawnBanner("MAX STREAK BOOST!");
    else if (currentWave === "hard") spawnBanner("HARD WAVE!");
    else if (currentWave === "bonus") spawnBanner("BONUS WAVE!");
  }

  function updateHUD() {
    dom.level.textContent = isDailyMode ? "★" : String(currentLevel);
    if (dom.btnRestart) {
      dom.btnRestart.disabled = state === "BONUS";
    }
    if (dom.waveTag) {
      dom.waveTag.classList.remove("hidden", "wave-hard", "wave-bonus", "wave-daily");
      if (currentWave === "hard") {
        dom.waveTag.textContent = "HARD";
        dom.waveTag.classList.add("wave-hard");
      } else if (currentWave === "bonus") {
        dom.waveTag.textContent = "BONUS";
        dom.waveTag.classList.add("wave-bonus");
      } else if (currentWave === "daily") {
        dom.waveTag.textContent = "DAILY";
        dom.waveTag.classList.add("wave-daily");
      } else {
        dom.waveTag.classList.add("hidden");
      }
    }

    dom.moves.textContent = String(moves);
    dom.movesCard.classList.toggle("moves-low", moves <= 5 && moves > 0);

    dom.coins.textContent = save.coins.toLocaleString();
    dom.score.textContent = Math.floor(displayScore).toLocaleString() + " / " + levelTarget.toLocaleString();
    var pct = Math.min(100, Math.round((displayScore / Math.max(1, levelTarget)) * 100));
    dom.scoreFill.style.width = pct + "%";

    if (dom.scorePill) {
      dom.scorePill.classList.toggle("near-win", score >= levelTarget * 0.85 || (moves <= 3 && moves > 0));
    }

    if (dom.nearMissPill) {
      var showNearMiss = state !== "MODAL" && state !== "BONUS" &&
        moves > 0 && moves <= 3 && score >= levelTarget * 0.72 && score < levelTarget;
      if (showNearMiss) {
        dom.nearMissPill.textContent = "🔥 SO CLOSE! ONLY " + (levelTarget - score).toLocaleString() + " PTS LEFT!";
        dom.nearMissPill.classList.remove("hidden");
      } else {
        dom.nearMissPill.classList.add("hidden");
      }
    }

    if (feverTimer > 0) {
      var remPct = Math.max(0, Math.round((feverTimer / FEVER_DURATION) * 100));
      var feverTxt = "2X FIZZ FEVER! " + feverTimer.toFixed(1) + "s";
      if (remPct !== lastFeverPct) {
        lastFeverPct = remPct;
        dom.feverFill.style.width = remPct + "%";
      }
      if (feverTxt !== lastFeverText) {
        lastFeverText = feverTxt;
        dom.feverLabel.textContent = feverTxt;
      }
    } else {
      var fillPct = Math.min(100, Math.round(fever));
      var idleTxt = "FIZZ FEVER " + fillPct + "%";
      if (fillPct !== lastFeverPct) {
        lastFeverPct = fillPct;
        dom.feverFill.style.width = fillPct + "%";
      }
      if (idleTxt !== lastFeverText) {
        lastFeverText = idleTxt;
        dom.feverLabel.textContent = idleTxt;
      }
    }

    for (var j = 0; j < dom.boosterBtns.length; j++) {
      var btn = dom.boosterBtns[j];
      var type = btn.getAttribute("data-booster");
      var cnt = save.boosters[type] || 0;
      dom.counts[type].textContent = String(cnt);
      btn.classList.toggle("empty", cnt <= 0);
      btn.classList.toggle("armed", armedBooster === type);
    }

    dom.btnMute.textContent = window.FizzAudio.isMuted() ? "🔇" : "🔊";
    if (dom.btnMusic) {
      var musicOff = window.FizzAudio.isMuted() || (window.FizzAudio.isMusicMuted && window.FizzAudio.isMusicMuted());
      dom.btnMusic.classList.toggle("is-muted", !!musicOff);
      dom.btnMusic.setAttribute("aria-pressed", musicOff ? "true" : "false");
      dom.btnMusic.title = musicOff ? "Unmute Music" : "Mute Music";
    }
    window.FizzMeta.syncUI();
  }

  function updateBoosterBanner() {
    if (!armedBooster) {
      dom.boosterBanner.classList.add("hidden");
    } else {
      dom.boosterBannerText.textContent = BOOSTER_TEXT[armedBooster] || "Tap a tile!";
      dom.boosterBanner.classList.remove("hidden");
    }
  }

  function addScore(points, worldX, worldY, labelColor) {
    score += points;
    if (score > save.bestScore) {
      save.bestScore = score;
    }
    if (typeof worldX === "number" && typeof worldY === "number") {
      popups.push({
        x: worldX,
        y: worldY,
        vy: -56,
        text: "+" + points.toLocaleString(),
        color: labelColor || (feverTimer > 0 ? "#7efffa" : "#fff46b"),
        life: 0.82,
        maxLife: 0.82
      });
    }
  }

  function spawnBanner(text) {
    banners.push({
      text: text,
      life: 1.05,
      maxLife: 1.05,
      scale: 0.35
    });
  }

  function triggerShake(amp, duration) {
    shakeAmp = Math.max(shakeAmp, amp);
    shakeTime = Math.max(shakeTime, duration);
  }

  function cellCenterPx(r, c) {
    return {
      x: padPx + (c + 0.5) * cellSize,
      y: padPx + (r + 0.5) * cellSize
    };
  }

  function updateFeverHUDOnly() {
    var remPct = Math.max(0, Math.round((feverTimer / FEVER_DURATION) * 100));
    if (remPct !== lastFeverPct) {
      lastFeverPct = remPct;
      dom.feverFill.style.width = remPct + "%";
    }
    var txt = "2X FIZZ FEVER! " + feverTimer.toFixed(1) + "s";
    if (txt !== lastFeverText) {
      lastFeverText = txt;
      dom.feverLabel.textContent = txt;
    }
  }

  function refreshCachedRects() {
    cachedAppRect = appEl.getBoundingClientRect();
    cachedCanvasRect = canvas.getBoundingClientRect();
    var wrapEl = document.getElementById("board-wrap");
    cachedWrapRect = wrapEl ? wrapEl.getBoundingClientRect() : null;
  }

  function boardCellToAppPx(r, c) {
    var appRect = cachedAppRect || appEl.getBoundingClientRect();
    var cvRect = cachedCanvasRect || canvas.getBoundingClientRect();
    var p = cellCenterPx(r, c);
    return {
      x: (cvRect.left - appRect.left) + (p.x / Math.max(1, boardW)) * cvRect.width,
      y: (cvRect.top - appRect.top) + (p.y / Math.max(1, boardH)) * cvRect.height
    };
  }

  function elCenterInAppPx(el) {
    var appRect = appEl.getBoundingClientRect();
    var r = el.getBoundingClientRect();
    return {
      x: (r.left - appRect.left) + r.width * 0.5,
      y: (r.top - appRect.top) + r.height * 0.5
    };
  }

  function launchOrb(kind, startPx, endPx, delay) {
    var midX = (startPx.x + endPx.x) * 0.5 + (Math.random() - 0.5) * 110;
    var midY = Math.min(startPx.y, endPx.y) - 45 - Math.random() * 45;
    flyingOrbs.push({
      kind: kind, // "fever" | "coin"
      sx: startPx.x,
      sy: startPx.y,
      cx: midX,
      cy: midY,
      tx: endPx.x,
      ty: endPx.y,
      t: -(delay || 0),
      duration: 0.52 + Math.random() * 0.16,
      spin: Math.random() * Math.PI * 2
    });
  }

  function triggerFeverJolt() {
    dom.feverWrap.classList.remove("jolt");
    void dom.feverWrap.offsetWidth;
    dom.feverWrap.classList.add("jolt");
    setTimeout(function () {
      dom.feverWrap.classList.remove("jolt");
    }, 180);
  }

  function activateFeverMode() {
    fever = 100;
    feverTimer = FEVER_DURATION;
    appEl.classList.add("fever-active");
    dom.feverWrap.classList.add("fever-overdrive");
    window.FizzAudio.playRainbowZap();
    spawnBanner("2X FIZZ FEVER!");
    triggerShake(8, 0.3);

    // Transform 1 random normal tile into a free Rainbow Starburst Bomb!
    var candidates = [];
    for (var r = 0; r < ROWS; r++) {
      for (var c = 0; c < COLS; c++) {
        var p = board[r][c];
        if (p && !p.clearing && !p.special) {
          candidates.push({ r: r, c: c });
        }
      }
    }
    if (candidates.length > 0) {
      var pick = candidates[Math.floor(Math.random() * candidates.length)];
      var gift = createPiece(-1, pick.r, pick.c, "rainbow", pick.r);
      gift.scaleX = 1.38;
      gift.scaleY = 1.38;
      board[pick.r][pick.c] = gift;
      var dst = cellCenterPx(pick.r, pick.c);
      spawnLightning(dst.x, 0, dst.x, dst.y, "#7efffa");
      spawnShockwave(dst.x, dst.y, "#7efffa");
    }
    spawnEdgeBubbleBurst(4, -1);
    updateHUD();
  }

  function spawnEdgeBubbleBurst(intensity, dominantColorIdx) {
    var wrapEl = document.getElementById("board-wrap");
    if (!wrapEl) return;
    var appRect = cachedAppRect || appEl.getBoundingClientRect();
    var wrapRect = cachedWrapRect || wrapEl.getBoundingClientRect();
    var leftX = wrapRect.left - appRect.left + 8;
    var rightX = wrapRect.right - appRect.left - 8;
    var topY = wrapRect.top - appRect.top + 2;
    var bottomY = wrapRect.bottom - appRect.top - 2;
    var spanW = Math.max(120, rightX - leftX);
    var centerX = leftX + spanW * 0.5;

    var count = Math.min(78, Math.max(32, Math.round(28 + (intensity || 1) * 12)));
    var dominantHex = (dominantColorIdx >= 0 && COLORS[dominantColorIdx]) ? COLORS[dominantColorIdx].mid : null;

    for (var i = 0; i < count; i++) {
      var isTop = i % 2 === 0;
      var roll = Math.random();
      var r = roll < 0.28 ? (4 + Math.random() * 3.5) : (roll < 0.78 ? (9 + Math.random() * 8) : (18 + Math.random() * 11));
      var bx = leftX + Math.random() * spanW;
      var by = isTop ? (topY + (Math.random() - 0.5) * 10) : (bottomY + (Math.random() - 0.5) * 10);
      var spread = ((bx - centerX) / (spanW * 0.5)) * (45 + Math.random() * 55);
      var vy = isTop ? -(75 + Math.random() * 175) : (70 + Math.random() * 150);
      var color = (dominantHex && Math.random() < 0.34)
        ? dominantHex
        : BURST_PALETTE[Math.floor(Math.random() * BURST_PALETTE.length)];

      edgeBubbles.push({
        x: bx,
        y: by,
        vx: spread + (Math.random() - 0.5) * 40,
        vy: vy,
        r: r,
        color: color,
        isTop: isTop,
        wobblePhase: Math.random() * Math.PI * 2,
        life: 0,
        maxLife: 0.75 + Math.random() * 0.5
      });
    }

    if (edgeBubbles.length > 150) {
      edgeBubbles.splice(0, edgeBubbles.length - 150);
    }
  }

  function spawnConfettiBurst(count) {
    var palette = ["#ff2a55", "#35d41c", "#1588ff", "#ffbe0b", "#df7bff", "#ffffff"];
    for (var i = 0; i < (count || 55); i++) {
      var ang = -Math.PI * 0.5 + (Math.random() - 0.5) * 1.9;
      var spd = 180 + Math.random() * 340;
      confetti.push({
        x: fxW * (0.2 + Math.random() * 0.6),
        y: fxH * 0.42,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd - 80,
        w: 7 + Math.random() * 6,
        h: 4 + Math.random() * 5,
        rot: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 14,
        color: palette[i % palette.length],
        life: 1.6 + Math.random() * 0.7
      });
    }
  }

  function spawnPopParticles(r, c, colorIdx, count) {
    var center = cellCenterPx(r, c);
    var col = colorIdx >= 0 && COLORS[colorIdx] ? COLORS[colorIdx] : { mid: "#ffffff", top: "#ffe86b" };
    for (var i = 0; i < (count || 9); i++) {
      var ang = Math.random() * Math.PI * 2;
      var spd = 75 + Math.random() * 210;
      particles.push({
        x: center.x,
        y: center.y,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd - 40,
        size: 3.5 + Math.random() * 6,
        color: i % 3 === 0 ? "#ffffff" : (i % 2 === 0 ? col.top : col.mid),
        bubble: i % 3 === 0,
        life: 0.44 + Math.random() * 0.25,
        maxLife: 0.69
      });
    }
  }

  function spawnLightning(x1, y1, x2, y2, hueColor) {
    var pts = [{ x: x1, y: y1 }];
    var steps = 6;
    var dx = x2 - x1;
    var dy = y2 - y1;
    var len = Math.hypot(dx, dy) || 1;
    var nx = -dy / len;
    var ny = dx / len;
    for (var i = 1; i < steps; i++) {
      var t = i / steps;
      var jitter = (Math.random() - 0.5) * Math.min(34, len * 0.18);
      pts.push({
        x: x1 + dx * t + nx * jitter,
        y: y1 + dy * t + ny * jitter
      });
    }
    pts.push({ x: x2, y: y2 });
    lightningArcs.push({
      pts: pts,
      color: hueColor || "#ffe969",
      life: 0.36,
      maxLife: 0.36
    });
  }

  function spawnBeam(r, c, dir) {
    var center = cellCenterPx(r, c);
    beams.push({
      x: center.x,
      y: center.y,
      dir: dir,
      life: 0.34,
      maxLife: 0.34
    });
  }

  function spawnShockwave(x, y, color) {
    shockwaves.push({
      x: x,
      y: y,
      r: cellSize * 0.3,
      maxR: cellSize * 3.4,
      color: color || "#ffe969",
      life: 0.36,
      maxLife: 0.36
    });
  }

  function applyRippleNudge(centerR, centerC, strength) {
    for (var r = 0; r < ROWS; r++) {
      for (var c = 0; c < COLS; c++) {
        var p = board[r][c];
        if (!p || p.clearing) continue;
        var dr = r - centerR;
        var dc = c - centerC;
        var dist = Math.hypot(dc, dr);
        if (dist > 0.2 && dist <= 2.6) {
          var falloff = (1 - dist / 2.6) * strength;
          p.velOffX += (dc / dist) * falloff;
          p.velOffY += (dr / dist) * falloff;
        }
      }
    }
  }

  function mostAbundantColor(excludeCell) {
    var counts = [0, 0, 0, 0, 0];
    for (var r = 0; r < ROWS; r++) {
      for (var c = 0; c < COLS; c++) {
        if (excludeCell && excludeCell.r === r && excludeCell.c === c) continue;
        var p = board[r][c];
        if (p && !p.clearing && p.color >= 0 && p.color < NUM_COLORS) {
          counts[p.color]++;
        }
      }
    }
    var bestColor = 0;
    var bestCount = -1;
    for (var i = 0; i < NUM_COLORS; i++) {
      if (counts[i] > bestCount) {
        bestCount = counts[i];
        bestColor = i;
      }
    }
    return bestColor;
  }

  function detonateCells(initialCells, options) {
    options = options || {};
    var triggered = {};
    var queue = [];
    var clearedPieces = [];
    var hadSpecial = false;

    function enqueue(r, c, sourceCell) {
      if (r < 0 || r >= ROWS || c < 0 || c >= COLS) return;
      var key = r + "," + c;
      if (triggered[key]) return;
      var piece = board[r][c];
      if (!piece) return;
      triggered[key] = true;
      queue.push({ r: r, c: c, piece: piece, sourceCell: sourceCell || null });
    }

    for (var i = 0; i < initialCells.length; i++) {
      enqueue(initialCells[i].r, initialCells[i].c, null);
    }

    while (queue.length > 0) {
      var item = queue.shift();
      var r = item.r;
      var c = item.c;
      var p = item.piece;

      p.clearing = true;
      p.clearElapsed = 0;
      p.popped = false;
      clearedPieces.push({ r: r, c: c, piece: p });

      if (item.sourceCell) {
        var srcPx = cellCenterPx(item.sourceCell.r, item.sourceCell.c);
        var dstPx = cellCenterPx(r, c);
        spawnLightning(srcPx.x, srcPx.y, dstPx.x, dstPx.y, "#fff06b");
      }

      if (p.special === "cap_h") {
        hadSpecial = true;
        window.FizzAudio.playCapBlast();
        spawnBeam(r, c, "h");
        triggerShake(5, 0.22);
        for (var col = 0; col < COLS; col++) {
          enqueue(r, col, { r: r, c: c });
        }
      } else if (p.special === "cap_v") {
        hadSpecial = true;
        window.FizzAudio.playCapBlast();
        spawnBeam(r, c, "v");
        triggerShake(5, 0.22);
        for (var row = 0; row < ROWS; row++) {
          enqueue(row, c, { r: r, c: c });
        }
      } else if (p.special === "rainbow") {
        hadSpecial = true;
        window.FizzAudio.playRainbowZap();
        triggerShake(7, 0.28);
        var targetColor = typeof options.targetColor === "number" && options.targetColor >= 0
          ? options.targetColor
          : mostAbundantColor({ r: r, c: c });
        for (var rr = 0; rr < ROWS; rr++) {
          for (var cc = 0; cc < COLS; cc++) {
            var q = board[rr][cc];
            if (q && q.color === targetColor) {
              enqueue(rr, cc, { r: r, c: c });
            }
          }
        }
      }
    }

    var totalCleared = clearedPieces.length;
    if (totalCleared === 0) return false;

    // Order left-to-right / top-to-bottom for zipper pop wave
    clearedPieces.sort(function (a, b) {
      return (a.r * COLS + a.c) - (b.r * COLS + b.c);
    });

    var maxDelay = 0;
    var avgR = 0;
    var avgC = 0;
    var iceBonus = 0;
    var colorCounts = [0, 0, 0, 0, 0];
    for (var k = 0; k < clearedPieces.length; k++) {
      var cp = clearedPieces[k];
      var delay = Math.min(0.15, k * 0.024);
      cp.piece.clearDelay = delay;
      if (delay > maxDelay) maxDelay = delay;
      avgR += cp.r;
      avgC += cp.c;
      if (cp.piece.color >= 0 && cp.piece.color < NUM_COLORS) {
        colorCounts[cp.piece.color]++;
      }
      if (cp.piece.ice > 0) {
        iceBonus += 120;
        spawnPopParticles(cp.r, cp.c, 2, 10);
      }
    }
    window.FizzMeta.recordPoppedColors(colorCounts);

    var centroidR = avgR / totalCleared;
    var centroidC = avgC / totalCleared;
    var centerPx = cellCenterPx(centroidR, centroidC);

    // Shockwave ring + physical nudge on neighbors
    spawnShockwave(centerPx.x, centerPx.y, hadSpecial ? "#7efffa" : "#ffe969");
    applyRippleNudge(centroidR, centroidC, hadSpecial || totalCleared >= 4 ? 2.4 : 1.45);

    // Fever meter gain (scaled by Neon Jukebox upgrade)
    if (feverTimer <= 0) {
      var feverGain = totalCleared * 5 * window.FizzMeta.getFeverMultiplier();
      fever = Math.min(100, fever + feverGain);
    }

    // Arcing Fever Energy Orbs & Gold Coins on #fx-overlay
    var startAppPx = boardCellToAppPx(centroidR, centroidC);
    var feverTargetPx = elCenterInAppPx(dom.feverWrap);
    var orbCount = Math.min(5, Math.max(2, Math.ceil(totalCleared / 2)));
    for (var oi = 0; oi < orbCount; oi++) {
      launchOrb("fever", startAppPx, feverTargetPx, oi * 0.045);
    }

    if (comboCount >= 2 || totalCleared >= 4 || hadSpecial) {
      var coinTargetPx = elCenterInAppPx(dom.coins);
      var coinCount = Math.min(4, 1 + comboCount + (hadSpecial ? 1 : 0));
      for (var ci = 0; ci < coinCount; ci++) {
        launchOrb("coin", startAppPx, coinTargetPx, ci * 0.055);
      }
    }

    var feverMult = feverTimer > 0 ? 2 : 1;
    var mult = Math.max(1, comboCount) * feverMult;
    var points = (totalCleared * 30 + (hadSpecial ? 180 : 0)) * mult + iceBonus;
    addScore(points, centerPx.x, centerPx.y);

    if (comboCount >= 2 || hadSpecial || totalCleared >= 4) {
      hitStopUntil = performance.now() + 40;
      if (comboCount >= 3 || hadSpecial) {
        triggerShake(Math.min(10, 2.5 + comboCount), 0.24);
      }
      var bannerText;
      if (comboCount >= 5) bannerText = "UNSTOPPABLE! x" + comboCount;
      else if (comboCount === 4) bannerText = "MEGA BLAST! x4";
      else if (comboCount === 3) bannerText = "SUPER FIZZ! x3";
      else if (comboCount === 2) bannerText = "COMBO x2!";
      else bannerText = totalCleared >= 7 ? "MEGA FIZZ!" : "FIZZ POP!";
      spawnBanner(bannerText);
    }

    if (!options.skipPopSound) {
      window.FizzAudio.playPop(comboCount);
    }
    if (comboCount >= 2) {
      window.FizzAudio.playCombo(comboCount);
    }
    spawnEdgeBubbleBurst(
      Math.min(4, comboCount + (hadSpecial ? 1.5 : 0) + (totalCleared >= 4 ? 0.8 : 0)),
      clearedPieces[0].piece.color
    );

    // Apply newly spawned specials + 5-match spotlight convergence
    if (options.spawns) {
      for (var si = 0; si < options.spawns.length; si++) {
        var sp = options.spawns[si];
        var existing = board[sp.r][sp.c];
        if (!existing || !existing.clearing) {
          placeSpawnedSpecial(sp);
        } else {
          pendingSpawns.push(sp);
        }
      }
    }

    if (feverTimer <= 0 && fever >= 100) {
      activateFeverMode();
    }

    state = "RESOLVING";
    resolveTimer = maxDelay + 0.22;
    updateHUD();
    return true;
  }

  function placeSpawnedSpecial(sp) {
    var newSpecial = createPiece(sp.color, sp.r, sp.c, sp.special, sp.r);
    newSpecial.scaleX = 1.34;
    newSpecial.scaleY = 1.34;
    board[sp.r][sp.c] = newSpecial;

    if (sp.special === "rainbow" && sp.sourceCells) {
      spotlightAlpha = 0.45;
      var dstCenter = cellCenterPx(sp.r, sp.c);
      for (var sci = 0; sci < sp.sourceCells.length; sci++) {
        var sc = sp.sourceCells[sci];
        var scPx = cellCenterPx(sc.r, sc.c);
        spawnLightning(scPx.x, scPx.y, dstCenter.x, dstCenter.y, "#fff06b");
      }
    }
  }

  function applyPendingSpawns() {
    if (pendingSpawns.length === 0) return;
    for (var i = 0; i < pendingSpawns.length; i++) {
      placeSpawnedSpecial(pendingSpawns[i]);
    }
    pendingSpawns = [];
  }

  function executeSpecialSwap(r1, c1, r2, c2) {
    var p1 = board[r1][c1];
    var p2 = board[r2][c2];
    if (!p1 || !p2) return false;

    comboCount = 1;
    board[r1][c1] = p2;
    board[r2][c2] = p1;
    p2.targetX = c1; p2.targetY = r1; p2.x = c1; p2.y = r1;
    p1.targetX = c2; p1.targetY = r2; p1.x = c2; p1.y = r2;

    if (p1.special === "rainbow" && p2.special === "rainbow") {
      window.FizzAudio.playRainbowZap();
      spawnBanner("MEGA FIZZ!");
      triggerShake(10, 0.35);
      var all = [];
      for (var r = 0; r < ROWS; r++) {
        for (var c = 0; c < COLS; c++) {
          all.push({ r: r, c: c });
        }
      }
      detonateCells(all, {});
      return true;
    }

    if ((p1.special === "rainbow" && (p2.special === "cap_h" || p2.special === "cap_v")) ||
        (p2.special === "rainbow" && (p1.special === "cap_h" || p1.special === "cap_v"))) {
      var rbPos = p1.special === "rainbow" ? { r: r2, c: c2 } : { r: r1, c: c1 };
      var capPiece = p1.special === "rainbow" ? p2 : p1;
      var capColor = capPiece.color >= 0 ? capPiece.color : mostAbundantColor(rbPos);
      var targets = [{ r: r1, c: c1 }, { r: r2, c: c2 }];
      var converted = 0;
      var rbPx = cellCenterPx(rbPos.r, rbPos.c);
      for (var rr = 0; rr < ROWS && converted < 4; rr++) {
        for (var cc = 0; cc < COLS && converted < 4; cc++) {
          var cand = board[rr][cc];
          if (cand && cand.color === capColor && !cand.special) {
            cand.special = converted % 2 === 0 ? "cap_h" : "cap_v";
            var dst = cellCenterPx(rr, cc);
            spawnLightning(rbPx.x, rbPx.y, dst.x, dst.y, "#63f0ff");
            targets.push({ r: rr, c: cc });
            converted++;
          }
        }
      }
      spawnBanner("FIZZ STORM!");
      detonateCells(targets, { targetColor: capColor });
      return true;
    }

    if (p1.special === "rainbow" || p2.special === "rainbow") {
      var rbCell = p1.special === "rainbow" ? { r: r2, c: c2 } : { r: r1, c: c1 };
      var other = p1.special === "rainbow" ? p2 : p1;
      spawnBanner("RAINBOW ZAP!");
      detonateCells([rbCell], { targetColor: other.color });
      return true;
    }

    if ((p1.special === "cap_h" || p1.special === "cap_v") &&
        (p2.special === "cap_h" || p2.special === "cap_v")) {
      window.FizzAudio.playCapBlast();
      spawnBeam(r2, c2, "h");
      spawnBeam(r2, c2, "v");
      spawnBanner("SUPER CROSS!");
      triggerShake(8, 0.28);
      var cross = [];
      for (var cIdx = 0; cIdx < COLS; cIdx++) cross.push({ r: r2, c: cIdx });
      for (var rIdx = 0; rIdx < ROWS; rIdx++) cross.push({ r: rIdx, c: c2 });
      detonateCells(cross, {});
      return true;
    }

    return false;
  }

  function trySwap(r1, c1, r2, c2) {
    if (state !== "IDLE" || moves <= 0) return;
    if (r2 < 0 || r2 >= ROWS || c2 < 0 || c2 >= COLS) return;
    if (Math.abs(r1 - r2) + Math.abs(c1 - c2) !== 1) return;

    var p1 = board[r1][c1];
    var p2 = board[r2][c2];
    if (!p1 || !p2) return;

    selectedCell = null;
    hintMove = null;
    lastActionTime = performance.now();
    window.FizzAudio.playSwap();

    var isSpecialCombo =
      p1.special === "rainbow" ||
      p2.special === "rainbow" ||
      ((p1.special === "cap_h" || p1.special === "cap_v") &&
       (p2.special === "cap_h" || p2.special === "cap_v"));

    board[r1][c1] = p2;
    board[r2][c2] = p1;
    var matchInfo = isSpecialCombo ? { hasMatches: true } : analyzeMatches(board, [{ r: r1, c: c1 }, { r: r2, c: c2 }]);
    board[r1][c1] = p1;
    board[r2][c2] = p2;

    state = "SWAPPING";
    swapAnim = {
      r1: r1, c1: c1,
      r2: r2, c2: c2,
      p1: p1, p2: p2,
      t: 0,
      duration: 0.16,
      valid: matchInfo.hasMatches,
      isSpecialCombo: isSpecialCombo
    };
  }

  function applyGravityAndRefill() {
    var maxDrop = 0;
    for (var c = 0; c < COLS; c++) {
      var writeRow = ROWS - 1;
      for (var r = ROWS - 1; r >= 0; r--) {
        var p = board[r][c];
        if (p && !p.clearing) {
          board[r][c] = null;
          board[writeRow][c] = p;
          var dist = writeRow - r;
          if (dist > maxDrop) maxDrop = dist;
          p.targetX = c;
          p.targetY = writeRow;
          writeRow--;
        } else if (p && p.clearing) {
          board[r][c] = null;
        }
      }
      var spawnCount = 0;
      for (var fillRow = writeRow; fillRow >= 0; fillRow--) {
        spawnCount++;
        var startY = -spawnCount * 0.95 - 0.25;
        var np = createPiece(pickAdaptiveRefillColor(fillRow, c), fillRow, c, null, startY);
        board[fillRow][c] = np;
        var d = fillRow - startY;
        if (d > maxDrop) maxDrop = d;
      }
    }

    state = "FALLING";
    fallTimer = Math.min(0.45, 0.16 + maxDrop * 0.042);
  }

  function shuffleBoard() {
    var pool = [];
    for (var r = 0; r < ROWS; r++) {
      for (var c = 0; c < COLS; c++) {
        if (board[r][c]) pool.push(board[r][c]);
      }
    }

    var ok = false;
    for (var attempt = 0; attempt < 30; attempt++) {
      for (var i = pool.length - 1; i > 0; i--) {
        var j = Math.floor(Math.random() * (i + 1));
        var tmp = pool[i];
        pool[i] = pool[j];
        pool[j] = tmp;
      }
      var idx = 0;
      for (var rr = 0; rr < ROWS; rr++) {
        for (var cc = 0; cc < COLS; cc++) {
          var p = pool[idx++];
          p.targetX = cc;
          p.targetY = rr;
          p.scaleX = 1.15;
          p.scaleY = 0.85;
          board[rr][cc] = p;
        }
      }
      if (findRuns(board).length === 0 && findValidMove(board)) {
        ok = true;
        break;
      }
    }

    if (!ok) {
      board = createPlayableBoard();
    }

    window.FizzAudio.playShuffle();
    spawnBanner("SHUFFLE!");
    hintMove = null;
    state = "FALLING";
    fallTimer = 0.34;
    lastActionTime = performance.now();
  }

  function checkEndOfLevel() {
    if (score >= levelTarget) {
      triggerLevelWinSequence();
      return true;
    }
    if (moves <= 0) {
      openLoseModal();
      return true;
    }
    return false;
  }

  function settleOrCascade() {
    var matchInfo = analyzeMatches(board, null);
    if (matchInfo.hasMatches) {
      comboCount++;
      detonateCells(matchInfo.clearList, { spawns: matchInfo.spawns });
      return;
    }

    comboCount = 0;
    if (checkEndOfLevel()) return;

    if (!findValidMove(board)) {
      shuffleBoard();
      return;
    }

    state = "IDLE";
    lastActionTime = performance.now();
  }

  function triggerLevelWinSequence() {
    state = "BONUS";
    if (dom.btnRestart) dom.btnRestart.disabled = true;
    if (moves > 0) {
      spawnBanner("FIZZ FIREWORKS!");
      bonusShotsRemaining = Math.min(7, moves);
      bonusExcessMoves = Math.max(0, moves - 7);
      bonusShotTimer = 0.08;
      bonusDoneTimer = 0.45;
    } else {
      spawnConfettiBurst(60);
      bonusShotsRemaining = 0;
      bonusExcessMoves = 0;
      bonusDoneTimer = 0.55;
    }
  }

  function commitHeartIfNeeded() {
    if (!isDailyMode && !heartCommittedThisLevel) {
      window.FizzMeta.consumeHeart();
      heartCommittedThisLevel = true;
      updateHUD();
    }
  }

  function getCurrentContinueCost() {
    return CONTINUE_COSTS[Math.min(continuesUsedThisLevel, CONTINUE_COSTS.length - 1)];
  }

  function getContinueLabel(cost) {
    if (continuesUsedThisLevel === 1) return "+5 MOVES + 🚀 (" + cost.toLocaleString() + "c)";
    if (continuesUsedThisLevel >= 2) return "+5 MOVES + 🌈 (" + cost.toLocaleString() + "c)";
    return "+5 MOVES (" + cost.toLocaleString() + "c)";
  }

  function applyContinueSuccess(cost) {
    if (save.coins < cost) return false;
    save.coins -= cost;
    moves += 5;
    if (continuesUsedThisLevel === 1) {
      placeStartingSpecial("cap_h", Math.random);
    } else if (continuesUsedThisLevel >= 2) {
      placeStartingSpecial("rainbow", Math.random);
    }
    continuesUsedThisLevel += 1;
    resultModal = null;
    persistSave();
    hideModal();
    state = "IDLE";
    lastActionTime = performance.now();
    updateHUD();
    spawnBanner(continuesUsedThisLevel >= 2 ? "+5 MOVES + BONUS!" : "+5 MOVES!");
    return true;
  }

  function showPendingResultModal() {
    state = "MODAL";
    window.FizzMeta.closeAllModals();
    if (dom.modalRestart) dom.modalRestart.classList.add("hidden");
    dom.modalOverlay.classList.remove("hidden");
    if (resultModal === "win") {
      dom.modalLose.classList.add("hidden");
      dom.modalWin.classList.remove("hidden");
    } else if (resultModal === "lose") {
      dom.modalWin.classList.add("hidden");
      dom.modalLose.classList.remove("hidden");
    }
  }

  function openWinModal() {
    if (resultModal === "win") {
      showPendingResultModal();
      return;
    }
    state = "MODAL";
    resultModal = "win";
    window.FizzAudio.playWin();

    if (!isDailyMode && heartCommittedThisLevel) {
      window.FizzMeta.refundHeart();
      heartCommittedThisLevel = false;
    }

    var wonLevel = currentLevel;
    var stars = score >= levelTarget * 1.6 ? 3 : (score >= levelTarget * 1.2 ? 2 : 1);
    var starEls = dom.winStars.children;
    for (var i = 0; i < starEls.length; i++) {
      starEls[i].classList.toggle("lit", i < stars);
    }

    var baseCoins = isDailyMode ? 120 : (30 + stars * 10 + (currentWave === "hard" ? 25 : 0));
    var earnedCoins = Math.round(baseCoins * window.FizzMeta.getClearCoinMultiplier());
    save.coins += earnedCoins;

    var boosterTypes = ["hammer", "rocket", "rainbow", "shuffle"];
    var rewardBooster = boosterTypes[(wonLevel - 1) % boosterTypes.length];
    var grantsBooster = !isDailyMode && (wonLevel % 3 === 0);
    if (grantsBooster) {
      save.boosters[rewardBooster] = (save.boosters[rewardBooster] || 0) + 1;
    }

    window.FizzMeta.recordLevelWin(stars, isDailyMode, wonLevel);
    if (!isDailyMode) {
      save.level = wonLevel + 1;
      persistSave();
    }
    window.FizzMeta.renderWinMetaProgress();
    updateHUD();

    dom.winRibbon.textContent = isDailyMode ? "DAILY CLEAR!" : "LEVEL CLEAR!";
    dom.winScore.textContent = score.toLocaleString();
    dom.winCoins.textContent = String(earnedCoins);
    var labelMap = { hammer: "Hammer", rocket: "Rocket", rainbow: "Rainbow Orb", shuffle: "Shuffle" };
    if (isDailyMode) {
      dom.winBoosterReward.textContent = "+2 Boosters";
      dom.winBoosterReward.classList.remove("hidden");
    } else if (grantsBooster) {
      dom.winBoosterReward.textContent = "+1 " + labelMap[rewardBooster];
      dom.winBoosterReward.classList.remove("hidden");
    } else {
      dom.winBoosterReward.classList.add("hidden");
    }
    dom.btnNextLevel.textContent = isDailyMode ? ("BACK TO LVL " + save.level) : "NEXT LEVEL";

    window.FizzMeta.closeAllModals();
    if (dom.modalRestart) dom.modalRestart.classList.add("hidden");
    dom.modalOverlay.classList.remove("hidden");
    dom.modalLose.classList.add("hidden");
    dom.modalWin.classList.remove("hidden");

    if (!isDailyMode) {
      var promptsShown = save.reviewPromptsShown || 0;
      var lastPromptLvl = save.reviewPromptLevel || 0;
      var shouldPromptReview =
        (promptsShown === 0 && wonLevel >= 3) ||
        (promptsShown === 1 && wonLevel >= 15 && (wonLevel - lastPromptLvl) >= 10);
      if (shouldPromptReview && window.webkit && window.webkit.messageHandlers && window.webkit.messageHandlers.review) {
        (function (promptLvl, expectedShown) {
          setTimeout(function () {
            if (resultModal !== "win") return;
            if ((save.reviewPromptsShown || 0) !== expectedShown) return;
            save.reviewPromptLevel = promptLvl;
            save.reviewPromptsShown = expectedShown + 1;
            persistSave();
            try {
              window.webkit.messageHandlers.review.postMessage("request");
            } catch (e) {}
          }, 1200);
        })(wonLevel, promptsShown);
      }
    }
  }

  function openLoseModal() {
    state = "MODAL";
    resultModal = "lose";
    window.FizzAudio.playLose();
    dom.loseScore.textContent = score.toLocaleString() + " / " + levelTarget.toLocaleString();

    var cost = getCurrentContinueCost();
    var storeVisible = Boolean(window.FizzStore && window.FizzStore.isVisible());
    if (save.coins >= cost) {
      dom.btnBuyMoves.disabled = false;
      dom.btnBuyMoves.textContent = getContinueLabel(cost);
    } else if (storeVisible) {
      dom.btnBuyMoves.disabled = false;
      var rescueProd = window.FizzStore.getProduct("rescue_pack");
      dom.btnBuyMoves.textContent = "RESCUE +5 MOVES (" + rescueProd.displayPrice + ")";
    } else {
      dom.btnBuyMoves.disabled = true;
      dom.btnBuyMoves.textContent = getContinueLabel(cost);
    }

    if (!isDailyMode && save.winStreak > 0) {
      dom.loseStreakWarning.textContent = "Don't lose your " + save.winStreak + "🔥 Win Streak!";
      dom.loseStreakWarning.classList.remove("hidden");
    } else {
      dom.loseStreakWarning.classList.add("hidden");
    }

    clutchSpinning = false;
    var clutchEligible = score >= levelTarget * 0.80 && window.FizzMeta.isClutchRescueAvailable();
    if (dom.btnClutchSpin) {
      dom.btnClutchSpin.classList.toggle("hidden", !clutchEligible);
      dom.btnClutchSpin.disabled = false;
      dom.btnClutchSpin.textContent = "🎡 FREE CLUTCH RESCUE SPIN!";
    }

    window.FizzMeta.closeAllModals();
    dom.modalOverlay.classList.remove("hidden");
    dom.modalWin.classList.add("hidden");
    dom.modalLose.classList.remove("hidden");
  }

  function hideModal() {
    dom.modalOverlay.classList.add("hidden");
    dom.modalWin.classList.add("hidden");
    dom.modalLose.classList.add("hidden");
    if (dom.modalRestart) dom.modalRestart.classList.add("hidden");
    window.FizzMeta.closeAllModals();
  }

  function openRestartModal() {
    if (state === "BONUS" || state === "MODAL") return;
    priorState = state;
    state = "MODAL";
    if (dom.restartModalSub) {
      if (isDailyMode) {
        dom.restartModalSub.textContent = "Restart Daily Challenge? Your current progress will reset.";
      } else if (heartCommittedThisLevel) {
        dom.restartModalSub.textContent = "Restart level? You'll lose this heart.";
      } else {
        dom.restartModalSub.textContent = "Get a new board? This one is free.";
      }
    }
    window.FizzMeta.closeAllModals();
    dom.modalWin.classList.add("hidden");
    dom.modalLose.classList.add("hidden");
    dom.modalOverlay.classList.remove("hidden");
    if (dom.modalRestart) {
      dom.modalRestart.classList.remove("hidden");
      if (dom.btnCancelRestart) dom.btnCancelRestart.focus();
    }
  }

  function closeRestartModal() {
    if (dom.modalRestart) dom.modalRestart.classList.add("hidden");
    dom.modalOverlay.classList.add("hidden");
    if (resultModal) {
      showPendingResultModal();
      return;
    }
    if (state === "MODAL") {
      state = priorState === "MODAL" ? "IDLE" : priorState;
    }
    lastActionTime = performance.now();
    if (state === "IDLE" && moves <= 0) {
      checkEndOfLevel();
    }
  }

  function useTargetedBooster(r, c) {
    if (!armedBooster || state !== "IDLE") return false;
    var type = armedBooster;
    if ((save.boosters[type] || 0) <= 0) {
      armedBooster = null;
      updateBoosterBanner();
      updateHUD();
      return false;
    }

    var targetPiece = board[r][c];
    if (!targetPiece) return false;

    if (type === "rainbow" && targetPiece.color < 0) {
      targetPiece = { color: mostAbundantColor({ r: r, c: c }) };
    }

    save.boosters[type]--;
    persistSave();
    commitHeartIfNeeded();
    armedBooster = null;
    selectedCell = null;
    hintMove = null;
    comboCount = 1;
    updateBoosterBanner();
    updateHUD();

    if (type === "hammer") {
      window.FizzAudio.playHammer();
      triggerShake(6, 0.2);
      spawnBanner("SMASH!");
      detonateCells([{ r: r, c: c }], { skipPopSound: true });
    } else if (type === "rocket") {
      window.FizzAudio.playRocket();
      triggerShake(7, 0.26);
      spawnBanner("ROCKET BLAST!");
      spawnBeam(r, c, "h");
      spawnBeam(r, c, "v");
      var cells = [];
      for (var cc = 0; cc < COLS; cc++) cells.push({ r: r, c: cc });
      for (var rr = 0; rr < ROWS; rr++) cells.push({ r: rr, c: c });
      detonateCells(cells, {});
    } else if (type === "rainbow") {
      window.FizzAudio.playRainbowZap();
      triggerShake(8, 0.28);
      spawnBanner("COLOR ZAP!");
      var col = targetPiece.color;
      var zaps = [];
      var origin = cellCenterPx(r, c);
      for (var rIdx = 0; rIdx < ROWS; rIdx++) {
        for (var cIdx = 0; cIdx < COLS; cIdx++) {
          var q = board[rIdx][cIdx];
          if (q && q.color === col) {
            var dst = cellCenterPx(rIdx, cIdx);
            spawnLightning(origin.x, origin.y, dst.x, dst.y, "#fff06b");
            zaps.push({ r: rIdx, c: cIdx });
          }
        }
      }
      detonateCells(zaps, {});
    }

    return true;
  }

  // Input handling
  function eventToCell(ev) {
    var rect = cachedCanvasRect || canvas.getBoundingClientRect();
    var lx = ev.clientX - rect.left;
    var ly = ev.clientY - rect.top;
    var c = Math.floor((lx - padPx) / cellSize);
    var r = Math.floor((ly - padPx) / cellSize);
    if (r < 0 || r >= ROWS || c < 0 || c >= COLS) return null;
    return { r: r, c: c, x: lx, y: ly };
  }

  canvas.addEventListener("pointerdown", function (ev) {
    window.FizzAudio.unlock();
    if (state !== "IDLE") return;
    if (!cachedCanvasRect || cachedCanvasRect.width === 0) refreshCachedRects();
    var hit = eventToCell(ev);
    if (!hit) return;

    if (armedBooster) {
      useTargetedBooster(hit.r, hit.c);
      return;
    }

    pointerState.active = true;
    pointerState.pointerId = ev.pointerId;
    pointerState.startX = hit.x;
    pointerState.startY = hit.y;
    pointerState.cell = { r: hit.r, c: hit.c };
    pointerState.swapped = false;
    pointerState.hasPressedTile = true;
    window.FizzAudio.playTilePress();
    try { canvas.setPointerCapture(ev.pointerId); } catch (e) {}
  });

  canvas.addEventListener("pointermove", function (ev) {
    if (!pointerState.active || pointerState.swapped || state !== "IDLE") return;
    var rect = cachedCanvasRect || canvas.getBoundingClientRect();
    var lx = ev.clientX - rect.left;
    var ly = ev.clientY - rect.top;
    var dx = lx - pointerState.startX;
    var dy = ly - pointerState.startY;
    var threshold = Math.max(16, cellSize * 0.34);

    if (Math.hypot(dx, dy) >= threshold) {
      pointerState.swapped = true;
      pointerState.active = false;
      var dr = 0;
      var dc = 0;
      if (Math.abs(dx) > Math.abs(dy)) {
        dc = dx > 0 ? 1 : -1;
      } else {
        dr = dy > 0 ? 1 : -1;
      }
      trySwap(pointerState.cell.r, pointerState.cell.c, pointerState.cell.r + dr, pointerState.cell.c + dc);
    }
  });

  function endPointer(ev) {
    if (pointerState.hasPressedTile) {
      pointerState.hasPressedTile = false;
      window.FizzAudio.playTileRelease();
    }
    if (!pointerState.active) return;
    var wasSwapped = pointerState.swapped;
    var tappedCell = pointerState.cell;
    pointerState.active = false;
    pointerState.cell = null;
    try { canvas.releasePointerCapture(ev.pointerId); } catch (e) {}

    if (wasSwapped || !tappedCell || state !== "IDLE") return;

    if (!selectedCell) {
      selectedCell = tappedCell;
      lastActionTime = performance.now();
    } else if (selectedCell.r === tappedCell.r && selectedCell.c === tappedCell.c) {
      selectedCell = null;
    } else if (Math.abs(selectedCell.r - tappedCell.r) + Math.abs(selectedCell.c - tappedCell.c) === 1) {
      trySwap(selectedCell.r, selectedCell.c, tappedCell.r, tappedCell.c);
    } else {
      selectedCell = tappedCell;
    }
  }

  canvas.addEventListener("pointerup", endPointer);
  canvas.addEventListener("pointercancel", function () {
    pointerState.active = false;
    pointerState.cell = null;
    pointerState.hasPressedTile = false;
  });

  // Booster tray clicks
  for (var bi = 0; bi < dom.boosterBtns.length; bi++) {
    dom.boosterBtns[bi].addEventListener("click", function () {
      window.FizzAudio.unlock();
      if (state !== "IDLE") return;
      var type = this.getAttribute("data-booster");
      if ((save.boosters[type] || 0) <= 0) {
        window.FizzAudio.playInvalid();
        return;
      }

      if (type === "shuffle") {
        armedBooster = null;
        save.boosters.shuffle--;
        persistSave();
        commitHeartIfNeeded();
        updateBoosterBanner();
        updateHUD();
        shuffleBoard();
        return;
      }

      if (armedBooster === type) {
        armedBooster = null;
      } else {
        armedBooster = type;
        window.FizzAudio.playBoosterArm();
      }
      updateBoosterBanner();
      updateHUD();
    });
  }

  dom.btnCancelBooster.addEventListener("click", function () {
    armedBooster = null;
    updateBoosterBanner();
    updateHUD();
  });

  if (dom.btnMusic) {
    dom.btnMusic.addEventListener("click", function () {
      window.FizzAudio.toggleMusicMute();
      updateHUD();
    });
  }

  dom.btnMute.addEventListener("click", function () {
    window.FizzAudio.toggleMute();
    updateHUD();
  });

  dom.btnRestart.addEventListener("click", function () {
    window.FizzAudio.unlock();
    if (state === "BONUS" || state === "MODAL") return;
    openRestartModal();
  });

  if (dom.btnCloseRestart) {
    dom.btnCloseRestart.addEventListener("click", closeRestartModal);
  }
  if (dom.btnCancelRestart) {
    dom.btnCancelRestart.addEventListener("click", closeRestartModal);
  }
  if (dom.btnConfirmRestart) {
    dom.btnConfirmRestart.addEventListener("click", function () {
      window.FizzAudio.unlock();
      if (isDailyMode) {
        hideModal();
        startLevel(save.level, { dailyDate: dailyDateStr });
        return;
      }
      if (!heartCommittedThisLevel) {
        hideModal();
        startLevel(save.level);
        return;
      }
      if (!failRecordedThisLevel) {
        window.FizzMeta.recordLevelFail();
        window.FizzMeta.resetStreak();
        failRecordedThisLevel = true;
      }
      hideModal();
      if (!window.FizzMeta.hasPlayableHeart()) {
        window.FizzMeta.openHeartsModal(function () {
          if (window.FizzMeta.hasPlayableHeart()) {
            startLevel(save.level);
          }
        });
        return;
      }
      startLevel(save.level);
    });
  }

  document.addEventListener("keydown", function (ev) {
    if (ev.key === "Escape" && dom.modalRestart && !dom.modalRestart.classList.contains("hidden")) {
      closeRestartModal();
    }
  });

  dom.btnNextLevel.addEventListener("click", function () {
    window.FizzAudio.unlock();
    var nextLvl = save.level;
    if (isDailyMode && !window.FizzMeta.hasPlayableHeart()) {
      window.FizzMeta.openHeartsModal(function () {
        startLevel(nextLvl);
      });
      return;
    }
    startLevel(nextLvl);
  });

  dom.btnBuyMoves.addEventListener("click", function () {
    window.FizzAudio.unlock();
    var cost = getCurrentContinueCost();
    if (save.coins >= cost) {
      applyContinueSuccess(cost);
      return;
    }
    if (window.FizzStore && window.FizzStore.isVisible()) {
      window.FizzStore.purchaseRescue(cost, function () {
        applyContinueSuccess(cost);
      });
    }
  });

  if (dom.btnClutchSpin) {
    dom.btnClutchSpin.addEventListener("click", function () {
      window.FizzAudio.unlock();
      if (clutchSpinning || !window.FizzMeta.isClutchRescueAvailable()) return;
      clutchSpinning = true;
      window.FizzMeta.markClutchRescueUsed();
      dom.btnClutchSpin.disabled = true;
      dom.btnBuyMoves.disabled = true;
      dom.btnRetryLevel.disabled = true;

      var outcomes = [
        { label: "+3 CLUTCH MOVES!", moves: 3, special: null },
        { label: "+2 MOVES + SODA CAP!", moves: 2, special: "cap_h" },
        { label: "+2 MOVES + RAINBOW!", moves: 2, special: "rainbow" }
      ];
      var chosen = outcomes[Math.floor(Math.random() * outcomes.length)];
      var tick = 0;
      var totalTicks = 10;

      function stepClutch() {
        tick++;
        if (window.FizzAudio.playWheelTick) window.FizzAudio.playWheelTick(1.1 - (tick / totalTicks) * 0.25);
        if (tick < totalTicks) {
          dom.btnClutchSpin.textContent = "🎡 " + outcomes[tick % outcomes.length].label;
          setTimeout(stepClutch, 65 + tick * 11);
          return;
        }
        dom.btnClutchSpin.textContent = "⚡ " + chosen.label + " ⚡";
        setTimeout(function () {
          clutchSpinning = false;
          dom.btnRetryLevel.disabled = false;
          moves += chosen.moves;
          if (chosen.special) {
            placeStartingSpecial(chosen.special, Math.random);
          }
          resultModal = null;
          hideModal();
          state = "IDLE";
          lastActionTime = performance.now();
          updateHUD();
          spawnBanner("CLUTCH SAVE!");
          spawnEdgeBubbleBurst(3, -1);
          if (window.FizzAudio.playRainbowZap) window.FizzAudio.playRainbowZap();
        }, 420);
      }
      stepClutch();
    });
  }

  dom.btnRetryLevel.addEventListener("click", function () {
    window.FizzAudio.unlock();
    if (!isDailyMode && !failRecordedThisLevel) {
      window.FizzMeta.resetStreak();
      window.FizzMeta.recordLevelFail();
      failRecordedThisLevel = true;
    }
    var launchRetry = function () {
      if (!isDailyMode && !window.FizzMeta.hasPlayableHeart()) {
        window.FizzMeta.openHeartsModal(function () {
          startLevel(save.level);
        });
        return;
      }
      startLevel(save.level, isDailyMode ? { dailyDate: dailyDateStr } : {});
    };

    if (!isDailyMode &&
        save.level >= 5 &&
        window.FizzMeta.getConsecutiveFails() >= 2 &&
        !save.starterPurchased &&
        !save.starterPromptShown &&
        window.FizzStore &&
        window.FizzStore.isVisible()) {
      window.FizzMeta.openStarterModal(launchRetry);
      return;
    }
    launchRetry();
  });

  // Exact rectangular sizing (observes #board-stage, never #board-wrap)
  function resizeCanvas() {
    var availW = Math.max(200, stageEl.clientWidth - 18);
    var availH = Math.max(240, stageEl.clientHeight - 16);
    padPx = 5;
    cellSize = Math.max(28, Math.floor(Math.min((availW - padPx * 2) / COLS, (availH - padPx * 2) / ROWS)));
    boardW = cellSize * COLS + padPx * 2;
    boardH = cellSize * ROWS + padPx * 2;

    dpr = Math.min(window.devicePixelRatio || 1, 2);
    fxDpr = Math.min(window.devicePixelRatio || 1, 1.5);
    bgDpr = 1;
    canvas.style.width = boardW + "px";
    canvas.style.height = boardH + "px";
    canvas.width = Math.floor(boardW * dpr);
    canvas.height = Math.floor(boardH * dpr);

    fxW = Math.max(240, appEl.clientWidth);
    fxH = Math.max(360, appEl.clientHeight);
    fxCanvas.width = Math.floor(fxW * fxDpr);
    fxCanvas.height = Math.floor(fxH * fxDpr);
    bgCanvas.width = Math.floor(fxW * bgDpr);
    bgCanvas.height = Math.floor(fxH * bgDpr);

    buildStaticSprites();
    fxCanvasDirty = true;
    lastBgRenderTime = 0;
    refreshCachedRects();
  }

  if (typeof ResizeObserver !== "undefined") {
    new ResizeObserver(resizeCanvas).observe(stageEl);
  }
  window.addEventListener("resize", resizeCanvas);
  window.addEventListener("scroll", refreshCachedRects, { passive: true });
  window.addEventListener("orientationchange", function () {
    setTimeout(resizeCanvas, 120);
  });

  function getActiveThemeId() {
    var th = save.shop && save.shop.theme;
    return (th && THEME_TILE_PALETTES[th]) ? th : "classic";
  }

  function getActiveThemePalette() {
    return THEME_TILE_PALETTES[getActiveThemeId()] || THEME_TILE_PALETTES.classic;
  }

  function buildStaticSprites() {
    var themeId = getActiveThemeId();
    var palette = THEME_TILE_PALETTES[themeId] || THEME_TILE_PALETTES.classic;
    cachedThemeId = themeId;
    COLORS = palette.colors;

    // 1. Pre-rendered checkerboard board background
    boardBgSprite = document.createElement("canvas");
    boardBgSprite.width = Math.max(1, Math.floor(boardW * dpr));
    boardBgSprite.height = Math.max(1, Math.floor(boardH * dpr));
    var bCtx = boardBgSprite.getContext("2d");
    bCtx.scale(dpr, dpr);
    for (var r = 0; r < ROWS; r++) {
      for (var c = 0; c < COLS; c++) {
        var x = padPx + c * cellSize + 1.5;
        var y = padPx + r * cellSize + 1.5;
        var w = cellSize - 3;
        bCtx.fillStyle = (r + c) % 2 === 0 ? palette.boardA : palette.boardB;
        roundRectPath(bCtx, x, y, w, w, cellSize * palette.cellRadiusRatio);
        bCtx.fill();
      }
    }

    // 2. Pre-rendered gummy tile sprites with theme-specific finish, rim, glow, and color-blind glyph
    tileSpriteSize = Math.ceil(cellSize * 1.45);
    var physTile = Math.max(1, Math.ceil(tileSpriteSize * dpr));
    var rad = cellSize * 0.445;
    var cornerR = rad * palette.tileRadiusRatio;
    tileSprites = [];
    for (var ci = 0; ci < COLORS.length; ci++) {
      var col = COLORS[ci];
      var sc = document.createElement("canvas");
      sc.width = physTile;
      sc.height = physTile;
      var sCtx = sc.getContext("2d");
      sCtx.scale(dpr, dpr);
      sCtx.translate(tileSpriteSize * 0.5, tileSpriteSize * 0.5);

      var grad = sCtx.createLinearGradient(0, -rad, 0, rad);
      grad.addColorStop(0, col.top);
      grad.addColorStop(0.55, col.mid);
      grad.addColorStop(1, col.bot);
      sCtx.shadowColor = col.glow;
      sCtx.shadowBlur = palette.shadowBlur;
      sCtx.fillStyle = grad;
      roundRectPath(sCtx, -rad, -rad, rad * 2, rad * 2, cornerR);
      sCtx.fill();

      sCtx.shadowBlur = 0;
      sCtx.lineWidth = palette.rimWidth;
      sCtx.strokeStyle = col.rim;
      sCtx.stroke();

      if (palette.finish === "retro_arcade") {
        // Hard 2px inner pixel bevel & stepped arcade highlight strip
        sCtx.strokeStyle = "rgba(0, 0, 0, 0.34)";
        sCtx.lineWidth = 2;
        roundRectPath(sCtx, -rad + 2, -rad + 2, (rad - 2) * 2, (rad - 2) * 2, Math.max(1, cornerR - 1));
        sCtx.stroke();
        sCtx.fillStyle = "rgba(255, 255, 255, 0.42)";
        sCtx.fillRect(-rad * 0.72, -rad * 0.74, rad * 1.44, rad * 0.24);
      } else if (palette.finish === "obsidian_gold") {
        // Subtle champagne-gold metallic sheen on rich dark jewel tiles
        var goldGloss = sCtx.createLinearGradient(0, -rad, 0, 0);
        goldGloss.addColorStop(0, "rgba(255, 240, 178, 0.55)");
        goldGloss.addColorStop(1, "rgba(255, 214, 102, 0.04)");
        sCtx.fillStyle = goldGloss;
        roundRectPath(sCtx, -rad * 0.76, -rad * 0.82, rad * 1.52, rad * 0.68, cornerR * 0.76);
        sCtx.fill();
      } else {
        var gloss = sCtx.createLinearGradient(0, -rad, 0, 0);
        gloss.addColorStop(0, "rgba(255,255,255,0.75)");
        gloss.addColorStop(1, "rgba(255,255,255,0.06)");
        sCtx.fillStyle = gloss;
        roundRectPath(sCtx, -rad * 0.78, -rad * 0.84, rad * 1.56, rad * 0.72, rad * 0.34);
        sCtx.fill();
      }

      drawGummyGlyph(sCtx, ci, cellSize);
      tileSprites.push(sc);
    }

    // 3. Pre-rendered fever orb and coin orb sprites
    var orbLogical = 48;
    var orbPhys = Math.max(1, Math.ceil(orbLogical * fxDpr));
    feverOrbSprite = document.createElement("canvas");
    feverOrbSprite.width = orbPhys;
    feverOrbSprite.height = orbPhys;
    var fCtx = feverOrbSprite.getContext("2d");
    fCtx.scale(fxDpr, fxDpr);
    fCtx.translate(24, 24);
    fCtx.shadowColor = "#7efffa";
    fCtx.shadowBlur = 12;
    fCtx.fillStyle = "#ff78e6";
    fCtx.beginPath();
    fCtx.arc(0, 0, 7, 0, Math.PI * 2);
    fCtx.fill();
    fCtx.shadowBlur = 0;
    fCtx.fillStyle = "#ffffff";
    fCtx.beginPath();
    fCtx.arc(0, 0, 3.5, 0, Math.PI * 2);
    fCtx.fill();

    coinOrbSprite = document.createElement("canvas");
    coinOrbSprite.width = orbPhys;
    coinOrbSprite.height = orbPhys;
    var cCtx = coinOrbSprite.getContext("2d");
    cCtx.scale(fxDpr, fxDpr);
    cCtx.translate(24, 24);
    cCtx.shadowColor = "rgba(255, 196, 0, 0.85)";
    cCtx.shadowBlur = 8;
    cCtx.fillStyle = "#ffcb1f";
    cCtx.beginPath();
    cCtx.arc(0, 0, 9.5, 0, Math.PI * 2);
    cCtx.fill();
    cCtx.shadowBlur = 0;
    cCtx.lineWidth = 2;
    cCtx.strokeStyle = "#fff59e";
    cCtx.stroke();
  }

  function getEdgeBubbleSprite(color) {
    if (bubbleSpriteMap[color]) return bubbleSpriteMap[color];
    var size = 96;
    var r = 32;
    var sc = document.createElement("canvas");
    sc.width = size;
    sc.height = size;
    var bCtx = sc.getContext("2d");
    bCtx.translate(size * 0.5, size * 0.5);

    var ebGrad = bCtx.createRadialGradient(-r * 0.3, -r * 0.3, r * 0.08, 0, 0, r);
    ebGrad.addColorStop(0, "rgba(255,255,255,0.92)");
    ebGrad.addColorStop(0.45, color);
    ebGrad.addColorStop(1, "rgba(255,255,255,0.22)");

    bCtx.shadowColor = color;
    bCtx.shadowBlur = 10;
    bCtx.fillStyle = ebGrad;
    bCtx.beginPath();
    bCtx.arc(0, 0, r, 0, Math.PI * 2);
    bCtx.fill();

    bCtx.shadowBlur = 0;
    bCtx.strokeStyle = "rgba(255,255,255,0.88)";
    bCtx.lineWidth = 3.5;
    bCtx.stroke();

    bCtx.strokeStyle = "rgba(255,255,255,0.92)";
    bCtx.lineWidth = 4.5;
    bCtx.lineCap = "round";
    bCtx.beginPath();
    bCtx.arc(0, 0, r * 0.66, -Math.PI * 0.85, -Math.PI * 0.35);
    bCtx.stroke();

    bubbleSpriteMap[color] = sc;
    return sc;
  }

  function getBgBubbleSprite(tint, withStroke) {
    var key = tint + (withStroke ? "_s" : "");
    if (bgBubbleSpriteMap[key]) return bgBubbleSpriteMap[key];
    var size = 64;
    var r = 26;
    var sc = document.createElement("canvas");
    sc.width = size;
    sc.height = size;
    var bCtx = sc.getContext("2d");
    bCtx.translate(size * 0.5, size * 0.5);

    var bGrad = bCtx.createRadialGradient(-r * 0.3, -r * 0.3, r * 0.1, 0, 0, r);
    bGrad.addColorStop(0, "rgba(255,255,255,0.9)");
    bGrad.addColorStop(0.55, tint);
    bGrad.addColorStop(1, "rgba(255,255,255,0.08)");
    bCtx.fillStyle = bGrad;
    bCtx.beginPath();
    bCtx.arc(0, 0, r, 0, Math.PI * 2);
    bCtx.fill();
    if (withStroke) {
      bCtx.strokeStyle = "rgba(255,255,255,0.55)";
      bCtx.lineWidth = 2.4;
      bCtx.stroke();
    }

    bgBubbleSpriteMap[key] = sc;
    return sc;
  }

  // Canvas drawing helpers
  function roundRectPath(c2d, x, y, w, h, r) {
    var rr = Math.min(r, w / 2, h / 2);
    c2d.beginPath();
    c2d.moveTo(x + rr, y);
    c2d.lineTo(x + w - rr, y);
    c2d.quadraticCurveTo(x + w, y, x + w, y + rr);
    c2d.lineTo(x + w, y + h - rr);
    c2d.quadraticCurveTo(x + w, y + h, x + w - rr, y + h);
    c2d.lineTo(x + rr, y + h);
    c2d.quadraticCurveTo(x, y + h, x, y + h - rr);
    c2d.lineTo(x, y + rr);
    c2d.quadraticCurveTo(x, y, x + rr, y);
    c2d.closePath();
  }

  function drawGummyGlyph(targetCtx, colorIdx, size) {
    targetCtx.save();
    targetCtx.fillStyle = "rgba(255, 255, 255, 0.34)";
    targetCtx.strokeStyle = "rgba(0, 0, 0, 0.14)";
    targetCtx.lineWidth = 1.2;
    var s = size * 0.24;

    if (colorIdx === 0) {
      targetCtx.beginPath();
      targetCtx.moveTo(0, s * 0.95);
      targetCtx.bezierCurveTo(-s * 1.15, s * 0.15, -s * 0.95, -s * 0.9, 0, -s * 0.38);
      targetCtx.bezierCurveTo(s * 0.95, -s * 0.9, s * 1.15, s * 0.15, 0, s * 0.95);
      targetCtx.fill();
      targetCtx.stroke();
    } else if (colorIdx === 1) {
      targetCtx.beginPath();
      targetCtx.moveTo(-s * 0.8, s * 0.6);
      targetCtx.quadraticCurveTo(-s * 0.9, -s * 0.85, s * 0.85, -s * 0.65);
      targetCtx.quadraticCurveTo(s * 0.85, s * 0.85, -s * 0.8, s * 0.6);
      targetCtx.fill();
      targetCtx.stroke();
    } else if (colorIdx === 2) {
      targetCtx.beginPath();
      targetCtx.moveTo(0, -s * 0.95);
      targetCtx.bezierCurveTo(s * 0.95, -s * 0.05, s * 0.95, s * 0.95, 0, s * 0.95);
      targetCtx.bezierCurveTo(-s * 0.95, s * 0.95, -s * 0.95, -s * 0.05, 0, -s * 0.95);
      targetCtx.fill();
      targetCtx.stroke();
    } else if (colorIdx === 3) {
      targetCtx.beginPath();
      for (var i = 0; i < 8; i++) {
        var ang = (i * Math.PI) / 4;
        var rad = i % 2 === 0 ? s * 1.0 : s * 0.42;
        var px = Math.cos(ang) * rad;
        var py = Math.sin(ang) * rad;
        if (i === 0) targetCtx.moveTo(px, py);
        else targetCtx.lineTo(px, py);
      }
      targetCtx.closePath();
      targetCtx.fill();
      targetCtx.stroke();
    } else {
      var pts = [[-s * 0.42, -s * 0.25], [s * 0.42, -s * 0.25], [0, s * 0.48]];
      for (var g = 0; g < pts.length; g++) {
        targetCtx.beginPath();
        targetCtx.arc(pts[g][0], pts[g][1], s * 0.42, 0, Math.PI * 2);
        targetCtx.fill();
      }
    }
    targetCtx.restore();
  }

  function drawPiece(p, now, isHint, isSelected, isLifted) {
    // Draw Fever rainbow afterimage trail if falling during Fever Mode
    if (p.trail && p.trail.length > 0 && feverTimer > 0) {
      var trailPalette = ["#ff499e", "#ffe94d", "#42ff7b", "#4de2ff"];
      for (var ti = 0; ti < p.trail.length; ti++) {
        var tr = p.trail[ti];
        ctx.save();
        ctx.globalAlpha = 0.24 * ((ti + 1) / p.trail.length);
        ctx.fillStyle = trailPalette[ti % trailPalette.length];
        var trR = cellSize * 0.34;
        roundRectPath(ctx, tr.x - trR, tr.y - trR, trR * 2, trR * 2, trR * 0.45);
        ctx.fill();
        ctx.restore();
      }
    }

    var cx = padPx + (p.x + 0.5) * cellSize + (p.offsetX || 0);
    var cy = padPx + (p.y + 0.5) * cellSize + (p.offsetY || 0);
    var scalePulse = isHint ? 1 + Math.sin(now * 0.01) * 0.07 : (isLifted ? 1.14 : 1);
    var rotHint = isHint ? Math.sin(now * 0.014) * 0.09 : 0;

    ctx.save();
    ctx.translate(cx, cy - (isLifted ? 4 : 0));
    ctx.rotate((p.rot || 0) + rotHint);
    ctx.scale(p.scaleX * scalePulse, p.scaleY * scalePulse);
    ctx.globalAlpha = Math.max(0, p.alpha);

    var r = cellSize * 0.445;

    if (isLifted) {
      ctx.fillStyle = "rgba(0, 0, 0, 0.34)";
      roundRectPath(ctx, -r * 0.96, -r * 0.96 + 6, r * 1.92, r * 1.92, r * 0.44);
      ctx.fill();
    }

    if (isSelected) {
      ctx.save();
      roundRectPath(ctx, -r - 3, -r - 3, (r + 3) * 2, (r + 3) * 2, cellSize * 0.25);
      ctx.strokeStyle = "rgba(255, 230, 77, 0.55)";
      ctx.lineWidth = 8;
      ctx.stroke();
      ctx.strokeStyle = "#ffffff";
      ctx.lineWidth = 3.5;
      ctx.stroke();
      ctx.restore();
    } else if (isHint) {
      var hintGlow = 0.45 + 0.35 * Math.sin(now * 0.01);
      ctx.save();
      roundRectPath(ctx, -r - 2.5, -r - 2.5, (r + 2.5) * 2, (r + 2.5) * 2, cellSize * 0.24);
      ctx.strokeStyle = "rgba(255, 240, 105, " + hintGlow.toFixed(3) + ")";
      ctx.lineWidth = 5;
      ctx.stroke();
      ctx.restore();
    }

    if (p.special === "rainbow" || p.special === "cap_h" || p.special === "cap_v") {
      var auraAlpha = 0.25 + 0.18 * Math.sin(now * 0.005 + p.id);
      ctx.save();
      ctx.globalAlpha *= auraAlpha;
      ctx.fillStyle = p.special === "rainbow" ? "#fff06b" : "#7eeeff";
      ctx.beginPath();
      ctx.arc(0, 0, r * 1.18, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    if (p.special === "rainbow") {
      drawRainbowStarburst(r, now);
    } else if (p.special === "cap_h" || p.special === "cap_v") {
      drawSodaCap(r, p.color, p.special, now);
    } else {
      var sprite = tileSprites[p.color] || tileSprites[0];
      if (sprite) {
        ctx.drawImage(sprite, -tileSpriteSize * 0.5, -tileSpriteSize * 0.5, tileSpriteSize, tileSpriteSize);
      }

      // Idle diagonal specular glint wave across board
      var waveProg = ((now * 0.001) % 3.4) / 3.4;
      var tileDiag = (p.x + p.y) / Math.max(1, COLS + ROWS - 2);
      var distWave = Math.abs(waveProg * 1.35 - 0.15 - tileDiag);
      if (distWave < 0.14 && !p.clearing) {
        var glintAlpha = (1 - distWave / 0.14) * 0.42;
        var tileCorner = r * (THEME_TILE_PALETTES[cachedThemeId || "classic"] || THEME_TILE_PALETTES.classic).tileRadiusRatio;
        ctx.save();
        roundRectPath(ctx, -r, -r, r * 2, r * 2, tileCorner);
        ctx.clip();
        ctx.fillStyle = "rgba(255, 255, 255, " + glintAlpha.toFixed(3) + ")";
        ctx.beginPath();
        ctx.moveTo(-r * 1.2, r * 0.2);
        ctx.lineTo(r * 0.2, -r * 1.2);
        ctx.lineTo(r * 0.85, -r * 1.2);
        ctx.lineTo(-r * 1.2, r * 0.85);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      }
    }

    // Frosted Sugar Ice overlay + twinkling crystal glint
    if (p.ice > 0) {
      ctx.save();
      ctx.strokeStyle = "#d8fbff";
      ctx.lineWidth = 3;
      roundRectPath(ctx, -r + 1, -r + 1, (r - 1) * 2, (r - 1) * 2, r * 0.4);
      ctx.stroke();
      ctx.fillStyle = "rgba(210, 252, 255, 0.34)";
      roundRectPath(ctx, -r + 2, -r + 2, (r - 2) * 2, (r - 2) * 2, r * 0.38);
      ctx.fill();
      ctx.strokeStyle = "rgba(255, 255, 255, 0.85)";
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(-r * 0.55, -r * 0.1);
      ctx.lineTo(-r * 0.1, -r * 0.55);
      ctx.moveTo(r * 0.15, r * 0.55);
      ctx.lineTo(r * 0.55, r * 0.15);
      ctx.stroke();

      var twinkle = Math.max(0, Math.sin(now * 0.004 + p.id * 1.7));
      if (twinkle > 0.25) {
        var sx = r * 0.48;
        var sy = -r * 0.48;
        var sp = r * 0.24 * twinkle;
        ctx.fillStyle = "rgba(255, 255, 255, " + twinkle.toFixed(2) + ")";
        ctx.beginPath();
        ctx.moveTo(sx, sy - sp);
        ctx.lineTo(sx + sp * 0.28, sy - sp * 0.28);
        ctx.lineTo(sx + sp, sy);
        ctx.lineTo(sx + sp * 0.28, sy + sp * 0.28);
        ctx.lineTo(sx, sy + sp);
        ctx.lineTo(sx - sp * 0.28, sy + sp * 0.28);
        ctx.lineTo(sx - sp, sy);
        ctx.lineTo(sx - sp * 0.28, sy - sp * 0.28);
        ctx.closePath();
        ctx.fill();
      }
      ctx.restore();
    }

    // 3-beat impact: bright white flash while waiting for zipper pop stagger
    if (p.clearing && !p.popped) {
      ctx.fillStyle = "rgba(255, 255, 255, 0.82)";
      roundRectPath(ctx, -r, -r, r * 2, r * 2, r * 0.44);
      ctx.fill();
    }

    ctx.restore();
  }

  function drawSodaCap(r, colorIdx, type, now) {
    var col = COLORS[colorIdx] || COLORS[2];
    var teeth = 14;
    var outer = r * 1.05;
    var inner = r * 0.87;

    ctx.beginPath();
    for (var i = 0; i < teeth * 2; i++) {
      var ang = (i * Math.PI) / teeth + now * 0.0008;
      var rad = i % 2 === 0 ? outer : inner;
      var px = Math.cos(ang) * rad;
      var py = Math.sin(ang) * rad;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();

    var rimGrad = ctx.createLinearGradient(-r, -r, r, r);
    rimGrad.addColorStop(0, "#ffffff");
    rimGrad.addColorStop(0.45, "#a6c8ff");
    rimGrad.addColorStop(1, "#55689e");
    ctx.fillStyle = rimGrad;
    ctx.fill();
    ctx.lineWidth = 1.5;
    ctx.strokeStyle = "#ffffff";
    ctx.stroke();

    var faceGrad = ctx.createRadialGradient(-r * 0.25, -r * 0.25, 2, 0, 0, r * 0.82);
    faceGrad.addColorStop(0, "#ffffff");
    faceGrad.addColorStop(0.35, col.top);
    faceGrad.addColorStop(1, col.bot);
    ctx.beginPath();
    ctx.arc(0, 0, r * 0.74, 0, Math.PI * 2);
    ctx.fillStyle = faceGrad;
    ctx.fill();

    ctx.save();
    if (type === "cap_v") ctx.rotate(Math.PI / 2);
    ctx.fillStyle = "#ffffff";
    ctx.strokeStyle = "rgba(18, 25, 68, 0.45)";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(-r * 0.56, 0);
    ctx.lineTo(-r * 0.24, -r * 0.22);
    ctx.lineTo(-r * 0.24, -r * 0.08);
    ctx.lineTo(r * 0.24, -r * 0.08);
    ctx.lineTo(r * 0.24, -r * 0.22);
    ctx.lineTo(r * 0.56, 0);
    ctx.lineTo(r * 0.24, r * 0.22);
    ctx.lineTo(r * 0.24, r * 0.08);
    ctx.lineTo(-r * 0.24, r * 0.08);
    ctx.lineTo(-r * 0.24, r * 0.22);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }

  function drawRainbowStarburst(r, now) {
    var rot = now * 0.0022;
    var points = 10;

    ctx.save();
    ctx.beginPath();
    for (var i = 0; i < points * 2; i++) {
      var ang = rot + (i * Math.PI) / points;
      var rad = i % 2 === 0 ? r * 1.08 : r * 0.64;
      var px = Math.cos(ang) * rad;
      var py = Math.sin(ang) * rad;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();

    ctx.lineWidth = 7;
    ctx.strokeStyle = "rgba(255, 232, 85, 0.42)";
    ctx.stroke();

    var grad = ctx.createLinearGradient(-r, -r, r, r);
    grad.addColorStop(0, "#ff4d94");
    grad.addColorStop(0.25, "#ffdd33");
    grad.addColorStop(0.5, "#42ff7b");
    grad.addColorStop(0.75, "#33c9ff");
    grad.addColorStop(1, "#a94dff");
    ctx.fillStyle = grad;
    ctx.fill();
    ctx.lineWidth = 2;
    ctx.strokeStyle = "#ffffff";
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(0, 0, r * 0.42, 0, Math.PI * 2);
    ctx.fillStyle = "#ffffff";
    ctx.fill();
    ctx.restore();
  }

  function stepSimulation(dt, now) {
    if (displayScore < score) {
      displayScore += Math.max(12, (score - displayScore) * Math.min(1, dt * 14));
      if (score - displayScore < 1) displayScore = score;
      dom.score.textContent = Math.floor(displayScore).toLocaleString() + " / " + levelTarget.toLocaleString();
      var pct = Math.min(100, Math.round((displayScore / Math.max(1, levelTarget)) * 100));
      dom.scoreFill.style.width = pct + "%";
    }

    // Fever countdown
    if (feverTimer > 0 && state !== "MODAL") {
      feverTimer = Math.max(0, feverTimer - dt);
      if (feverTimer === 0) {
        fever = 0;
        appEl.classList.remove("fever-active");
        dom.feverWrap.classList.remove("fever-overdrive");
        lastFeverText = "";
        lastFeverPct = -1;
        updateHUD();
      } else {
        updateFeverHUDOnly();
      }
    }

    if (spotlightAlpha > 0) {
      spotlightAlpha = Math.max(0, spotlightAlpha - dt * 1.2);
    }

    // Update app-wide overlay FX even during hit-stop
    for (var fi = flyingOrbs.length - 1; fi >= 0; fi--) {
      var orb = flyingOrbs[fi];
      orb.t += dt;
      orb.spin += dt * 12;
      if (orb.t >= orb.duration) {
        if (orb.kind === "fever") {
          triggerFeverJolt();
        } else if (orb.kind === "coin") {
          save.coins += Math.max(1, Math.round(1 * window.FizzMeta.getDropCoinMultiplier()));
          persistSave();
          dom.coins.textContent = save.coins.toLocaleString();
          window.FizzMeta.syncUI();
        }
        flyingOrbs.splice(fi, 1);
      }
    }

    for (var cfi = confetti.length - 1; cfi >= 0; cfi--) {
      var cf = confetti[cfi];
      cf.life -= dt;
      cf.x += cf.vx * dt;
      cf.y += cf.vy * dt;
      cf.vy += 420 * dt;
      cf.rot += cf.vRot * dt;
      if (cf.life <= 0) confetti.splice(cfi, 1);
    }

    // Advance 60fps living background bubbles
    var feverSpeed = feverTimer > 0 ? 3.2 : (1 + (fever / 100) * 0.9);
    for (var bgi = 0; bgi < bgBubbles.length; bgi++) {
      var bgb = bgBubbles[bgi];
      bgb.y -= (bgb.vy * feverSpeed * dt) / Math.max(200, fxH);
      if (bgb.y < -0.06) {
        bgb.y = 1.06;
        bgb.x = Math.random();
      }
    }

    // Advance colorful top & bottom board-edge bubble explosions
    for (var ebi = edgeBubbles.length - 1; ebi >= 0; ebi--) {
      var eb = edgeBubbles[ebi];
      eb.life += dt;
      eb.x += (eb.vx + Math.sin(eb.life * 8 + eb.wobblePhase) * 22) * dt;
      eb.y += eb.vy * dt;
      eb.vx *= Math.pow(0.25, dt);
      eb.vy *= Math.pow(0.22, dt);
      eb.vy += (eb.isTop ? -26 : -14) * dt;
      if (eb.life >= eb.maxLife) edgeBubbles.splice(ebi, 1);
    }

    if (now < hitStopUntil) return;

    if (shakeTime > 0) {
      shakeTime = Math.max(0, shakeTime - dt);
      if (shakeTime === 0) shakeAmp = 0;
    }

    if ((state === "SWAPPING" || state === "REVERTING") && swapAnim) {
      swapAnim.t += dt;
      var u = Math.min(1, swapAnim.t / swapAnim.duration);
      var ease = 1 - Math.pow(1 - u, 3);
      swapAnim.p1.x = swapAnim.c1 + (swapAnim.c2 - swapAnim.c1) * ease;
      swapAnim.p1.y = swapAnim.r1 + (swapAnim.r2 - swapAnim.r1) * ease;
      swapAnim.p2.x = swapAnim.c2 + (swapAnim.c1 - swapAnim.c2) * ease;
      swapAnim.p2.y = swapAnim.r2 + (swapAnim.r1 - swapAnim.r2) * ease;

      if (u >= 1) {
        if (state === "SWAPPING") {
          if (swapAnim.valid) {
            moves = Math.max(0, moves - 1);
            commitHeartIfNeeded();
            updateHUD();
            if (swapAnim.isSpecialCombo) {
              var sa = swapAnim;
              swapAnim = null;
              executeSpecialSwap(sa.r1, sa.c1, sa.r2, sa.c2);
            } else {
              board[swapAnim.r1][swapAnim.c1] = swapAnim.p2;
              board[swapAnim.r2][swapAnim.c2] = swapAnim.p1;
              swapAnim.p2.x = swapAnim.c1; swapAnim.p2.y = swapAnim.r1;
              swapAnim.p1.x = swapAnim.c2; swapAnim.p1.y = swapAnim.r2;
              var prio = [{ r: swapAnim.r1, c: swapAnim.c1 }, { r: swapAnim.r2, c: swapAnim.c2 }];
              swapAnim = null;
              comboCount = 1;
              var m = analyzeMatches(board, prio);
              detonateCells(m.clearList, { spawns: m.spawns });
            }
          } else {
            window.FizzAudio.playInvalid();
            state = "REVERTING";
            var oldP1 = swapAnim.p1;
            swapAnim.p1 = swapAnim.p2;
            swapAnim.p2 = oldP1;
            var tmpR = swapAnim.r1;
            var tmpC = swapAnim.c1;
            swapAnim.r1 = swapAnim.r2;
            swapAnim.c1 = swapAnim.c2;
            swapAnim.r2 = tmpR;
            swapAnim.c2 = tmpC;
            swapAnim.p1.x = swapAnim.c1; swapAnim.p1.y = swapAnim.r1;
            swapAnim.p2.x = swapAnim.c2; swapAnim.p2.y = swapAnim.r2;
            swapAnim.t = 0;
          }
        } else {
          swapAnim.p1.x = swapAnim.c2; swapAnim.p1.y = swapAnim.r2;
          swapAnim.p2.x = swapAnim.c1; swapAnim.p2.y = swapAnim.r1;
          swapAnim = null;
          state = "IDLE";
          lastActionTime = performance.now();
        }
      }
    }

    // Idle hint after 5 seconds of inactivity
    if (state === "IDLE" && !hintMove && performance.now() - lastActionTime > 5000) {
      hintMove = findValidMove(board);
    }

    // 3-beat staggered zipper pop animation
    if (state === "RESOLVING") {
      resolveTimer -= dt;
      for (var r = 0; r < ROWS; r++) {
        for (var c = 0; c < COLS; c++) {
          var cp = board[r][c];
          if (cp && cp.clearing) {
            cp.clearElapsed += dt;
            if (cp.clearElapsed < cp.clearDelay) {
              cp.scaleX = 1.22;
              cp.scaleY = 1.22;
              cp.alpha = 1;
            } else {
              if (!cp.popped) {
                cp.popped = true;
                spawnPopParticles(r, c, cp.color, cp.special ? 12 : 8);
              }
              var prog = Math.min(1, (cp.clearElapsed - cp.clearDelay) / 0.18);
              cp.scaleX = Math.max(0, 1 + Math.sin(prog * Math.PI) * 0.24 - prog * 1.2);
              cp.scaleY = cp.scaleX;
              cp.alpha = Math.max(0, 1 - prog);
            }
          }
        }
      }
      if (resolveTimer <= 0) {
        applyPendingSpawns();
        applyGravityAndRefill();
      }
    }

    // Falling, recoil spring-back, and Fever trails
    for (var rr = 0; rr < ROWS; rr++) {
      for (var cc = 0; cc < COLS; cc++) {
        var piece = board[rr][cc];
        if (!piece || piece.clearing) continue;

        // Neighbor shockwave recoil spring-back
        piece.velOffX += -piece.offsetX * 140 * dt;
        piece.velOffY += -piece.offsetY * 140 * dt;
        var damp = Math.pow(0.015, dt);
        piece.velOffX *= damp;
        piece.velOffY *= damp;
        piece.offsetX += piece.velOffX * dt;
        piece.offsetY += piece.velOffY * dt;

        if (state !== "SWAPPING" && state !== "REVERTING") {
          piece.x += (piece.targetX - piece.x) * Math.min(1, dt * 18);
          if (piece.y < piece.targetY) {
            if (feverTimer > 0) {
              var trPos = {
                x: padPx + (piece.x + 0.5) * cellSize,
                y: padPx + (piece.y + 0.5) * cellSize
              };
              piece.trail.push(trPos);
              if (piece.trail.length > 4) piece.trail.shift();
            }
            piece.velY += 34 * dt;
            piece.y += piece.velY * dt;
            if (piece.y >= piece.targetY) {
              piece.y = piece.targetY;
              if (piece.velY > 4) {
                piece.scaleX = 1.18;
                piece.scaleY = 0.82;
              }
              piece.velY = 0;
            }
          } else {
            piece.y += (piece.targetY - piece.y) * Math.min(1, dt * 18);
            if (piece.trail.length > 0) piece.trail.shift();
          }
        }
        piece.scaleX += (1 - piece.scaleX) * Math.min(1, dt * 14);
        piece.scaleY += (1 - piece.scaleY) * Math.min(1, dt * 14);
      }
    }

    if (state === "BONUS") {
      if (bonusShotsRemaining > 0) {
        bonusShotTimer -= dt;
        if (bonusShotTimer <= 0) {
          bonusShotsRemaining--;
          moves = Math.max(0, moves - 1);
          bonusShotTimer = 0.22;

          var rr = Math.floor(Math.random() * ROWS);
          var cc = Math.floor(Math.random() * COLS);
          var targetCenter = cellCenterPx(rr, cc);
          spawnBeam(rr, cc, bonusShotsRemaining % 2 === 0 ? "h" : "v");
          spawnShockwave(targetCenter.x, targetCenter.y, "#ffe969");
          spawnPopParticles(rr, cc, Math.floor(Math.random() * NUM_COLORS), 12);
          triggerShake(4.5, 0.14);
          window.FizzAudio.playCapBlast();

          var shotPts = 200 * (feverTimer > 0 ? 2 : 1);
          addScore(shotPts, targetCenter.x, targetCenter.y);

          var fromApp = boardCellToAppPx(rr, cc);
          var coinDst = elCenterInAppPx(dom.coins);
          launchOrb("coin", fromApp, coinDst, 0);
          spawnEdgeBubbleBurst(1.2, -1);
          updateHUD();
        }
      } else if (bonusExcessMoves > 0) {
        var extraPts = bonusExcessMoves * 150;
        var extraCoins = Math.round(bonusExcessMoves * 2 * window.FizzMeta.getDropCoinMultiplier());
        addScore(extraPts, boardW * 0.5, boardH * 0.45);
        save.coins += extraCoins;
        moves = 0;
        bonusExcessMoves = 0;
        persistSave();
        updateHUD();
      } else {
        if (confetti.length === 0) spawnConfettiBurst(60);
        bonusDoneTimer -= dt;
        if (bonusDoneTimer <= 0) {
          openWinModal();
        }
      }
    }

    if (state === "FALLING") {
      fallTimer -= dt;
      var anyMoving = false;
      for (var fr = 0; fr < ROWS; fr++) {
        for (var fc = 0; fc < COLS; fc++) {
          var fp = board[fr][fc];
          if (fp && (Math.abs(fp.y - fp.targetY) > 0.03 || Math.abs(fp.x - fp.targetX) > 0.03)) {
            anyMoving = true;
          }
        }
      }
      if (fallTimer <= 0 && !anyMoving) {
        settleOrCascade();
      }
    }

    // Board particles, lightning, beams, shockwaves, popups, banners
    for (var pi = particles.length - 1; pi >= 0; pi--) {
      var pt = particles[pi];
      pt.life -= dt;
      pt.x += pt.vx * dt;
      pt.y += pt.vy * dt;
      pt.vy += 290 * dt;
      if (pt.life <= 0) particles.splice(pi, 1);
    }

    for (var li = lightningArcs.length - 1; li >= 0; li--) {
      lightningArcs[li].life -= dt;
      if (lightningArcs[li].life <= 0) lightningArcs.splice(li, 1);
    }

    for (var bmi = beams.length - 1; bmi >= 0; bmi--) {
      beams[bmi].life -= dt;
      if (beams[bmi].life <= 0) beams.splice(bmi, 1);
    }

    for (var swi = shockwaves.length - 1; swi >= 0; swi--) {
      var sw = shockwaves[swi];
      sw.life -= dt;
      var swProg = 1 - Math.max(0, sw.life / sw.maxLife);
      sw.r = cellSize * 0.3 + (sw.maxR - cellSize * 0.3) * swProg;
      if (sw.life <= 0) shockwaves.splice(swi, 1);
    }

    for (var pui = popups.length - 1; pui >= 0; pui--) {
      var pu = popups[pui];
      pu.life -= dt;
      pu.y += pu.vy * dt;
      if (pu.life <= 0) popups.splice(pui, 1);
    }

    for (var bni = banners.length - 1; bni >= 0; bni--) {
      var bn = banners[bni];
      bn.life -= dt;
      bn.scale += (1 - bn.scale) * Math.min(1, dt * 15);
      if (bn.life <= 0) banners.splice(bni, 1);
    }
  }

  function render(now) {
    if (cachedThemeId !== getActiveThemeId()) {
      buildStaticSprites();
      lastBgRenderTime = 0;
      lastBgStateKey = "";
    }
    ctx.save();
    ctx.scale(dpr, dpr);
    ctx.clearRect(0, 0, boardW, boardH);

    if (shakeTime > 0 && shakeAmp > 0) {
      var sx = (Math.random() - 0.5) * shakeAmp * 2;
      var sy = (Math.random() - 0.5) * shakeAmp * 2;
      ctx.translate(sx, sy);
    }

    // High-contrast deep-indigo checkerboard cells
    if (boardBgSprite) {
      ctx.drawImage(boardBgSprite, 0, 0, boardW, boardH);
    }

    ctx.save();
    roundRectPath(ctx, 0, 0, boardW, boardH, 13);
    ctx.clip();

    if (spotlightAlpha > 0) {
      ctx.fillStyle = "rgba(8, 6, 32, " + spotlightAlpha + ")";
      ctx.fillRect(0, 0, boardW, boardH);
    }

    // Draw pieces (deferring lifted drag tile so it renders on top)
    var liftedPiece = null;
    for (var rr = 0; rr < ROWS; rr++) {
      for (var cc = 0; cc < COLS; cc++) {
        var piece = board[rr][cc];
        if (!piece) continue;
        var isGrabbed = pointerState.active && pointerState.cell &&
          pointerState.cell.r === rr && pointerState.cell.c === cc;
        if (isGrabbed) {
          liftedPiece = { piece: piece, r: rr, c: cc };
          continue;
        }
        var isHint = hintMove &&
          ((hintMove.r1 === rr && hintMove.c1 === cc) || (hintMove.r2 === rr && hintMove.c2 === cc));
        var isSel = selectedCell && selectedCell.r === rr && selectedCell.c === cc;
        drawPiece(piece, now, isHint, isSel, false);
      }
    }

    if (liftedPiece) {
      drawPiece(liftedPiece.piece, now, false, true, true);
    }

    // Expanding shockwave rings
    for (var swi = 0; swi < shockwaves.length; swi++) {
      var sw = shockwaves[swi];
      var swAlpha = Math.max(0, sw.life / sw.maxLife);
      ctx.save();
      ctx.strokeStyle = sw.color;
      ctx.globalAlpha = swAlpha * 0.28;
      ctx.lineWidth = Math.max(5, 13 * swAlpha);
      ctx.beginPath();
      ctx.arc(sw.x, sw.y, sw.r, 0, Math.PI * 2);
      ctx.stroke();

      ctx.globalAlpha = swAlpha * 0.85;
      ctx.lineWidth = Math.max(2, 6 * swAlpha);
      ctx.stroke();
      ctx.restore();
    }

    // Soda Cap & Rocket beams
    for (var bi = 0; bi < beams.length; bi++) {
      var bm = beams[bi];
      var alpha = Math.max(0, bm.life / bm.maxLife);
      ctx.save();
      var thickness = cellSize * 0.65 * alpha;
      var glowThick = thickness * 2.1;
      ctx.globalAlpha = alpha * 0.36;
      ctx.fillStyle = "#4fe6ff";
      if (bm.dir === "h") {
        ctx.fillRect(0, bm.y - glowThick * 0.5, boardW, glowThick);
      } else {
        ctx.fillRect(bm.x - glowThick * 0.5, 0, glowThick, boardH);
      }
      ctx.globalAlpha = alpha;
      ctx.fillStyle = "#ffffff";
      if (bm.dir === "h") {
        ctx.fillRect(0, bm.y - thickness * 0.5, boardW, thickness);
      } else {
        ctx.fillRect(bm.x - thickness * 0.5, 0, thickness, boardH);
      }
      ctx.restore();
    }

    // Golden lightning arcs
    for (var li = 0; li < lightningArcs.length; li++) {
      var arc = lightningArcs[li];
      var aAlpha = Math.max(0, arc.life / arc.maxLife);
      ctx.save();
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.beginPath();
      for (var pti = 0; pti < arc.pts.length; pti++) {
        if (pti === 0) ctx.moveTo(arc.pts[pti].x, arc.pts[pti].y);
        else ctx.lineTo(arc.pts[pti].x, arc.pts[pti].y);
      }
      ctx.globalAlpha = aAlpha * 0.3;
      ctx.strokeStyle = "#ffb703";
      ctx.lineWidth = 11;
      ctx.stroke();

      ctx.globalAlpha = aAlpha;
      ctx.strokeStyle = arc.color;
      ctx.lineWidth = 4.5;
      ctx.stroke();

      ctx.strokeStyle = "#ffffff";
      ctx.lineWidth = 1.8;
      ctx.stroke();
      ctx.restore();
    }

    // Candy shards & fizz bubbles
    for (var pi = 0; pi < particles.length; pi++) {
      var pt = particles[pi];
      ctx.save();
      ctx.globalAlpha = Math.max(0, pt.life / pt.maxLife);
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, pt.size, 0, Math.PI * 2);
      if (pt.bubble) {
        ctx.fillStyle = "rgba(255,255,255,0.48)";
        ctx.fill();
        ctx.strokeStyle = "#ffffff";
        ctx.lineWidth = 1.2;
        ctx.stroke();
      } else {
        ctx.fillStyle = pt.color;
        ctx.fill();
      }
      ctx.restore();
    }

    // Floating score popups
    for (var pui = 0; pui < popups.length; pui++) {
      var pu = popups[pui];
      var puAlpha = Math.min(1, (pu.life / pu.maxLife) * 1.4);
      ctx.save();
      ctx.globalAlpha = Math.max(0, puAlpha);
      ctx.font = "900 " + Math.round(cellSize * 0.42) + "px 'Avenir Next', 'Nunito', sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.lineWidth = 4;
      ctx.strokeStyle = "#3f1459";
      ctx.strokeText(pu.text, pu.x, pu.y);
      ctx.fillStyle = pu.color;
      ctx.fillText(pu.text, pu.x, pu.y);
      ctx.restore();
    }

    // Comic arcade callout banners
    for (var bni = 0; bni < banners.length; bni++) {
      var bn = banners[bni];
      var bAlpha = bn.life < 0.25 ? bn.life / 0.25 : 1;
      ctx.save();
      ctx.globalAlpha = Math.max(0, bAlpha);
      ctx.translate(boardW * 0.5, boardH * 0.46 - bni * 36);
      ctx.scale(bn.scale, bn.scale);

      var fontSize = Math.round(boardW * 0.125);
      ctx.font = "900 " + fontSize + "px 'Avenir Next', 'Trebuchet MS', sans-serif";
      var measuredW = ctx.measureText(bn.text).width;
      if (measuredW > boardW * 0.86) {
        fontSize = Math.max(20, Math.floor(fontSize * ((boardW * 0.86) / measuredW)));
        ctx.font = "900 " + fontSize + "px 'Avenir Next', 'Trebuchet MS', sans-serif";
      }
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";

      ctx.lineWidth = Math.max(6, fontSize * 0.22);
      ctx.lineJoin = "round";
      ctx.strokeStyle = "rgba(74, 15, 92, 0.45)";
      ctx.strokeText(bn.text, 0, 3);

      ctx.strokeStyle = "#4d1157";
      ctx.strokeText(bn.text, 0, 0);

      var textGrad = ctx.createLinearGradient(0, -fontSize * 0.5, 0, fontSize * 0.5);
      textGrad.addColorStop(0, "#fff880");
      textGrad.addColorStop(0.55, "#ffb703");
      textGrad.addColorStop(1, "#ff6b00");
      ctx.fillStyle = textGrad;
      ctx.fillText(bn.text, 0, 0);
      ctx.restore();
    }

    ctx.restore();
    ctx.restore();

    // Render full-app overlay FX (arcing coins, fever orbs, confetti) only when active or clearing stale pixels
    var hasFx = flyingOrbs.length > 0 || confetti.length > 0 || edgeBubbles.length > 0;
    if (hasFx || fxCanvasDirty) {
      fxCtx.save();
      fxCtx.scale(fxDpr, fxDpr);
      fxCtx.clearRect(0, 0, fxW, fxH);

      if (hasFx) {
        for (var fi = 0; fi < flyingOrbs.length; fi++) {
          var orb = flyingOrbs[fi];
          if (orb.t < 0) continue;
          var u = Math.min(1, orb.t / orb.duration);
          var omt = 1 - u;
          var ox = omt * omt * orb.sx + 2 * omt * u * orb.cx + u * u * orb.tx;
          var oy = omt * omt * orb.sy + 2 * omt * u * orb.cy + u * u * orb.ty;

          fxCtx.save();
          fxCtx.translate(ox, oy);
          if (orb.kind === "fever") {
            if (feverOrbSprite) {
              fxCtx.drawImage(feverOrbSprite, -24, -24, 48, 48);
            }
          } else {
            var squish = Math.max(0.28, Math.abs(Math.cos(orb.spin)));
            fxCtx.scale(squish, 1);
            if (coinOrbSprite) {
              fxCtx.drawImage(coinOrbSprite, -24, -24, 48, 48);
            }
          }
          fxCtx.restore();
        }

        for (var cfi = 0; cfi < confetti.length; cfi++) {
          var cf = confetti[cfi];
          fxCtx.save();
          fxCtx.globalAlpha = Math.min(1, cf.life);
          fxCtx.translate(cf.x, cf.y);
          fxCtx.rotate(cf.rot);
          fxCtx.fillStyle = cf.color;
          fxCtx.fillRect(-cf.w * 0.5, -cf.h * 0.5, cf.w, cf.h);
          fxCtx.restore();
        }

        // Render colorful top & bottom board-edge bubble explosions from pre-rendered sprites
        for (var ebi = 0; ebi < edgeBubbles.length; ebi++) {
          var eb = edgeBubbles[ebi];
          var p = eb.life / eb.maxLife;
          fxCtx.save();
          if (p > 0.88) {
            var popU = (p - 0.88) / 0.12;
            fxCtx.globalAlpha = Math.max(0, 1 - popU);
            fxCtx.strokeStyle = eb.color;
            fxCtx.lineWidth = 2.5;
            fxCtx.beginPath();
            fxCtx.arc(eb.x, eb.y, eb.r * (1 + popU * 0.65), 0, Math.PI * 2);
            fxCtx.stroke();
          } else {
            var fadeIn = Math.min(1, eb.life / 0.08);
            var wobble = 1 + Math.sin(eb.life * 16 + eb.wobblePhase) * 0.08;
            fxCtx.globalAlpha = 0.92 * fadeIn;
            fxCtx.translate(eb.x, eb.y);
            fxCtx.scale(wobble, 2 - wobble);

            var ebSprite = getEdgeBubbleSprite(eb.color);
            var drawHalf = eb.r * 1.5;
            fxCtx.drawImage(ebSprite, -drawHalf, -drawHalf, drawHalf * 2, drawHalf * 2);
          }
          fxCtx.restore();
        }

        fxCanvasDirty = true;
      } else {
        fxCanvasDirty = false;
      }

      fxCtx.restore();
    }

    // Render living background canvas behind UI & board
    renderBackground(now);
  }

  function getBlobPalette() {
    if (feverTimer > 0) {
      return ["rgba(255,46,147,0.34)", "rgba(0,229,255,0.32)", "rgba(255,230,0,0.3)", "rgba(184,77,255,0.34)", "rgba(77,255,94,0.28)"];
    }
    var th = save.shop && save.shop.theme;
    if (th === "neon") {
      return ["rgba(77,226,255,0.24)", "rgba(255,42,168,0.26)", "rgba(138,77,255,0.26)", "rgba(42,255,212,0.2)", "rgba(255,102,217,0.22)"];
    }
    if (th === "sunset") {
      return ["rgba(255,240,117,0.3)", "rgba(255,92,138,0.28)", "rgba(255,159,67,0.3)", "rgba(179,92,255,0.26)", "rgba(255,214,165,0.28)"];
    }
    if (th === "obsidian_gold") {
      return ["rgba(255,215,96,0.26)", "rgba(218,154,32,0.24)", "rgba(255,236,158,0.20)", "rgba(184,122,18,0.22)", "rgba(255,194,64,0.20)"];
    }
    if (th === "retro_arcade") {
      return ["rgba(0,245,255,0.26)", "rgba(255,30,156,0.26)", "rgba(154,64,255,0.24)", "rgba(0,224,184,0.20)", "rgba(255,230,48,0.18)"];
    }
    return ["rgba(255,255,255,0.26)", "rgba(110,235,255,0.26)", "rgba(255,122,217,0.24)", "rgba(184,140,255,0.24)", "rgba(255,236,130,0.22)"];
  }

  function renderBackground(now) {
    var bgStateKey = (feverTimer > 0 ? "F" : "N") + "_" + ((save.shop && save.shop.theme) || "default");
    if (bgStateKey === lastBgStateKey && (now - lastBgRenderTime) < 32) {
      return;
    }
    lastBgRenderTime = now;
    lastBgStateKey = bgStateKey;

    var tSec = now * 0.001;
    var raySpeed = feverTimer > 0 ? 0.34 : (0.09 + (fever / 100) * 0.09);

    bgCtx.save();
    bgCtx.scale(bgDpr, bgDpr);
    bgCtx.clearRect(0, 0, fxW, fxH);

    // 1. Drifting liquid caustic / aurora blobs
    var blobCols = getBlobPalette();
    for (var i = 0; i < bgBlobs.length; i++) {
      var b = bgBlobs[i];
      var bx = fxW * (b.ax + Math.sin(tSec * b.sx + b.phase) * 0.14);
      var by = fxH * (b.ay + Math.cos(tSec * b.sy + b.phase) * 0.12);
      var br = fxW * b.r;
      var grad = bgCtx.createRadialGradient(bx, by, 0, bx, by, br);
      grad.addColorStop(0, blobCols[i % blobCols.length]);
      grad.addColorStop(1, "rgba(255,255,255,0)");
      bgCtx.fillStyle = grad;
      bgCtx.beginPath();
      bgCtx.arc(bx, by, br, 0, Math.PI * 2);
      bgCtx.fill();
    }

    // 2. Rotating translucent arcade sunbeams behind board
    bgCtx.save();
    bgCtx.translate(fxW * 0.5, fxH * 0.52);
    bgCtx.rotate(tSec * raySpeed);
    var rayLen = Math.max(fxW, fxH) * 0.95;
    var rayAlpha = feverTimer > 0 ? 0.14 : 0.07;
    bgCtx.fillStyle = "rgba(255, 255, 255, " + rayAlpha + ")";
    var numRays = 10;
    for (var ri = 0; ri < numRays; ri++) {
      var a0 = (ri * Math.PI * 2) / numRays;
      var a1 = a0 + 0.18;
      bgCtx.beginPath();
      bgCtx.moveTo(0, 0);
      bgCtx.lineTo(Math.cos(a0) * rayLen, Math.sin(a0) * rayLen);
      bgCtx.lineTo(Math.cos(a1) * rayLen, Math.sin(a1) * rayLen);
      bgCtx.closePath();
      bgCtx.fill();
    }
    bgCtx.restore();

    // 3. 3-depth parallax rising carbonation bubbles inside #app (sprite stamps)
    for (var bi = 0; bi < bgBubbles.length; bi++) {
      var sb = bgBubbles[bi];
      var sx = sb.x * fxW + Math.sin(tSec * sb.swayFreq + sb.phase) * sb.swayAmp;
      var sy = sb.y * fxH;
      var sprite = getBgBubbleSprite(sb.tint, sb.layer >= 1);
      var drawR = sb.r * (32 / 26);
      bgCtx.globalAlpha = sb.layer === 0 ? 0.45 : (sb.layer === 1 ? 0.38 : 0.22);
      bgCtx.drawImage(sprite, sx - drawR, sy - drawR, drawR * 2, drawR * 2);
    }
    bgCtx.globalAlpha = 1;

    bgCtx.restore();
  }

  var lastTime = performance.now();
  function loop(now) {
    var dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
    lastTime = now;
    stepSimulation(dt, now);
    render(now);
    requestAnimationFrame(loop);
  }

  window.__fizzDebug = function () {
    return {
      state: state,
      level: save.level,
      currentLevel: currentLevel,
      resultModal: resultModal,
      hintMove: hintMove ? Object.assign({}, hintMove) : null,
      reviewPromptsShown: save.reviewPromptsShown || 0,
      reviewPromptLevel: save.reviewPromptLevel || 0,
      heartCommittedThisLevel: heartCommittedThisLevel,
      score: score,
      moves: moves,
      coins: save.coins,
      boosters: Object.assign({}, save.boosters),
      validMove: findValidMove(board),
      cols: COLS,
      rows: ROWS,
      cellSize: cellSize,
      boardW: boardW,
      boardH: boardH,
      fever: fever,
      feverActive: feverTimer > 0,
      wave: currentWave,
      isDailyMode: isDailyMode,
      winStreak: save.winStreak,
      starChest: save.starChest,
      quest: Object.assign({}, save.quest),
      shop: Object.assign({}, save.shop),
      daily: Object.assign({}, save.daily),
      spinTokens: save.spinTokens || 0,
      consecutiveFails: save.consecutiveFails || 0,
      doubleCoinsActive: Date.now() < (save.doubleCoinsUntil || 0)
    };
  };

  window.FizzMeta.init({
    onStartDaily: function (dateStr) {
      startLevel(save.level, { dailyDate: dateStr });
    },
    onRefreshHUD: updateHUD,
    onThemeChange: function () {
      if (boardW > 0 && boardH > 0) {
        buildStaticSprites();
        lastBgRenderTime = 0;
        lastBgStateKey = "";
      }
    },
    onModalOpen: function () {
      if (state !== "MODAL") priorState = state;
      state = "MODAL";
    },
    onModalClose: function () {
      if (resultModal) {
        showPendingResultModal();
        return;
      }
      if (state === "MODAL") {
        state = priorState === "MODAL" ? "IDLE" : priorState;
      }
      lastActionTime = performance.now();
      if (state === "IDLE" && moves <= 0) {
        checkEndOfLevel();
      }
    },
    onConfetti: function () {
      spawnConfettiBurst(55);
    }
  });

  resizeCanvas();
  requestAnimationFrame(resizeCanvas);
  startLevel(save.level);
  requestAnimationFrame(loop);
})();
