(function () {
  "use strict";

  var PRODUCTS = [
    {
      id: "com.maxater.fizzpopmania.starter_pack",
      key: "starter_pack",
      name: "Fizz Starter Pack",
      type: "consumable",
      displayPrice: "$1.99",
      badge: "BEST VALUE · 1-TIME",
      desc: "1,200 Coins + 1 of each Booster + 30m Unlimited Hearts",
      coins: 1200,
      boosters: { hammer: 1, rocket: 1, rainbow: 1, shuffle: 1 },
      unlimitedMin: 30
    },
    {
      id: "com.maxater.fizzpopmania.rescue_pack",
      key: "rescue_pack",
      name: "Clutch Rescue Pack",
      type: "consumable",
      displayPrice: "$1.99",
      badge: "EMERGENCY RESCUE",
      desc: "1,000 Coins + 1 Rocket + 1 Rainbow Orb",
      coins: 1000,
      boosters: { rocket: 1, rainbow: 1 }
    },
    {
      id: "com.maxater.fizzpopmania.piggy_bank",
      key: "piggy_bank",
      name: "Fizz Piggy Bank",
      type: "consumable",
      displayPrice: "$2.99",
      badge: "UP TO 3,600c",
      desc: "Smash your saved bonus coins once you reach 1,800c+",
      isPiggy: true
    },
    {
      id: "com.maxater.fizzpopmania.vip_themes",
      key: "vip_themes",
      name: "Obsidian Gold & Retro Arcade",
      type: "non_consumable",
      displayPrice: "$2.99",
      badge: "PERMANENT THEMES",
      desc: "Unlock 2 exclusive animated board themes forever",
      themes: ["obsidian_gold", "retro_arcade"]
    },
    {
      id: "com.maxater.fizzpopmania.booster_mini",
      key: "booster_mini",
      name: "Fizz Six-Pack",
      type: "consumable",
      displayPrice: "$2.99",
      badge: "BOOSTER BUNDLE",
      desc: "600 Coins + 2 Hammer + 2 Rocket + 1 Rainbow + 1 Shuffle",
      coins: 600,
      boosters: { hammer: 2, rocket: 2, rainbow: 1, shuffle: 1 }
    },
    {
      id: "com.maxater.fizzpopmania.booster_party",
      key: "booster_party",
      name: "Neon Party Case",
      type: "consumable",
      displayPrice: "$6.99",
      badge: "PARTY BUNDLE",
      desc: "1,800 Coins + 4 Hammer + 4 Rocket + 3 Rainbow + 3 Shuffle + 30m ∞ Hearts",
      coins: 1800,
      boosters: { hammer: 4, rocket: 4, rainbow: 3, shuffle: 3 },
      unlimitedMin: 30
    },
    {
      id: "com.maxater.fizzpopmania.coins_500",
      key: "coins_500",
      name: "Fistful of Fizz",
      type: "consumable",
      displayPrice: "$0.99",
      desc: "500 Coins",
      coins: 500
    },
    {
      id: "com.maxater.fizzpopmania.coins_1200",
      key: "coins_1200",
      name: "Six-Pack Stack",
      type: "consumable",
      displayPrice: "$1.99",
      badge: "+20% BONUS",
      desc: "1,200 Coins",
      coins: 1200
    },
    {
      id: "com.maxater.fizzpopmania.coins_3200",
      key: "coins_3200",
      name: "Soda Case",
      type: "consumable",
      displayPrice: "$4.99",
      badge: "+27% BONUS",
      desc: "3,200 Coins",
      coins: 3200
    },
    {
      id: "com.maxater.fizzpopmania.coins_7000",
      key: "coins_7000",
      name: "Vending Vault",
      type: "consumable",
      displayPrice: "$9.99",
      badge: "+39% BONUS",
      desc: "7,000 Coins",
      coins: 7000
    },
    {
      id: "com.maxater.fizzpopmania.coins_16000",
      key: "coins_16000",
      name: "Neon Keg",
      type: "consumable",
      displayPrice: "$19.99",
      badge: "+58% BONUS",
      desc: "16,000 Coins",
      coins: 16000
    },
    {
      id: "com.maxater.fizzpopmania.coins_45000",
      key: "coins_45000",
      name: "Factory Reserve",
      type: "consumable",
      displayPrice: "$49.99",
      badge: "+78% BONUS",
      desc: "45,000 Coins",
      coins: 45000
    }
  ];

  var BY_KEY = {};
  var BY_ID = {};
  for (var i = 0; i < PRODUCTS.length; i++) {
    BY_KEY[PRODUCTS[i].key] = PRODUCTS[i];
    BY_ID[PRODUCTS[i].id] = PRODUCTS[i];
  }

  var purchaseBusy = false;
  var processedSessionTxIds = {};
  var shownTxIds = {};
  var activePurchase = null;

  function isNativeIOS() {
    return Boolean(window.webkit && window.webkit.messageHandlers && window.webkit.messageHandlers.storekit);
  }

  function isPreviewMode() {
    try {
      return window.location && window.location.search.indexOf("storePreview=1") !== -1;
    } catch (e) {
      return false;
    }
  }

  function isVisible() {
    return isNativeIOS() || isPreviewMode();
  }

  function getProduct(keyOrId) {
    return BY_KEY[keyOrId] || BY_ID[keyOrId] || PRODUCTS[0];
  }

  function callNative(payload) {
    if (!isNativeIOS()) {
      return Promise.reject(new Error("StoreKit unavailable on web"));
    }
    return window.webkit.messageHandlers.storekit.postMessage(payload);
  }

  function applyEntitlements(entitlementIds, starterFromKeychain) {
    if (!window.FizzMeta) return;
    var save = window.FizzMeta.getSave();
    var changed = false;

    if (starterFromKeychain && !save.starterPurchased) {
      save.starterPurchased = true;
      changed = true;
    }

    var hasVip = Array.isArray(entitlementIds) && entitlementIds.indexOf("com.maxater.fizzpopmania.vip_themes") !== -1;
    if (hasVip && !save.vipThemesOwned) {
      save.vipThemesOwned = true;
      if (save.shop.ownedThemes.indexOf("obsidian_gold") === -1) save.shop.ownedThemes.push("obsidian_gold");
      if (save.shop.ownedThemes.indexOf("retro_arcade") === -1) save.shop.ownedThemes.push("retro_arcade");
      changed = true;
    }

    if (changed) {
      window.FizzMeta.persist();
      window.FizzMeta.syncUI();
    }
  }

  function applyVerifiedTransaction(tx, opts) {
    opts = opts || {};
    if (!window.FizzMeta || !tx || !tx.productId) return { persisted: false };
    var prod = BY_ID[tx.productId];
    if (!prod) return { persisted: false };

    var save = window.FizzMeta.getSave();
    var txId = String(tx.transactionId || "");

    if (txId && processedSessionTxIds[txId]) {
      return { persisted: true, duplicate: true };
    }
    if (prod.type === "consumable" && txId && save.processedTxIds.indexOf(txId) !== -1) {
      processedSessionTxIds[txId] = true;
      return { persisted: true, duplicate: true };
    }

    var lines = [];
    if (prod.isPiggy) {
      var payout = Math.max(window.FizzMeta.PIGGY_BREAK_MIN, save.piggyCoins || window.FizzMeta.PIGGY_BREAK_MIN);
      save.coins += payout;
      save.piggyCoins = 0;
      lines.push("+" + payout.toLocaleString() + " Coins from Piggy Bank!");
    } else if (prod.coins) {
      save.coins += prod.coins;
      lines.push("+" + prod.coins.toLocaleString() + " Coins");
    }

    if (prod.boosters) {
      var keys = Object.keys(prod.boosters);
      for (var k = 0; k < keys.length; k++) {
        var bKey = keys[k];
        var amt = prod.boosters[bKey];
        save.boosters[bKey] = (save.boosters[bKey] || 0) + amt;
        lines.push("+" + amt + " " + bKey.charAt(0).toUpperCase() + bKey.slice(1));
      }
    }

    if (prod.unlimitedMin) {
      window.FizzMeta.grantUnlimitedHearts(prod.unlimitedMin * 60 * 1000);
      lines.push("+" + prod.unlimitedMin + "m Unlimited Hearts");
    }

    if (prod.themes) {
      save.vipThemesOwned = true;
      for (var t = 0; t < prod.themes.length; t++) {
        if (save.shop.ownedThemes.indexOf(prod.themes[t]) === -1) {
          save.shop.ownedThemes.push(prod.themes[t]);
        }
      }
      save.shop.theme = prod.themes[0];
      window.FizzMeta.applyThemeClass();
      lines.push("Unlocked Obsidian Gold & Retro Arcade!");
    }

    if (prod.key === "starter_pack") {
      save.starterPurchased = true;
    }

    if (prod.type === "consumable" && txId) {
      save.processedTxIds.push(txId);
      if (save.processedTxIds.length > 100) {
        save.processedTxIds = save.processedTxIds.slice(-100);
      }
    }

    var savedOk = window.FizzMeta.persist();
    if (!savedOk) return { persisted: false };

    if (txId) {
      processedSessionTxIds[txId] = true;
    }

    window.FizzMeta.syncUI();
    window.FizzMeta.renderShop();
    if (window.FizzMeta.refreshHUD) {
      window.FizzMeta.refreshHUD();
    }

    var onCloseCb = typeof opts.onGranted === "function" ? opts.onGranted : null;
    if (!onCloseCb && activePurchase && !activePurchase.handled && activePurchase.productId === prod.id && typeof activePurchase.onGranted === "function") {
      activePurchase.handled = true;
      onCloseCb = activePurchase.onGranted;
    } else if (onCloseCb && activePurchase && activePurchase.productId === prod.id) {
      activePurchase.handled = true;
    }

    var outcome = { persisted: true, duplicate: false, lines: lines, popupShown: false };
    if (!opts.silent && (!txId || !shownTxIds[txId])) {
      if (txId) shownTxIds[txId] = true;
      outcome.popupShown = true;
      window.FizzMeta.showRewardModal("PURCHASE COMPLETE!", lines, {
        crit: true,
        isPurchase: true,
        onClose: onCloseCb ? function () { onCloseCb(prod, outcome); } : null
      });
    }
    return outcome;
  }

  function finishNativeTransaction(txId) {
    if (!isNativeIOS() || !txId) return;
    callNative({ action: "finishTransaction", transactionId: String(txId) }).catch(function () {});
  }

  function purchase(keyOrId, onGranted) {
    var prod = getProduct(keyOrId);
    if (!prod || purchaseBusy) return;

    if (!isNativeIOS()) {
      if (isPreviewMode()) {
        window.FizzMeta.showRewardModal(
          "iOS STORE PREVIEW",
          [
            "<strong>" + prod.name + "</strong> (" + prod.displayPrice + ")",
            prod.desc,
            "<em>Real purchases execute via StoreKit 2 inside FizzPopIOS.</em>"
          ]
        );
      }
      return;
    }

    purchaseBusy = true;
    activePurchase = {
      productId: prod.id,
      onGranted: typeof onGranted === "function" ? onGranted : null,
      handled: false
    };
    callNative({ action: "purchase", productId: prod.id })
      .then(function (res) {
        purchaseBusy = false;
        var currentPurchase = activePurchase;
        activePurchase = null;
        if (!res) return;
        if (res.status === "purchased" && res.transaction) {
          var outcome = applyVerifiedTransaction(res.transaction, { onGranted: onGranted });
          if (outcome.persisted) {
            finishNativeTransaction(res.transaction.transactionId);
            var alreadyHandled = outcome.popupShown || (currentPurchase && currentPurchase.handled);
            if (!alreadyHandled && typeof onGranted === "function") {
              onGranted(prod, outcome);
            }
          }
        } else if (res.status === "pending") {
          window.FizzMeta.showRewardModal("PURCHASE PENDING", ["Waiting for Ask-to-Buy approval. Your items will arrive automatically once approved!"]);
        } else if (res.status === "failed") {
          window.FizzMeta.showRewardModal("PURCHASE FAILED", [res.error || "Could not complete purchase. Please try again."]);
        }
      })
      .catch(function (err) {
        purchaseBusy = false;
        activePurchase = null;
        window.FizzMeta.showRewardModal("STORE UNAVAILABLE", [(err && err.message) || "Unable to connect to the App Store right now."]);
      });
  }

  function purchaseRescue(continueCost, onGranted) {
    var save = window.FizzMeta.getSave();
    if (save.coins + 1000 >= continueCost) {
      purchase("rescue_pack", onGranted);
      return;
    }
    if (save.coins + 1200 >= continueCost) {
      purchase("coins_1200", onGranted);
      return;
    }
    window.FizzMeta.openShop("store");
  }

  function restorePurchases() {
    if (!isNativeIOS()) {
      if (isPreviewMode()) {
        window.FizzMeta.showRewardModal("RESTORE PREVIEW", ["On iOS, this calls Apple StoreKit 2 AppStore.sync() to restore Obsidian Gold & Retro Arcade themes."]);
      }
      return;
    }
    callNative({ action: "restore" })
      .then(function (res) {
        applyEntitlements((res && res.entitlements) || [], Boolean(res && res.starterPurchased));
        var save = window.FizzMeta.getSave();
        window.FizzMeta.renderShop();
        window.FizzMeta.showRewardModal(
          "PURCHASES RESTORED",
          [save.vipThemesOwned ? "✓ Obsidian Gold & Retro Arcade restored!" : "Sync complete. No previous non-consumable themes found."]
        );
      })
      .catch(function () {
        window.FizzMeta.showRewardModal("RESTORE FAILED", ["Could not connect to the App Store."]);
      });
  }

  function onNativeEvent(ev) {
    if (!ev) return;
    if (ev.type === "transaction" && ev.transaction) {
      var res = applyVerifiedTransaction(ev.transaction, {});
      if (res.persisted) {
        finishNativeTransaction(ev.transaction.transactionId);
      }
    } else if (ev.type === "entitlements") {
      applyEntitlements(ev.entitlements || [], Boolean(ev.starterPurchased));
      window.FizzMeta.renderShop();
    }
  }

  function createOfferCard(prod, btnLabel, btnDisabled, onClick) {
    var card = document.createElement("div");
    card.className = "store-card";

    var info = document.createElement("div");
    info.className = "store-card-info";
    var badgeHtml = prod.badge ? ("<span class='store-badge'>" + prod.badge + "</span>") : "";
    info.innerHTML = badgeHtml +
      "<div class='shop-row-name'>" + prod.name + "</div>" +
      "<div class='shop-row-desc'>" + prod.desc + "</div>";

    var btn = document.createElement("button");
    btn.type = "button";
    btn.className = "mini-cta gold";
    btn.textContent = btnLabel;
    btn.disabled = Boolean(btnDisabled);
    btn.addEventListener("click", onClick);

    card.appendChild(info);
    card.appendChild(btn);
    return card;
  }

  function renderStoreTab(container) {
    if (!container || !window.FizzMeta) return;
    var save = window.FizzMeta.getSave();
    container.innerHTML = "";

    // 1. Starter Pack (hidden once owned)
    if (!save.starterPurchased) {
      var starter = getProduct("starter_pack");
      container.appendChild(createOfferCard(starter, starter.displayPrice, false, function () {
        purchase("starter_pack");
      }));
    }

    // 2. Fizz Piggy Bank
    var piggy = getProduct("piggy_bank");
    var piggyAmt = Math.min(window.FizzMeta.PIGGY_CAP, save.piggyCoins || 0);
    var piggyReady = piggyAmt >= window.FizzMeta.PIGGY_BREAK_MIN;
    var piggyPct = Math.round((piggyAmt / window.FizzMeta.PIGGY_CAP) * 100);
    var piggyBox = document.createElement("div");
    piggyBox.className = "piggy-card";
    piggyBox.innerHTML =
      "<div class='piggy-head'><strong>🐷 Fizz Piggy Bank</strong><span>" + piggyAmt.toLocaleString() + " / " + window.FizzMeta.PIGGY_CAP.toLocaleString() + "c</span></div>" +
      "<div class='piggy-track'><div class='piggy-fill' style='width:" + piggyPct + "%'></div></div>" +
      "<div class='piggy-foot'><span>" + (piggyReady ? "Ready to smash!" : ("Earn " + (window.FizzMeta.PIGGY_BREAK_MIN - piggyAmt) + "c more to unlock")) + "</span></div>";
    var piggyBtn = document.createElement("button");
    piggyBtn.type = "button";
    piggyBtn.className = "mini-cta green";
    piggyBtn.textContent = piggyReady ? ("SMASH " + piggy.displayPrice) : "FILLING";
    piggyBtn.disabled = !piggyReady;
    piggyBtn.addEventListener("click", function () { purchase("piggy_bank"); });
    piggyBox.querySelector(".piggy-foot").appendChild(piggyBtn);
    container.appendChild(piggyBox);

    // 3. VIP Themes (Non-consumable)
    var vip = getProduct("vip_themes");
    container.appendChild(createOfferCard(
      vip,
      save.vipThemesOwned ? "OWNED ✓" : vip.displayPrice,
      save.vipThemesOwned,
      function () { purchase("vip_themes"); }
    ));

    // 4. Booster Bundles
    var bundleTitle = document.createElement("div");
    bundleTitle.className = "shop-section-title";
    bundleTitle.textContent = "BOOSTER BUNDLES";
    container.appendChild(bundleTitle);

    ["booster_mini", "booster_party"].forEach(function (k) {
      var bProd = getProduct(k);
      container.appendChild(createOfferCard(bProd, bProd.displayPrice, false, function () {
        purchase(k);
      }));
    });

    // 5. Coin Packs
    var coinTitle = document.createElement("div");
    coinTitle.className = "shop-section-title";
    coinTitle.textContent = "COIN PACKS";
    container.appendChild(coinTitle);

    var coinGrid = document.createElement("div");
    coinGrid.className = "coin-pack-grid";
    ["coins_500", "coins_1200", "coins_3200", "coins_7000", "coins_16000", "coins_45000"].forEach(function (k) {
      var cProd = getProduct(k);
      var tile = document.createElement("button");
      tile.type = "button";
      tile.className = "coin-pack-btn";
      tile.innerHTML =
        (cProd.badge ? "<span class='coin-pack-badge'>" + cProd.badge + "</span>" : "") +
        "<strong>" + cProd.desc + "</strong>" +
        "<span class='coin-pack-price'>" + cProd.displayPrice + "</span>";
      tile.addEventListener("click", function () { purchase(k); });
      coinGrid.appendChild(tile);
    });
    container.appendChild(coinGrid);

    // 6. Mandatory Apple Restore Purchases Button
    var restoreBtn = document.createElement("button");
    restoreBtn.type = "button";
    restoreBtn.className = "restore-btn";
    restoreBtn.textContent = "Restore Purchases";
    restoreBtn.addEventListener("click", restorePurchases);
    container.appendChild(restoreBtn);

    var legalBtn = document.createElement("button");
    legalBtn.type = "button";
    legalBtn.className = "legal-link-btn";
    legalBtn.textContent = "Privacy Policy & Support";
    legalBtn.addEventListener("click", function () {
      if (window.FizzMeta && window.FizzMeta.openLegalModal) {
        window.FizzMeta.openLegalModal();
      }
    });
    container.appendChild(legalBtn);
  }

  function init() {
    if (!isNativeIOS()) return;
    callNative({ action: "ready" })
      .then(function (res) {
        if (!res) return;
        if (Array.isArray(res.products)) {
          for (var i = 0; i < res.products.length; i++) {
            var p = res.products[i];
            if (BY_ID[p.id] && p.displayPrice) {
              BY_ID[p.id].displayPrice = p.displayPrice;
            }
          }
        }
        applyEntitlements(res.entitlements || [], Boolean(res.starterPurchased));
        if (Array.isArray(res.unfinished)) {
          for (var j = 0; j < res.unfinished.length; j++) {
            var uRes = applyVerifiedTransaction(res.unfinished[j], { silent: true });
            if (uRes.persisted) {
              finishNativeTransaction(res.unfinished[j].transactionId);
            }
          }
        }
      })
      .catch(function () {});
  }

  window.FizzStore = {
    PRODUCTS: PRODUCTS,
    isNativeIOS: isNativeIOS,
    isPreviewMode: isPreviewMode,
    isVisible: isVisible,
    getProduct: getProduct,
    applyVerifiedTransaction: applyVerifiedTransaction,
    purchase: purchase,
    purchaseRescue: purchaseRescue,
    restorePurchases: restorePurchases,
    onNativeEvent: onNativeEvent,
    renderStoreTab: renderStoreTab,
    init: init
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
