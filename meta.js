(function () {
  "use strict";

  var SAVE_KEY_V2 = "fizz_pop_mania_save_v2";
  var SAVE_KEY_V1 = "fizz_pop_mania_save_v1";

  var CRATE_COOLDOWN_MS = 4 * 60 * 60 * 1000;
  var CRATE_MAX_PER_DAY = 3;
  var HEART_REGEN_MS = 20 * 60 * 1000;
  var HEART_REFILL_COINS = 300;
  var MAX_HEARTS = 5;
  var STAR_CHEST_COST = 10;
  var PIGGY_START = 600;
  var PIGGY_BREAK_MIN = 1800;
  var PIGGY_CAP = 3600;

  var QUEST_COLORS = [
    { name: "Red", hex: "#ff2a55" },
    { name: "Green", hex: "#35d41c" },
    { name: "Blue", hex: "#1588ff" },
    { name: "Yellow", hex: "#ffbe0b" },
    { name: "Purple", hex: "#9e25ff" }
  ];

  var UPGRADE_DEFS = [
    { key: "fountain", name: "Fizz Fountain", desc: "+10% in-game coin drops per lvl", prices: [250, 550, 1000] },
    { key: "jukebox",  name: "Neon Jukebox",  desc: "+15% Fever gain per lvl", prices: [250, 550, 1000] },
    { key: "tap",      name: "Rainbow Tap",   desc: "Start with Fever + Soda Cap", prices: [250, 550, 1000] }
  ];

  var THEME_DEFS = [
    { id: "classic",       name: "Classic Candy",  price: 0,   vipOnly: false, swatch: "linear-gradient(135deg, #5d6eff 0%, #7be6ff 36%, #ff7ac8 70%, #ffbe0b 100%)" },
    { id: "neon",          name: "Midnight Neon",  price: 300, vipOnly: false, swatch: "linear-gradient(135deg, #0d1336 0%, #38e8ff 44%, #ff2aa8 76%, #59117a 100%)" },
    { id: "sunset",        name: "Sunset Fizz",    price: 450, vipOnly: false, swatch: "linear-gradient(135deg, #ff7b54 0%, #ffb26b 36%, #ff5e8a 70%, #59163c 100%)" },
    { id: "obsidian_gold", name: "Obsidian Gold",  price: 0,   vipOnly: true,  swatch: "linear-gradient(135deg, #0b0c12 0%, #24212b 42%, #f0c451 74%, #9c6b12 100%)" },
    { id: "retro_arcade",  name: "Retro Arcade",   price: 0,   vipOnly: true,  swatch: "linear-gradient(135deg, #100826 0%, #470e68 38%, #00f5ff 70%, #ff1e9c 100%)" }
  ];

  var BOOSTER_PRICES = [
    { key: "shuffle", label: "+1 Shuffle", price: 200 },
    { key: "hammer",  label: "+1 Hammer",  price: 250 },
    { key: "rocket",  label: "+1 Rocket",  price: 350 },
    { key: "rainbow", label: "+1 Rainbow", price: 500 }
  ];

  var STREAK_REWARDS = [
    { day: 1, coins: 50,  booster: null,      unlimitedMin: 0,  label: "50c" },
    { day: 2, coins: 80,  booster: "hammer",  unlimitedMin: 0,  label: "80c+🔨" },
    { day: 3, coins: 100, booster: "rocket",  unlimitedMin: 0,  label: "100c+🚀" },
    { day: 4, coins: 130, booster: "shuffle", unlimitedMin: 0,  label: "130c+🔀" },
    { day: 5, coins: 160, booster: "rainbow", unlimitedMin: 0,  label: "160c+🌈" },
    { day: 6, coins: 200, booster: null,      unlimitedMin: 15, label: "200c+15m❤" },
    { day: 7, coins: 300, booster: "mega7",   unlimitedMin: 0,  label: "300c+2⚡" }
  ];

  var BOOSTER_NAMES = {
    hammer: "Hammer",
    rocket: "Rocket",
    rainbow: "Rainbow Orb",
    shuffle: "Shuffle"
  };

  var hooks = {
    onStartDaily: function () {},
    onRefreshHUD: function () {},
    onThemeChange: function () {},
    onModalOpen: function () {},
    onModalClose: function () {},
    onConfetti: function () {},
    onHeartsRestoredPlay: null
  };

  var appEl = document.getElementById("app");
  var dom = {
    streakPill: document.getElementById("streak-pill"),
    streakNum: document.getElementById("hud-streak"),
    questPill: document.getElementById("quest-pill"),
    questFill: document.getElementById("quest-fill"),
    questDot: document.getElementById("quest-dot"),
    questLabel: document.getElementById("quest-label"),
    questBadge: document.getElementById("quest-badge"),
    chestPill: document.getElementById("chest-pill"),
    chestLabel: document.getElementById("chest-label"),
    chestBadge: document.getElementById("chest-badge"),
    btnShop: document.getElementById("btn-shop"),
    shopBadge: document.getElementById("shop-badge"),
    btnSpin: document.getElementById("btn-spin"),
    spinBadge: document.getElementById("spin-badge"),
    btnDaily: document.getElementById("btn-daily"),
    dailyBadge: document.getElementById("daily-badge"),
    heartsRow: document.getElementById("hud-hearts"),
    heartsTimer: document.getElementById("hearts-timer"),
    modalOverlay: document.getElementById("modal-overlay"),
    modalShop: document.getElementById("modal-shop"),
    modalDaily: document.getElementById("modal-daily"),
    modalSpin: document.getElementById("modal-spin"),
    modalReward: document.getElementById("modal-reward"),
    modalHearts: document.getElementById("modal-hearts"),
    modalStarter: document.getElementById("modal-starter"),
    modalLegal: document.getElementById("modal-legal"),
    btnCloseShop: document.getElementById("btn-close-shop"),
    btnCloseDaily: document.getElementById("btn-close-daily"),
    btnCloseSpin: document.getElementById("btn-close-spin"),
    btnCloseHearts: document.getElementById("btn-close-hearts"),
    btnCloseStarter: document.getElementById("btn-close-starter"),
    btnCloseLegal: document.getElementById("btn-close-legal"),
    btnLegalOk: document.getElementById("btn-legal-ok"),
    btnRewardOk: document.getElementById("btn-reward-ok"),
    spinTokensLabel: document.getElementById("spin-tokens-label"),
    spinSurgeLabel: document.getElementById("spin-surge-label"),
    btnSpinOdds: document.getElementById("btn-spin-odds"),
    spinOddsBox: document.getElementById("spin-odds-box"),
    spinWheelCanvas: document.getElementById("spin-wheel-canvas"),
    spinResultLine: document.getElementById("spin-result-line"),
    btnDoSpin: document.getElementById("btn-do-spin"),
    winChestFill: document.getElementById("win-chest-fill"),
    winChestText: document.getElementById("win-chest-text"),
    winQuestFill: document.getElementById("win-quest-fill"),
    winQuestText: document.getElementById("win-quest-text"),
    shopCoins: document.getElementById("shop-coins"),
    shopTabs: document.getElementById("shop-tabs"),
    shopTabBar: document.getElementById("shop-tab-bar"),
    shopTabBoosters: document.getElementById("shop-tab-boosters"),
    shopTabStore: document.getElementById("shop-tab-store"),
    shopTabStoreBtn: document.getElementById("shop-tab-store-btn"),
    sceneFountain: document.getElementById("scene-fountain"),
    sceneJukebox: document.getElementById("scene-jukebox"),
    sceneTap: document.getElementById("scene-tap"),
    shopUpgrades: document.getElementById("shop-upgrades"),
    shopThemes: document.getElementById("shop-themes"),
    shopBoosters: document.getElementById("shop-boosters"),
    dailyLadder: document.getElementById("daily-ladder"),
    btnClaimStreak: document.getElementById("btn-claim-streak"),
    crateStatus: document.getElementById("crate-status"),
    btnClaimCrate: document.getElementById("btn-claim-crate"),
    dailyChallengeDate: document.getElementById("daily-challenge-date"),
    btnPlayDaily: document.getElementById("btn-play-daily"),
    rewardTitle: document.getElementById("reward-title"),
    rewardBody: document.getElementById("reward-body"),
    heartsStatusText: document.getElementById("hearts-status-text"),
    heartsTimerBig: document.getElementById("hearts-timer-big"),
    btnRefillHeartsCoins: document.getElementById("btn-refill-hearts-coins"),
    btnHeartsDaily: document.getElementById("btn-hearts-daily"),
    btnHeartsStore: document.getElementById("btn-hearts-store"),
    btnBuyStarter: document.getElementById("btn-buy-starter"),
    btnSkipStarter: document.getElementById("btn-skip-starter")
  };

  var activeShopTab = "bar";
  var pendingPlayCallback = null;
  var pendingRewardCloseCallback = null;

  function clampInt(val, fallback) {
    if (typeof val === "number" && isFinite(val) && val >= 0) return Math.floor(val);
    return fallback;
  }

  function defaultSave() {
    return {
      level: 1,
      coins: 150,
      bestScore: 0,
      boosters: { hammer: 2, rocket: 2, rainbow: 1, shuffle: 1 },
      winStreak: 0,
      starChest: 0,
      quest: { colorIdx: 0, progress: 0, target: 40, tier: 0 },
      spinTokens: 1,
      spinPopProgress: 0,
      spinCount: 0,
      doubleCoinsUntil: 0,
      consecutiveFails: 0,
      lives: {
        hearts: MAX_HEARTS,
        maxHearts: MAX_HEARTS,
        nextHeartAt: 0,
        unlimitedUntil: 0
      },
      piggyCoins: PIGGY_START,
      starterPurchased: false,
      starterPromptShown: false,
      reviewPromptsShown: 0,
      reviewPromptLevel: 0,
      vipThemesOwned: false,
      processedTxIds: [],
      shop: { fountain: 0, jukebox: 0, tap: 0, theme: "classic", ownedThemes: ["classic"] },
      daily: {
        lastClaimDate: null,
        dayIndex: 0,
        freeCrateNextAt: 0,
        crateClaimsToday: 0,
        crateClaimDate: null,
        lastChallengeDate: null,
        lastClutchDate: null
      }
    };
  }

  function loadSave() {
    var base = defaultSave();
    try {
      var raw = localStorage.getItem(SAVE_KEY_V2) || localStorage.getItem(SAVE_KEY_V1);
      if (!raw) return base;
      var p = JSON.parse(raw);
      base.level = Math.max(1, Number(p.level) || 1);
      base.coins = typeof p.coins === "number" && p.coins >= 0 ? Math.floor(p.coins) : base.coins;
      base.bestScore = Math.max(0, Number(p.bestScore) || 0);
      if (p.boosters) {
        base.boosters.hammer = clampInt(p.boosters.hammer, base.boosters.hammer);
        base.boosters.rocket = clampInt(p.boosters.rocket, base.boosters.rocket);
        base.boosters.rainbow = clampInt(p.boosters.rainbow, base.boosters.rainbow);
        base.boosters.shuffle = clampInt(p.boosters.shuffle, base.boosters.shuffle);
      }
      base.winStreak = clampInt(p.winStreak, 0);
      base.starChest = clampInt(p.starChest, 0);
      if (p.quest) {
        base.quest.colorIdx = clampInt(p.quest.colorIdx, 0) % QUEST_COLORS.length;
        base.quest.progress = clampInt(p.quest.progress, 0);
        base.quest.target = Math.max(20, clampInt(p.quest.target, 40));
        base.quest.tier = clampInt(p.quest.tier, 0);
      }
      base.spinTokens = typeof p.spinTokens === "number" ? clampInt(p.spinTokens, 1) : 1;
      base.spinPopProgress = clampInt(p.spinPopProgress, 0);
      base.spinCount = clampInt(p.spinCount, 0);
      base.doubleCoinsUntil = clampInt(p.doubleCoinsUntil, 0);
      base.consecutiveFails = clampInt(p.consecutiveFails, 0);

      if (p.lives) {
        base.lives.maxHearts = MAX_HEARTS;
        base.lives.hearts = Math.min(MAX_HEARTS, clampInt(p.lives.hearts, MAX_HEARTS));
        base.lives.nextHeartAt = clampInt(p.lives.nextHeartAt, 0);
        base.lives.unlimitedUntil = clampInt(p.lives.unlimitedUntil, 0);
      }

      base.piggyCoins = typeof p.piggyCoins === "number"
        ? Math.min(PIGGY_CAP, clampInt(p.piggyCoins, PIGGY_START))
        : PIGGY_START;
      base.starterPurchased = Boolean(p.starterPurchased);
      base.starterPromptShown = Boolean(p.starterPromptShown);
      base.reviewPromptsShown = clampInt(p.reviewPromptsShown, 0);
      base.reviewPromptLevel = clampInt(p.reviewPromptLevel, 0);
      base.vipThemesOwned = Boolean(p.vipThemesOwned);
      if (Array.isArray(p.processedTxIds)) {
        base.processedTxIds = p.processedTxIds.slice(-100).map(String);
      }

      if (p.shop) {
        base.shop.fountain = Math.min(3, clampInt(p.shop.fountain, 0));
        base.shop.jukebox = Math.min(3, clampInt(p.shop.jukebox, 0));
        base.shop.tap = Math.min(3, clampInt(p.shop.tap, 0));
        base.shop.theme = typeof p.shop.theme === "string" ? p.shop.theme : "classic";
        base.shop.ownedThemes = Array.isArray(p.shop.ownedThemes) && p.shop.ownedThemes.length > 0
          ? p.shop.ownedThemes.slice() : ["classic"];
      }
      if (base.vipThemesOwned) {
        if (base.shop.ownedThemes.indexOf("obsidian_gold") === -1) base.shop.ownedThemes.push("obsidian_gold");
        if (base.shop.ownedThemes.indexOf("retro_arcade") === -1) base.shop.ownedThemes.push("retro_arcade");
      }

      if (p.daily) {
        base.daily.lastClaimDate = p.daily.lastClaimDate || null;
        base.daily.dayIndex = clampInt(p.daily.dayIndex, 0) % 7;
        base.daily.freeCrateNextAt = clampInt(p.daily.freeCrateNextAt, 0);
        base.daily.crateClaimsToday = clampInt(p.daily.crateClaimsToday, 0);
        base.daily.crateClaimDate = p.daily.crateClaimDate || null;
        base.daily.lastChallengeDate = p.daily.lastChallengeDate || null;
        base.daily.lastClutchDate = p.daily.lastClutchDate || null;
      }
      return base;
    } catch (e) {
      return base;
    }
  }

  var save = loadSave();

  function persistSave() {
    try {
      localStorage.setItem(SAVE_KEY_V2, JSON.stringify(save));
      return true;
    } catch (e) {
      return false;
    }
  }

  function getTodayStr(offsetDays) {
    var d = new Date();
    if (offsetDays) d.setDate(d.getDate() + offsetDays);
    var y = d.getFullYear();
    var m = String(d.getMonth() + 1).padStart(2, "0");
    var day = String(d.getDate()).padStart(2, "0");
    return y + "-" + m + "-" + day;
  }

  function createDateRng(dateStr) {
    var h = 2166136261;
    for (var i = 0; i < dateStr.length; i++) {
      h ^= dateStr.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    var state = h >>> 0;
    return function () {
      state += 0x6D2B79F5;
      var t = Math.imul(state ^ (state >>> 15), 1 | state);
      t ^= t + Math.imul(t ^ (t >>> 7), 61 | t);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function getWaveType(level) {
    if (level % 3 === 0) return "hard";
    if (level > 1 && level % 3 === 1) return "bonus";
    return "power";
  }

  function applyThemeClass() {
    appEl.classList.remove("theme-neon", "theme-sunset", "theme-obsidian_gold", "theme-retro_arcade");
    if (save.shop.theme && save.shop.theme !== "classic") {
      appEl.classList.add("theme-" + save.shop.theme);
    }
    if (typeof hooks.onThemeChange === "function") {
      hooks.onThemeChange(save.shop.theme || "classic");
    }
  }

  // Hearts / Lives management
  function syncHearts() {
    var l = save.lives;
    var now = Date.now();
    var changed = false;

    if (l.hearts >= l.maxHearts) {
      if (l.nextHeartAt !== 0) {
        l.nextHeartAt = 0;
        changed = true;
      }
    } else {
      if (!l.nextHeartAt || l.nextHeartAt <= 0) {
        l.nextHeartAt = now + HEART_REGEN_MS;
        changed = true;
      } else if (now >= l.nextHeartAt) {
        var gained = 1 + Math.floor((now - l.nextHeartAt) / HEART_REGEN_MS);
        l.hearts = Math.min(l.maxHearts, l.hearts + gained);
        if (l.hearts >= l.maxHearts) {
          l.nextHeartAt = 0;
        } else {
          l.nextHeartAt += gained * HEART_REGEN_MS;
        }
        changed = true;
      }
    }

    if (changed) persistSave();
  }

  function getLivesState() {
    syncHearts();
    var l = save.lives;
    var now = Date.now();
    var isUnlimited = now < (l.unlimitedUntil || 0);
    return {
      hearts: l.hearts,
      maxHearts: l.maxHearts,
      nextHeartAt: l.nextHeartAt,
      unlimitedUntil: l.unlimitedUntil || 0,
      isUnlimited: isUnlimited,
      unlimitedLeftMs: isUnlimited ? (l.unlimitedUntil - now) : 0,
      nextHeartInMs: (!isUnlimited && l.hearts < l.maxHearts && l.nextHeartAt > now)
        ? (l.nextHeartAt - now)
        : 0
    };
  }

  function hasPlayableHeart() {
    var st = getLivesState();
    return st.isUnlimited || st.hearts > 0;
  }

  function consumeHeart() {
    var st = getLivesState();
    if (st.isUnlimited) return true;
    if (save.lives.hearts <= 0) return false;
    save.lives.hearts -= 1;
    if (save.lives.hearts < save.lives.maxHearts && (!save.lives.nextHeartAt || save.lives.nextHeartAt <= 0)) {
      save.lives.nextHeartAt = Date.now() + HEART_REGEN_MS;
    }
    persistSave();
    syncMetaUI();
    return true;
  }

  function refundHeart() {
    syncHearts();
    if (save.lives.hearts < save.lives.maxHearts) {
      save.lives.hearts += 1;
      if (save.lives.hearts >= save.lives.maxHearts) {
        save.lives.nextHeartAt = 0;
      }
      persistSave();
      syncMetaUI();
    }
  }

  function grantUnlimitedHearts(durationMs) {
    var base = Math.max(Date.now(), save.lives.unlimitedUntil || 0);
    save.lives.unlimitedUntil = base + durationMs;
    save.lives.hearts = save.lives.maxHearts;
    save.lives.nextHeartAt = 0;
    persistSave();
    syncMetaUI();
  }

  function refillHeartsWithCoins() {
    syncHearts();
    if (save.lives.hearts >= save.lives.maxHearts) return false;
    if (save.coins < HEART_REFILL_COINS) return false;
    save.coins -= HEART_REFILL_COINS;
    save.lives.hearts = save.lives.maxHearts;
    save.lives.nextHeartAt = 0;
    persistSave();
    syncMetaUI();
    hooks.onRefreshHUD();
    return true;
  }

  function formatCountdown(ms) {
    var sec = Math.max(0, Math.ceil(ms / 1000));
    var h = Math.floor(sec / 3600);
    var m = Math.floor((sec % 3600) / 60);
    var s = sec % 60;
    if (h > 0) {
      return h + "h " + String(m).padStart(2, "0") + "m";
    }
    return String(m).padStart(2, "0") + ":" + String(s).padStart(2, "0");
  }

  function syncDailyCrateCount() {
    var today = getTodayStr();
    if (save.daily.crateClaimDate !== today) {
      save.daily.crateClaimDate = today;
      save.daily.crateClaimsToday = 0;
    }
  }

  function syncDailyStreakReset() {
    if (!save.daily.lastClaimDate) return;
    var today = getTodayStr();
    var yesterday = getTodayStr(-1);
    if (save.daily.lastClaimDate !== today && save.daily.lastClaimDate !== yesterday) {
      save.daily.dayIndex = 0;
    }
  }

  function isDailyStreakReady() {
    return save.daily.lastClaimDate !== getTodayStr();
  }

  function isFreeCrateReady() {
    syncDailyCrateCount();
    return save.daily.crateClaimsToday < CRATE_MAX_PER_DAY && Date.now() >= (save.daily.freeCrateNextAt || 0);
  }

  function isDailyChallengeAvailable() {
    return save.daily.lastChallengeDate !== getTodayStr();
  }

  function canAffordAnyShopUpgrade() {
    for (var i = 0; i < UPGRADE_DEFS.length; i++) {
      var u = UPGRADE_DEFS[i];
      var lv = save.shop[u.key] || 0;
      if (lv < 3 && save.coins >= u.prices[lv]) return true;
    }
    return false;
  }

  function renderHeartsHUD() {
    if (!dom.heartsRow) return;
    var st = getLivesState();
    var heartEls = dom.heartsRow.children;
    for (var i = 0; i < heartEls.length; i++) {
      heartEls[i].classList.toggle("filled", st.isUnlimited || i < st.hearts);
      heartEls[i].classList.toggle("unlimited", st.isUnlimited);
    }
    if (dom.heartsTimer) {
      if (st.isUnlimited) {
        dom.heartsTimer.textContent = "∞ " + formatCountdown(st.unlimitedLeftMs);
        dom.heartsTimer.classList.remove("hidden");
        dom.heartsTimer.classList.add("unlimited");
      } else if (st.hearts < st.maxHearts && st.nextHeartInMs > 0) {
        dom.heartsTimer.textContent = formatCountdown(st.nextHeartInMs);
        dom.heartsTimer.classList.remove("hidden", "unlimited");
      } else {
        dom.heartsTimer.classList.add("hidden");
        dom.heartsTimer.classList.remove("unlimited");
      }
    }
  }

  function syncMetaUI() {
    renderHeartsHUD();

    if (dom.streakNum) {
      dom.streakNum.textContent = String(save.winStreak);
      dom.streakPill.classList.toggle("streak-hot", save.winStreak >= 1);
    }

    var q = save.quest;
    var qCol = QUEST_COLORS[q.colorIdx] || QUEST_COLORS[0];
    var qPct = Math.min(100, Math.round((q.progress / Math.max(1, q.target)) * 100));
    var qReady = q.progress >= q.target;
    dom.questDot.style.background = qCol.hex;
    dom.questFill.style.width = qPct + "%";
    dom.questLabel.textContent = Math.min(q.progress, q.target) + "/" + q.target;
    dom.questPill.classList.toggle("claimable", qReady);
    dom.questBadge.classList.toggle("hidden", !qReady);

    var cReady = save.starChest >= STAR_CHEST_COST;
    dom.chestLabel.textContent = Math.min(STAR_CHEST_COST, save.starChest) + "/" + STAR_CHEST_COST;
    dom.chestPill.classList.toggle("claimable", cReady);
    dom.chestBadge.classList.toggle("hidden", !cReady);

    var piggyReady = (save.piggyCoins || 0) >= PIGGY_BREAK_MIN && window.FizzStore && window.FizzStore.isVisible();
    dom.shopBadge.classList.toggle("hidden", !(canAffordAnyShopUpgrade() || piggyReady));

    var hasSpin = (save.spinTokens || 0) > 0;
    if (dom.btnSpin) {
      dom.btnSpin.classList.toggle("has-tokens", hasSpin);
      dom.spinBadge.classList.toggle("hidden", !hasSpin);
    }

    var dailyAny = isDailyStreakReady() || isFreeCrateReady() || isDailyChallengeAvailable();
    dom.dailyBadge.classList.toggle("hidden", !dailyAny);

    if (dom.modalDaily && !dom.modalDaily.classList.contains("hidden")) {
      syncDailyCrateCount();
      if (save.daily.crateClaimsToday >= CRATE_MAX_PER_DAY) {
        dom.crateStatus.textContent = "Daily cap reached (" + CRATE_MAX_PER_DAY + "/" + CRATE_MAX_PER_DAY + ")";
        dom.btnClaimCrate.disabled = true;
        dom.btnClaimCrate.textContent = "MAX";
      } else if (isFreeCrateReady()) {
        dom.crateStatus.textContent = "READY! (" + (CRATE_MAX_PER_DAY - save.daily.crateClaimsToday) + " left today)";
        dom.btnClaimCrate.disabled = false;
        dom.btnClaimCrate.textContent = "OPEN";
      } else {
        dom.crateStatus.textContent = "Next in " + formatCountdown(save.daily.freeCrateNextAt - Date.now()) +
          " (" + save.daily.crateClaimsToday + "/" + CRATE_MAX_PER_DAY + ")";
        dom.btnClaimCrate.disabled = true;
        dom.btnClaimCrate.textContent = "WAIT";
      }
    }

    if (dom.modalHearts && !dom.modalHearts.classList.contains("hidden")) {
      renderHeartsModal();
    }
  }

  function hideAllMetaModals() {
    dom.modalShop.classList.add("hidden");
    dom.modalDaily.classList.add("hidden");
    if (dom.modalSpin) dom.modalSpin.classList.add("hidden");
    if (dom.modalHearts) dom.modalHearts.classList.add("hidden");
    if (dom.modalStarter) dom.modalStarter.classList.add("hidden");
    if (dom.modalLegal) dom.modalLegal.classList.add("hidden");
    var modalRestart = document.getElementById("modal-restart");
    if (modalRestart) modalRestart.classList.add("hidden");
    dom.modalReward.classList.add("hidden");
  }

  function closeMetaModal() {
    if (isSpinning) return;
    pendingPlayCallback = null;
    pendingRewardCloseCallback = null;
    hideAllMetaModals();
    dom.modalOverlay.classList.add("hidden");
    hooks.onModalClose();
  }

  function showRewardModal(title, htmlLines, opts) {
    opts = opts || {};
    pendingRewardCloseCallback = typeof opts.onClose === "function" ? opts.onClose : null;
    hideAllMetaModals();
    document.getElementById("modal-win").classList.add("hidden");
    document.getElementById("modal-lose").classList.add("hidden");
    dom.rewardTitle.textContent = title;
    dom.rewardBody.innerHTML = htmlLines.join("<br>");
    dom.modalReward.classList.toggle("crit-shake", Boolean(opts.crit));
    dom.modalOverlay.classList.remove("hidden");
    dom.modalReward.classList.remove("hidden");
    hooks.onModalOpen();
    hooks.onConfetti();
    var playChime = function () {
      if (opts.crit && window.FizzAudio.playCombo) {
        window.FizzAudio.playCombo(4);
      } else if (window.FizzAudio.playReward) {
        window.FizzAudio.playReward();
      } else {
        window.FizzAudio.playWin();
      }
    };
    if (window.FizzAudio && typeof window.FizzAudio.whenReady === "function") {
      window.FizzAudio.whenReady(playChime);
    } else {
      playChime();
    }
  }

  function setShopTab(tab) {
    activeShopTab = tab;
    if (dom.shopTabs) {
      var btns = dom.shopTabs.querySelectorAll(".shop-tab-btn");
      for (var i = 0; i < btns.length; i++) {
        btns[i].classList.toggle("active", btns[i].getAttribute("data-tab") === tab);
      }
    }
    if (dom.shopTabBar) dom.shopTabBar.classList.toggle("hidden", tab !== "bar");
    if (dom.shopTabBoosters) dom.shopTabBoosters.classList.toggle("hidden", tab !== "boosters");
    if (dom.shopTabStore) dom.shopTabStore.classList.toggle("hidden", tab !== "store");
  }

  function renderShop() {
    dom.shopCoins.textContent = save.coins.toLocaleString();

    var storeVisible = Boolean(window.FizzStore && window.FizzStore.isVisible());
    if (dom.shopTabStoreBtn) {
      dom.shopTabStoreBtn.classList.toggle("hidden", !storeVisible);
    }
    if (!storeVisible && activeShopTab === "store") {
      activeShopTab = "bar";
    }
    setShopTab(activeShopTab);

    var props = [
      { el: dom.sceneFountain, lv: save.shop.fountain },
      { el: dom.sceneJukebox,  lv: save.shop.jukebox },
      { el: dom.sceneTap,      lv: save.shop.tap }
    ];
    for (var pi = 0; pi < props.length; pi++) {
      props[pi].el.classList.remove("lv-1", "lv-2", "lv-3");
      if (props[pi].lv > 0) props[pi].el.classList.add("lv-" + props[pi].lv);
    }

    // Upgrades
    dom.shopUpgrades.innerHTML = "";
    for (var i = 0; i < UPGRADE_DEFS.length; i++) {
      (function (u) {
        var lv = save.shop[u.key] || 0;
        var row = document.createElement("div");
        row.className = "shop-row";

        var info = document.createElement("div");
        info.innerHTML = "<div class='shop-row-name'>" + u.name + " (Lv." + lv + "/3)</div>" +
          "<div class='shop-row-desc'>" + u.desc + "</div>";

        var btn = document.createElement("button");
        btn.type = "button";
        btn.className = "mini-cta gold";
        if (lv >= 3) {
          btn.textContent = "MAXED";
          btn.disabled = true;
        } else {
          var cost = u.prices[lv];
          btn.textContent = cost + "c";
          btn.disabled = save.coins < cost;
          btn.addEventListener("click", function () {
            buyUpgrade(u.key);
          });
        }
        row.appendChild(info);
        row.appendChild(btn);
        dom.shopUpgrades.appendChild(row);
      })(UPGRADE_DEFS[i]);
    }

    // Themes
    dom.shopThemes.innerHTML = "";
    for (var ti = 0; ti < THEME_DEFS.length; ti++) {
      (function (t) {
        var owned = save.shop.ownedThemes.indexOf(t.id) !== -1;
        if (t.vipOnly && !owned && !storeVisible) return;
        var active = save.shop.theme === t.id;
        var b = document.createElement("button");
        b.type = "button";
        b.className = "theme-btn" + (active ? " active" : "") + (t.vipOnly ? " vip" : "");
        var labelText;
        if (active) {
          labelText = "✓ " + t.name;
        } else if (owned) {
          labelText = t.name;
        } else if (t.vipOnly) {
          labelText = "👑 " + t.name;
        } else {
          labelText = t.name + " (" + t.price + "c)";
          if (save.coins < t.price) b.disabled = true;
        }
        var swatchEl = document.createElement("span");
        swatchEl.className = "theme-swatch";
        swatchEl.style.background = t.swatch;
        var lblEl = document.createElement("span");
        lblEl.className = "theme-label";
        lblEl.textContent = labelText;
        b.appendChild(swatchEl);
        b.appendChild(lblEl);
        b.addEventListener("click", function () {
          if (t.vipOnly && !owned) {
            openShop("store");
            return;
          }
          selectOrBuyTheme(t.id);
        });
        dom.shopThemes.appendChild(b);
      })(THEME_DEFS[ti]);
    }

    // Boosters
    dom.shopBoosters.innerHTML = "";
    for (var bi = 0; bi < BOOSTER_PRICES.length; bi++) {
      (function (bp) {
        var b = document.createElement("button");
        b.type = "button";
        b.className = "mini-cta cyan";
        b.textContent = bp.label + " (" + bp.price + "c)";
        b.disabled = save.coins < bp.price;
        b.addEventListener("click", function () {
          buyBooster(bp.key, bp.price);
        });
        dom.shopBoosters.appendChild(b);
      })(BOOSTER_PRICES[bi]);
    }

    // Store Tab
    if (storeVisible && dom.shopTabStore && window.FizzStore) {
      window.FizzStore.renderStoreTab(dom.shopTabStore);
    }
  }

  function buyUpgrade(key) {
    var def = null;
    for (var i = 0; i < UPGRADE_DEFS.length; i++) {
      if (UPGRADE_DEFS[i].key === key) def = UPGRADE_DEFS[i];
    }
    if (!def) return;
    var lv = save.shop[key] || 0;
    if (lv >= 3) return;
    var cost = def.prices[lv];
    if (save.coins < cost) return;
    save.coins -= cost;
    save.shop[key] = lv + 1;
    persistSave();
    window.FizzAudio.playRainbowZap();
    renderShop();
    syncMetaUI();
    hooks.onRefreshHUD();
  }

  function selectOrBuyTheme(themeId) {
    var def = null;
    for (var i = 0; i < THEME_DEFS.length; i++) {
      if (THEME_DEFS[i].id === themeId) def = THEME_DEFS[i];
    }
    if (!def) return;
    if (save.shop.ownedThemes.indexOf(themeId) === -1) {
      if (def.vipOnly || save.coins < def.price) return;
      save.coins -= def.price;
      save.shop.ownedThemes.push(themeId);
    }
    save.shop.theme = themeId;
    applyThemeClass();
    persistSave();
    window.FizzAudio.playBoosterArm();
    renderShop();
    syncMetaUI();
    hooks.onRefreshHUD();
  }

  function buyBooster(key, price) {
    if (save.coins < price) return;
    save.coins -= price;
    save.boosters[key] = (save.boosters[key] || 0) + 1;
    persistSave();
    window.FizzAudio.playBoosterArm();
    renderShop();
    syncMetaUI();
    hooks.onRefreshHUD();
  }

  function renderDailyHub() {
    syncDailyStreakReset();
    var streakReady = isDailyStreakReady();
    var currDay = save.daily.dayIndex;

    dom.dailyLadder.innerHTML = "";
    for (var i = 0; i < STREAK_REWARDS.length; i++) {
      var r = STREAK_REWARDS[i];
      var tile = document.createElement("div");
      tile.className = "day-tile" + (r.day === 7 ? " day-7" : "");
      if (i < currDay) tile.classList.add("claimed");
      else if (i === currDay && streakReady) tile.classList.add("today");
      tile.innerHTML = "<div>DAY " + r.day + "</div><div>" + (i < currDay ? "✓" : r.label) + "</div>";
      dom.dailyLadder.appendChild(tile);
    }

    if (streakReady) {
      dom.btnClaimStreak.disabled = false;
      dom.btnClaimStreak.textContent = "CLAIM DAY " + (currDay + 1);
    } else {
      dom.btnClaimStreak.disabled = true;
      dom.btnClaimStreak.textContent = "CLAIMED TODAY ✓";
    }

    if (isDailyChallengeAvailable()) {
      dom.dailyChallengeDate.textContent = getTodayStr() + " • Free to Play (+120c +2⚡)";
      dom.btnPlayDaily.disabled = false;
      dom.btnPlayDaily.textContent = "PLAY";
    } else {
      dom.dailyChallengeDate.textContent = getTodayStr() + " • Completed today!";
      dom.btnPlayDaily.disabled = true;
      dom.btnPlayDaily.textContent = "DONE ✓";
    }

    syncMetaUI();
  }

  // Earn-Only Neon Soda Dispenser Wheel (Transparent Odds + 5th-Spin Fizz Surge)
  var SPIN_WEDGES = [
    { label: "+40c",        color: "#4dabf7", weight: 24, type: "coins",   val: 40 },
    { label: "+1 Hammer",   color: "#ff6b6b", weight: 14, type: "booster", val: "hammer" },
    { label: "+80c",        color: "#ffd43b", weight: 18, type: "coins",   val: 80 },
    { label: "+1 Rocket",   color: "#51cf66", weight: 14, type: "booster", val: "rocket" },
    { label: "2X Drops 2m", color: "#ff499e", weight: 9,  type: "buff2x",  val: 120000 },
    { label: "+1 Shuffle",  color: "#3bc9db", weight: 10, type: "booster", val: "shuffle" },
    { label: "+1 Rainbow",  color: "#9775fa", weight: 7,  type: "booster", val: "rainbow" },
    { label: "JACKPOT!",    color: "#ff922b", weight: 4,  type: "jackpot", val: 250 }
  ];

  var wheelAngle = 0;
  var isSpinning = false;

  function drawSpinWheel(angle) {
    var cv = dom.spinWheelCanvas;
    if (!cv) return;
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    var size = 240;
    if (cv.width !== size * dpr) {
      cv.width = size * dpr;
      cv.height = size * dpr;
    }
    var wctx = cv.getContext("2d");
    var cx = size * 0.5;
    var cy = size * 0.5;
    var rad = size * 0.47;
    var sliceA = (Math.PI * 2) / SPIN_WEDGES.length;

    wctx.save();
    wctx.scale(dpr, dpr);
    wctx.clearRect(0, 0, size, size);

    for (var i = 0; i < SPIN_WEDGES.length; i++) {
      var w = SPIN_WEDGES[i];
      var a0 = angle + i * sliceA;
      var a1 = a0 + sliceA;
      wctx.beginPath();
      wctx.moveTo(cx, cy);
      wctx.arc(cx, cy, rad, a0, a1);
      wctx.closePath();
      wctx.fillStyle = w.color;
      wctx.fill();
      wctx.lineWidth = 2.5;
      wctx.strokeStyle = "#ffffff";
      wctx.stroke();

      wctx.save();
      wctx.translate(cx, cy);
      wctx.rotate(a0 + sliceA * 0.5);
      wctx.fillStyle = "#ffffff";
      wctx.font = "900 11px 'Avenir Next', 'Nunito', sans-serif";
      wctx.textAlign = "right";
      wctx.textBaseline = "middle";
      wctx.shadowColor = "rgba(0,0,0,0.45)";
      wctx.shadowBlur = 3;
      wctx.fillText(w.label, rad - 12, 0);
      wctx.restore();
    }

    wctx.beginPath();
    wctx.arc(cx, cy, 20, 0, Math.PI * 2);
    wctx.fillStyle = "#ffffff";
    wctx.fill();
    wctx.lineWidth = 3;
    wctx.strokeStyle = "#ffd43b";
    wctx.stroke();
    wctx.fillStyle = "#243375";
    wctx.font = "900 10px 'Avenir Next', sans-serif";
    wctx.textAlign = "center";
    wctx.textBaseline = "middle";
    wctx.fillText("SODA", cx, cy);
    wctx.restore();
  }

  function updateSpinModalUI() {
    var tokens = save.spinTokens || 0;
    var nextSurge = 5 - ((save.spinCount || 0) % 5);
    dom.spinTokensLabel.innerHTML = "Tokens: <strong>" + tokens + "</strong> (Earn-only: every 3 levels or 120 pops)";
    if (dom.spinSurgeLabel) {
      dom.spinSurgeLabel.textContent = nextSurge === 1
        ? "⚡ NEXT SPIN IS FIZZ SURGE (Rainbow or Jackpot!) ⚡"
        : ("Fizz Surge guarantee in " + nextSurge + " spins");
      dom.spinSurgeLabel.classList.toggle("surge-ready", nextSurge === 1);
    }
    dom.btnDoSpin.disabled = isSpinning || tokens <= 0;
    dom.btnDoSpin.textContent = tokens > 0 ? ("POUR SPIN! (" + tokens + " Token" + (tokens === 1 ? "" : "s") + ")") : "NEED 1 EARNED TOKEN";
    dom.btnCloseSpin.disabled = isSpinning;
  }

  function renderSpinOddsBox() {
    if (!dom.spinOddsBox) return;
    dom.spinOddsBox.innerHTML = SPIN_WEDGES.map(function (w) {
      return "<span class='odds-chip'>" + w.label + ": <strong>" + w.weight + "%</strong></span>";
    }).join("") + "<div class='odds-note'>Every 5th spin guarantees Rainbow (65%) or Jackpot (35%). Tokens are earn-only.</div>";
  }

  function openSpinModal() {
    window.FizzAudio.unlock();
    hideAllMetaModals();
    document.getElementById("modal-win").classList.add("hidden");
    document.getElementById("modal-lose").classList.add("hidden");
    dom.spinResultLine.textContent = "Tap POUR SPIN for a bonus soda reward!";
    if (dom.spinOddsBox) dom.spinOddsBox.classList.add("hidden");
    renderSpinOddsBox();
    updateSpinModalUI();
    drawSpinWheel(wheelAngle);
    dom.modalOverlay.classList.remove("hidden");
    dom.modalSpin.classList.remove("hidden");
    hooks.onModalOpen();
  }

  function pickWeightedWedge(nextSpinNum, rngFn) {
    var rng = rngFn || Math.random;
    if (nextSpinNum % 5 === 0) {
      // Deterministic 5th-Spin Fizz Surge: Rainbow (idx 6) 65% or Jackpot (idx 7) 35%
      return rng() < 0.65 ? 6 : 7;
    }
    var total = 0;
    for (var i = 0; i < SPIN_WEDGES.length; i++) total += SPIN_WEDGES[i].weight;
    var r = rng() * total;
    for (var j = 0; j < SPIN_WEDGES.length; j++) {
      r -= SPIN_WEDGES[j].weight;
      if (r <= 0) return j;
    }
    return 0;
  }

  function runSpin() {
    if (isSpinning || (save.spinTokens || 0) <= 0) return;
    window.FizzAudio.unlock();
    isSpinning = true;
    save.spinTokens -= 1;
    save.spinCount = (save.spinCount || 0) + 1;
    var winIdx = pickWeightedWedge(save.spinCount);
    persistSave();
    syncMetaUI();
    updateSpinModalUI();
    dom.spinResultLine.textContent = (save.spinCount % 5 === 0) ? "⚡ FIZZ SURGE POURING..." : "Pouring...";

    var sliceA = (Math.PI * 2) / SPIN_WEDGES.length;
    var jitter = (Math.random() - 0.5) * sliceA * 0.48;
    var desired = -Math.PI * 0.5 - (winIdx + 0.5) * sliceA + jitter;
    var twoPi = Math.PI * 2;
    var currNorm = ((wheelAngle % twoPi) + twoPi) % twoPi;
    var desNorm = ((desired % twoPi) + twoPi) % twoPi;
    var deltaMod = (desNorm - currNorm + twoPi) % twoPi;

    var startAngle = wheelAngle;
    var targetAngle = wheelAngle + 5 * twoPi + deltaMod;
    var startTime = performance.now();
    var duration = 2600;
    var lastPeg = Math.floor((startAngle + Math.PI * 0.5) / sliceA);

    function frame(now) {
      var u = Math.min(1, (now - startTime) / duration);
      var ease = 1 - Math.pow(1 - u, 4);
      wheelAngle = startAngle + (targetAngle - startAngle) * ease;
      drawSpinWheel(wheelAngle);

      var peg = Math.floor((wheelAngle + Math.PI * 0.5) / sliceA);
      if (peg !== lastPeg) {
        lastPeg = peg;
        if (window.FizzAudio.playWheelTick) window.FizzAudio.playWheelTick(1.12 - u * 0.3);
      }

      if (u < 1) {
        requestAnimationFrame(frame);
        return;
      }

      isSpinning = false;
      var won = SPIN_WEDGES[winIdx];
      var msg = "";
      if (won.type === "coins") {
        save.coins += won.val;
        msg = "Won +" + won.val + " Coins!";
      } else if (won.type === "booster") {
        save.boosters[won.val] = (save.boosters[won.val] || 0) + 1;
        msg = "Won +1 " + BOOSTER_NAMES[won.val] + "!";
      } else if (won.type === "buff2x") {
        save.doubleCoinsUntil = Date.now() + won.val;
        msg = "2X DROP COINS FOR 2 MINUTES!";
      } else if (won.type === "jackpot") {
        save.coins += won.val;
        save.boosters.rocket = (save.boosters.rocket || 0) + 1;
        save.boosters.rainbow = (save.boosters.rainbow || 0) + 1;
        msg = "⚡ SODA JACKPOT! +250c + Rocket + Rainbow!";
      }

      persistSave();
      syncMetaUI();
      updateSpinModalUI();
      hooks.onRefreshHUD();
      dom.spinResultLine.textContent = msg;
      hooks.onConfetti();
      if (won.type === "jackpot" && window.FizzAudio.playCombo) {
        window.FizzAudio.playCombo(5);
      } else if (window.FizzAudio.playReward) {
        window.FizzAudio.playReward();
      }
    }

    requestAnimationFrame(frame);
  }

  function renderHeartsModal() {
    if (!dom.modalHearts) return;
    var st = getLivesState();
    var storeVisible = Boolean(window.FizzStore && window.FizzStore.isVisible());

    if (st.isUnlimited) {
      dom.heartsStatusText.textContent = "Unlimited Hearts active!";
      dom.heartsTimerBig.textContent = "∞ " + formatCountdown(st.unlimitedLeftMs);
    } else if (st.hearts >= st.maxHearts) {
      dom.heartsStatusText.textContent = "Your Hearts are full (" + st.hearts + "/" + st.maxHearts + ")!";
      dom.heartsTimerBig.textContent = "READY TO POP";
    } else {
      dom.heartsStatusText.textContent = "Hearts: " + st.hearts + "/" + st.maxHearts + " • Refills every 20 min";
      dom.heartsTimerBig.textContent = "Next heart in " + formatCountdown(st.nextHeartInMs);
    }

    if (dom.btnRefillHeartsCoins) {
      dom.btnRefillHeartsCoins.disabled = st.hearts >= st.maxHearts || save.coins < HEART_REFILL_COINS;
      dom.btnRefillHeartsCoins.textContent = "REFILL ALL HEARTS (" + HEART_REFILL_COINS + "c)";
    }

    if (dom.btnHeartsStore) {
      dom.btnHeartsStore.classList.toggle("hidden", !storeVisible);
      if (storeVisible && window.FizzStore) {
        var offerId = !save.starterPurchased ? "starter_pack" : "booster_party";
        var prod = window.FizzStore.getProduct(offerId);
        dom.btnHeartsStore.textContent = !save.starterPurchased
          ? ("GET STARTER PACK + 30m ∞ (" + prod.displayPrice + ")")
          : ("NEON PARTY CASE + 30m ∞ (" + prod.displayPrice + ")");
      }
    }
  }

  function openHeartsModal(onPlayCb) {
    window.FizzAudio.unlock();
    pendingPlayCallback = typeof onPlayCb === "function" ? onPlayCb : null;
    hideAllMetaModals();
    document.getElementById("modal-win").classList.add("hidden");
    document.getElementById("modal-lose").classList.add("hidden");
    renderHeartsModal();
    dom.modalOverlay.classList.remove("hidden");
    dom.modalHearts.classList.remove("hidden");
    hooks.onModalOpen();
  }

  function openStarterModal(onAfterClose) {
    if (!dom.modalStarter || save.starterPurchased) return false;
    window.FizzAudio.unlock();
    save.starterPromptShown = true;
    persistSave();
    pendingPlayCallback = typeof onAfterClose === "function" ? onAfterClose : null;
    hideAllMetaModals();
    document.getElementById("modal-win").classList.add("hidden");
    document.getElementById("modal-lose").classList.add("hidden");
    if (dom.btnBuyStarter && window.FizzStore) {
      var prod = window.FizzStore.getProduct("starter_pack");
      dom.btnBuyStarter.textContent = "CLAIM STARTER PACK (" + prod.displayPrice + ")";
    }
    dom.modalOverlay.classList.remove("hidden");
    dom.modalStarter.classList.remove("hidden");
    hooks.onModalOpen();
    return true;
  }

  function openLegalModal() {
    if (!dom.modalLegal) return;
    hideAllMetaModals();
    document.getElementById("modal-win").classList.add("hidden");
    document.getElementById("modal-lose").classList.add("hidden");
    dom.modalOverlay.classList.remove("hidden");
    dom.modalLegal.classList.remove("hidden");
    hooks.onModalOpen();
  }

  function openShop(tab) {
    window.FizzAudio.unlock();
    if (tab) activeShopTab = tab;
    hideAllMetaModals();
    document.getElementById("modal-win").classList.add("hidden");
    document.getElementById("modal-lose").classList.add("hidden");
    renderShop();
    dom.modalOverlay.classList.remove("hidden");
    dom.modalShop.classList.remove("hidden");
    hooks.onModalOpen();
  }

  function openDaily() {
    window.FizzAudio.unlock();
    hideAllMetaModals();
    document.getElementById("modal-win").classList.add("hidden");
    document.getElementById("modal-lose").classList.add("hidden");
    renderDailyHub();
    dom.modalOverlay.classList.remove("hidden");
    dom.modalDaily.classList.remove("hidden");
    hooks.onModalOpen();
  }

  function claimDailyStreak() {
    syncDailyStreakReset();
    if (!isDailyStreakReady()) return;
    var rew = STREAK_REWARDS[save.daily.dayIndex] || STREAK_REWARDS[0];
    save.coins += rew.coins;
    var lines = ["+" + rew.coins + " Coins"];
    if (rew.booster === "mega7") {
      save.boosters.rocket = (save.boosters.rocket || 0) + 1;
      save.boosters.rainbow = (save.boosters.rainbow || 0) + 1;
      lines.push("+1 Rocket", "+1 Rainbow Orb");
    } else if (rew.booster) {
      save.boosters[rew.booster] = (save.boosters[rew.booster] || 0) + 1;
      lines.push("+1 " + BOOSTER_NAMES[rew.booster]);
    }
    if (rew.unlimitedMin > 0) {
      grantUnlimitedHearts(rew.unlimitedMin * 60 * 1000);
      lines.push("+" + rew.unlimitedMin + "m Unlimited Hearts");
    }
    save.daily.lastClaimDate = getTodayStr();
    save.daily.dayIndex = (save.daily.dayIndex + 1) % 7;
    persistSave();
    syncMetaUI();
    hooks.onRefreshHUD();
    showRewardModal("DAY " + rew.day + " BONUS!", lines);
  }

  function claimFreeCrate() {
    if (!isFreeCrateReady()) return;
    syncDailyCrateCount();
    var types = ["hammer", "rocket", "rainbow", "shuffle"];
    var pick = types[Math.floor(Math.random() * types.length)];
    var isCrit = Math.random() < 0.15;
    var coins = isCrit ? 100 : 50;
    save.coins += coins;
    save.boosters[pick] = (save.boosters[pick] || 0) + 1;
    var lines = ["+" + coins + " Coins", "+1 " + BOOSTER_NAMES[pick]];
    if (isCrit) {
      var bonusPick = types[(types.indexOf(pick) + 1) % types.length];
      save.boosters[bonusPick] = (save.boosters[bonusPick] || 0) + 1;
      lines.push("+1 " + BOOSTER_NAMES[bonusPick] + " (Crit!)");
    }
    save.daily.crateClaimsToday += 1;
    save.daily.freeCrateNextAt = Date.now() + CRATE_COOLDOWN_MS;
    persistSave();
    syncMetaUI();
    hooks.onRefreshHUD();
    showRewardModal(isCrit ? "⚡ SUPER CRIT 2X! ⚡" : "FREE FIZZ CRATE!", lines, { crit: isCrit });
  }

  function claimQuest() {
    var q = save.quest;
    if (q.progress < q.target) return;
    var overflow = Math.max(0, q.progress - q.target);
    var coins = 80;
    var types = ["hammer", "rocket", "rainbow", "shuffle"];
    var pick = types[q.tier % types.length];
    save.coins += coins;
    save.boosters[pick] = (save.boosters[pick] || 0) + 1;

    q.tier += 1;
    q.colorIdx = (q.colorIdx + 1) % QUEST_COLORS.length;
    q.target = 40 + Math.min(60, q.tier * 10);
    q.progress = Math.min(q.target - 1, Math.max(3, overflow));

    persistSave();
    syncMetaUI();
    hooks.onRefreshHUD();
    showRewardModal("QUEST COMPLETE!", ["+" + coins + " Coins", "+1 " + BOOSTER_NAMES[pick]]);
  }

  function claimStarChest() {
    if (save.starChest < STAR_CHEST_COST) return;
    var isCrit = Math.random() < 0.20;
    var coins = isCrit ? 240 : 120;
    save.starChest -= STAR_CHEST_COST;
    save.coins += coins;
    save.boosters.hammer = (save.boosters.hammer || 0) + 1;
    save.boosters.rocket = (save.boosters.rocket || 0) + 1;
    var lines = ["+" + coins + " Coins", "+1 Hammer", "+1 Rocket"];
    if (save.lives.hearts < save.lives.maxHearts) {
      save.lives.hearts += 1;
      if (save.lives.hearts >= save.lives.maxHearts) save.lives.nextHeartAt = 0;
      lines.push("+1 Heart");
    } else {
      save.coins += 25;
      lines.push("+25 Coins (Full Hearts Bonus)");
    }
    if (isCrit) {
      save.boosters.rainbow = (save.boosters.rainbow || 0) + 1;
      lines.push("+1 Rainbow Orb (Crit!)");
    }
    persistSave();
    syncMetaUI();
    hooks.onRefreshHUD();
    showRewardModal(isCrit ? "⚡ SUPER CRIT 2X! ⚡" : "STAR CHEST!", lines, { crit: isCrit });
  }

  // Wire UI buttons
  dom.btnShop.addEventListener("click", function () { openShop(); });
  if (dom.btnSpin) dom.btnSpin.addEventListener("click", openSpinModal);
  dom.btnDaily.addEventListener("click", openDaily);
  if (dom.heartsRow) dom.heartsRow.addEventListener("click", function () { openHeartsModal(); });
  if (dom.heartsTimer) dom.heartsTimer.addEventListener("click", function () { openHeartsModal(); });

  dom.btnCloseShop.addEventListener("click", closeMetaModal);
  dom.btnCloseDaily.addEventListener("click", closeMetaModal);
  if (dom.btnCloseSpin) dom.btnCloseSpin.addEventListener("click", closeMetaModal);
  if (dom.btnCloseHearts) dom.btnCloseHearts.addEventListener("click", closeMetaModal);
  if (dom.btnCloseLegal) dom.btnCloseLegal.addEventListener("click", closeMetaModal);
  if (dom.btnLegalOk) dom.btnLegalOk.addEventListener("click", closeMetaModal);
  if (dom.btnCloseStarter) dom.btnCloseStarter.addEventListener("click", function () {
    var cb = pendingPlayCallback;
    closeMetaModal();
    if (cb) cb();
  });
  if (dom.btnSkipStarter) dom.btnSkipStarter.addEventListener("click", function () {
    var cb = pendingPlayCallback;
    closeMetaModal();
    if (cb) cb();
  });
  if (dom.btnBuyStarter) dom.btnBuyStarter.addEventListener("click", function () {
    if (!window.FizzStore) return;
    var cb = pendingPlayCallback;
    window.FizzStore.purchase("starter_pack", function () {
      if (cb) cb();
    });
  });

  if (dom.shopTabs) {
    dom.shopTabs.addEventListener("click", function (ev) {
      var btn = ev.target.closest(".shop-tab-btn");
      if (!btn) return;
      setShopTab(btn.getAttribute("data-tab"));
    });
  }

  if (dom.btnDoSpin) dom.btnDoSpin.addEventListener("click", runSpin);
  if (dom.btnSpinOdds) {
    dom.btnSpinOdds.addEventListener("click", function () {
      if (dom.spinOddsBox) dom.spinOddsBox.classList.toggle("hidden");
    });
  }
  dom.btnRewardOk.addEventListener("click", function () {
    var onClose = pendingRewardCloseCallback;
    pendingRewardCloseCallback = null;
    closeMetaModal();
    if (onClose) onClose();
  });
  dom.questPill.addEventListener("click", function () {
    window.FizzAudio.unlock();
    if (save.quest.progress >= save.quest.target) claimQuest();
  });
  dom.chestPill.addEventListener("click", function () {
    window.FizzAudio.unlock();
    if (save.starChest >= STAR_CHEST_COST) claimStarChest();
  });
  dom.btnClaimStreak.addEventListener("click", claimDailyStreak);
  dom.btnClaimCrate.addEventListener("click", claimFreeCrate);
  dom.btnPlayDaily.addEventListener("click", function () {
    if (!isDailyChallengeAvailable()) return;
    closeMetaModal();
    hooks.onStartDaily(getTodayStr());
  });

  if (dom.btnRefillHeartsCoins) {
    dom.btnRefillHeartsCoins.addEventListener("click", function () {
      if (refillHeartsWithCoins()) {
        var cb = pendingPlayCallback;
        closeMetaModal();
        if (cb) cb();
      }
    });
  }
  if (dom.btnHeartsDaily) {
    dom.btnHeartsDaily.addEventListener("click", openDaily);
  }
  if (dom.btnHeartsStore) {
    dom.btnHeartsStore.addEventListener("click", function () {
      if (!window.FizzStore) return;
      var offerId = !save.starterPurchased ? "starter_pack" : "booster_party";
      var cb = pendingPlayCallback;
      window.FizzStore.purchase(offerId, function () {
        if (cb) cb();
      });
    });
  }

  setInterval(syncMetaUI, 1000);

  window.FizzMeta = {
    STAR_CHEST_COST: STAR_CHEST_COST,
    PIGGY_BREAK_MIN: PIGGY_BREAK_MIN,
    PIGGY_CAP: PIGGY_CAP,
    HEART_REFILL_COINS: HEART_REFILL_COINS,
    init: function (newHooks) {
      hooks = Object.assign(hooks, newHooks || {});
      syncHearts();
      applyThemeClass();
      syncMetaUI();
    },
    getSave: function () { return save; },
    persist: persistSave,
    syncUI: syncMetaUI,
    refreshHUD: function () { hooks.onRefreshHUD(); },
    renderShop: renderShop,
    applyThemeClass: applyThemeClass,
    getTodayStr: getTodayStr,
    createDateRng: createDateRng,
    getWaveType: getWaveType,
    getDropCoinMultiplier: function () {
      var base = 1 + (save.shop.fountain || 0) * 0.1;
      return Date.now() < (save.doubleCoinsUntil || 0) ? base * 2 : base;
    },
    getClearCoinMultiplier: function () {
      return Date.now() < (save.doubleCoinsUntil || 0) ? 2 : 1;
    },
    getCoinMultiplier: function () {
      return Date.now() < (save.doubleCoinsUntil || 0) ? 2 : 1;
    },
    getFeverMultiplier: function () { return 1 + (save.shop.jukebox || 0) * 0.15; },
    getExtraStartingCaps: function () { return (save.shop.tap || 0) >= 2 ? 1 : 0; },
    getStartingTapFever: function () {
      var t = save.shop.tap || 0;
      if (t >= 3) return 30;
      if (t >= 1) return 15;
      return 0;
    },
    getLivesState: getLivesState,
    hasPlayableHeart: hasPlayableHeart,
    consumeHeart: consumeHeart,
    refundHeart: refundHeart,
    grantUnlimitedHearts: grantUnlimitedHearts,
    refillHeartsWithCoins: refillHeartsWithCoins,
    openHeartsModal: openHeartsModal,
    openStarterModal: openStarterModal,
    openLegalModal: openLegalModal,
    openShop: openShop,
    showRewardModal: showRewardModal,
    pickWeightedWedge: pickWeightedWedge,
    recordPoppedColors: function (colorCounts) {
      var q = save.quest;
      var gained = colorCounts[q.colorIdx] || 0;
      var totalPopped = 0;
      for (var i = 0; i < colorCounts.length; i++) totalPopped += colorCounts[i] || 0;

      var changed = false;
      if (totalPopped > 0) {
        save.spinPopProgress = (save.spinPopProgress || 0) + totalPopped;
        while (save.spinPopProgress >= 120) {
          save.spinPopProgress -= 120;
          save.spinTokens = (save.spinTokens || 0) + 1;
        }
        changed = true;
      }
      if (gained > 0) {
        q.progress += gained;
        changed = true;
      }
      if (changed) {
        persistSave();
        syncMetaUI();
      }
    },
    recordLevelWin: function (stars, isDaily, wonLevel) {
      var lvl = typeof wonLevel === "number" ? wonLevel : save.level;
      save.winStreak += 1;
      save.starChest += stars;
      save.consecutiveFails = 0;
      if (!isDaily) {
        var piggyAdd = stars >= 3 ? 120 : (stars === 2 ? 90 : 60);
        save.piggyCoins = Math.min(PIGGY_CAP, (save.piggyCoins || 0) + piggyAdd);
        if (lvl % 3 === 0) {
          save.spinTokens = (save.spinTokens || 0) + 1;
        }
      }
      if (isDaily) {
        save.daily.lastChallengeDate = getTodayStr();
        save.boosters.rocket = (save.boosters.rocket || 0) + 1;
        save.boosters.rainbow = (save.boosters.rainbow || 0) + 1;
      }
      persistSave();
      syncMetaUI();
    },
    recordLevelFail: function () {
      save.consecutiveFails = (save.consecutiveFails || 0) + 1;
      persistSave();
    },
    getConsecutiveFails: function () {
      return save.consecutiveFails || 0;
    },
    isClutchRescueAvailable: function () {
      return save.daily.lastClutchDate !== getTodayStr();
    },
    markClutchRescueUsed: function () {
      save.daily.lastClutchDate = getTodayStr();
      persistSave();
    },
    renderWinMetaProgress: function () {
      if (!dom.winChestFill) return;
      var chestVal = Math.min(STAR_CHEST_COST, save.starChest);
      dom.winChestText.textContent = chestVal + "/" + STAR_CHEST_COST;
      dom.winChestFill.style.width = Math.round((chestVal / STAR_CHEST_COST) * 100) + "%";

      var q = save.quest;
      var qVal = Math.min(q.target, q.progress);
      dom.winQuestText.textContent = qVal + "/" + q.target;
      dom.winQuestFill.style.width = Math.round((qVal / Math.max(1, q.target)) * 100) + "%";
    },
    resetStreak: function () {
      save.winStreak = 0;
      persistSave();
      syncMetaUI();
    },
    closeAllModals: hideAllMetaModals
  };
})();
