/*
 * ArdiAds — Bilişim Dersliği oyunları için ortak reklam / sponsor katmanı.
 *
 * Kullanım (oyun sayfası):
 *   <script src="./ads.js" defer></script>   // oyun klasörüne kopyalanır
 *   config: ../ads.json  (yani /oyunlar/ads.json)
 *
 * API:
 *   ArdiAds.ready                          -> Promise<config>
 *   ArdiAds.isEnabled()                    -> boolean
 *   ArdiAds.maybeInterstitial({ game, completed, level })
 *       -> Promise<boolean>  (reklam gösterildiyse true; oyun her durumda devam eder)
 *   ArdiAds.showRewarded({ game, placement })
 *       -> Promise<boolean>  (sayaç tamamlandıysa true = ödül verilebilir)
 *
 * Test / önizleme: sayfa adresine ?reklam=1 eklenince reklamlar (sponsor kartıyla)
 * zorla açılır; ?reklam=0 eklenince zorla kapanır. Yayında varsayılan olarak
 * ads.json içindeki "enabled": false ise hiçbir şey göstermez.
 */
(function () {
  'use strict';
  if (window.ArdiAds && window.ArdiAds.__version) return;

  var scriptEl = document.currentScript;
  var scriptUrl = scriptEl && scriptEl.src ? scriptEl.src : location.href;

  var DEFAULT_CONFIG = {
    enabled: false,
    provider: 'house',
    adsense: { client: '', interstitialSlot: '', rewardedSlot: '' },
    interstitial: { everyLevels: 3, minSeconds: 5 },
    rewarded: { enabled: true, seconds: 8, dailyLimit: 5 },
    house: {
      enabled: true,
      kicker: 'SPONSOR',
      title: 'Bilişim Dersliği destekçisi',
      text: 'Bu alan okul kulübü, veli veya yerel işletme sponsorları için ayrılmıştır.',
      link: '',
      linkText: ''
    }
  };

  var config = clone(DEFAULT_CONFIG);
  var STATE_KEY = 'ardilab.ads.v1';
  var active = null; // { resolve, finish, kind, timerId }

  function clone(o) {
    return JSON.parse(JSON.stringify(o));
  }

  function mergeConfig(raw) {
    var out = clone(DEFAULT_CONFIG);
    if (!raw || typeof raw !== 'object') return out;
    out.enabled = raw.enabled === true;
    if (typeof raw.provider === 'string') out.provider = raw.provider;
    if (raw.adsense && typeof raw.adsense === 'object') {
      out.adsense = Object.assign(out.adsense, raw.adsense);
    }
    if (raw.interstitial && typeof raw.interstitial === 'object') {
      out.interstitial = Object.assign(out.interstitial, raw.interstitial);
    }
    if (raw.rewarded && typeof raw.rewarded === 'object') {
      out.rewarded = Object.assign(out.rewarded, raw.rewarded);
    }
    if (raw.house && typeof raw.house === 'object') {
      out.house = Object.assign(out.house, raw.house);
    }
    return out;
  }

  function readState() {
    try {
      var s = JSON.parse(localStorage.getItem(STATE_KEY) || '{}');
      return s && typeof s === 'object' ? s : {};
    } catch (e) {
      return {};
    }
  }

  function writeState(s) {
    try {
      localStorage.setItem(STATE_KEY, JSON.stringify(s));
    } catch (e) {
      /* depolama kapalıysa sessizce devam */
    }
  }

  function todayKey() {
    var d = new Date();
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  }

  function rewardedUsedToday() {
    var s = readState();
    return s.rewardDay === todayKey() ? Number(s.rewardCount) || 0 : 0;
  }

  function markRewardedUsed() {
    var s = readState();
    if (s.rewardDay !== todayKey()) {
      s.rewardDay = todayKey();
      s.rewardCount = 0;
    }
    s.rewardCount = (Number(s.rewardCount) || 0) + 1;
    writeState(s);
  }

  function loadConfig() {
    var params = new URLSearchParams(location.search);
    var force = params.get('reklam');
    var configUrl;
    try {
      configUrl = new URL('../ads.json', scriptUrl).href;
    } catch (e) {
      configUrl = '../ads.json';
    }
    return fetch(configUrl, { cache: 'no-store' })
      .then(function (r) {
        if (!r.ok) throw new Error('ads.json ' + r.status);
        return r.json();
      })
      .then(function (json) {
        config = mergeConfig(json);
      })
      .catch(function () {
        config = mergeConfig(null);
      })
      .then(function () {
        if (force === '1') {
          config.enabled = true;
          config.provider = 'house';
        } else if (force === '0') {
          config.enabled = false;
        }
        prepareAdsense();
        return config;
      });
  }

  var ready = loadConfig();

  function prepareAdsense() {
    if (!config.enabled) return;
    if (config.provider !== 'adsense' || !config.adsense.client) return;
    if (document.querySelector('script[src*="adsbygoogle.js"]')) return;
    var s = document.createElement('script');
    s.async = true;
    s.crossOrigin = 'anonymous';
    s.src = 'https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=' + encodeURIComponent(config.adsense.client);
    document.head.appendChild(s);
  }

  var CSS = [
    '.ardi-ads-layer{position:fixed;inset:0;z-index:2147483000;display:flex;align-items:center;justify-content:center;padding:18px;background:rgba(6,18,20,.82);-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px);font-family:system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;opacity:0;transition:opacity .18s ease}',
    '.ardi-ads-layer.is-open{opacity:1}',
    '.ardi-ads-card{width:min(460px,100%);max-height:calc(100dvh - 36px);overflow:auto;background:#fffdf7;color:#163332;border-radius:22px;box-shadow:0 24px 70px rgba(0,0,0,.4);padding:16px 18px 18px;transform:translateY(8px) scale(.98);transition:transform .2s ease}',
    '.ardi-ads-layer.is-open .ardi-ads-card{transform:none}',
    '.ardi-ads-top{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:10px}',
    '.ardi-ads-label{display:inline-flex;align-items:center;gap:6px;font-size:.68rem;font-weight:800;letter-spacing:.12em;color:#526c68;background:#e8f1e7;border:1px solid #d5e3d4;border-radius:999px;padding:4px 10px}',
    '.ardi-ads-close{appearance:none;border:0;background:#eef3ec;color:#34504c;width:34px;height:34px;border-radius:50%;font-size:1.25rem;line-height:1;cursor:pointer;font-weight:700}',
    '.ardi-ads-close:hover{background:#e0e9de}',
    '.ardi-ads-body{min-height:190px;display:flex;align-items:center;justify-content:center;background:#eef4ee;border:1px dashed #c9dcc9;border-radius:16px;overflow:hidden;margin-bottom:14px}',
    '.ardi-ads-slot{width:100%;display:flex;justify-content:center}',
    '.ardi-ads-slot:empty{display:none}',
    '.ardi-ads-house{width:100%;padding:22px 20px;text-align:center}',
    '.ardi-ads-house[hidden]{display:none}',
    '.ardi-ads-house-kicker{display:inline-block;font-size:.68rem;font-weight:800;letter-spacing:.12em;color:#356842;margin-bottom:8px}',
    '.ardi-ads-house-title{display:block;font-size:1.22rem;line-height:1.25;font-weight:800;letter-spacing:-.02em;margin-bottom:6px;color:#163332}',
    '.ardi-ads-house-text{margin:0;color:#526c68;font-size:.93rem;line-height:1.5}',
    '.ardi-ads-house-link{display:inline-block;margin-top:12px;font-weight:700;color:#1c6248;text-decoration:underline;font-size:.9rem}',
    '.ardi-ads-foot{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap}',
    '.ardi-ads-timer{font-size:.83rem;font-weight:700;color:#526c68;flex:1 1 150px}',
    '.ardi-ads-btn{appearance:none;border:0;border-radius:12px;background:#1fb8a6;color:#062723;font:inherit;font-weight:800;font-size:.95rem;padding:12px 20px;cursor:pointer;transition:transform .12s ease,opacity .12s ease;min-width:140px}',
    '.ardi-ads-btn:hover:not(:disabled){transform:translateY(-1px)}',
    '.ardi-ads-btn:disabled{opacity:.45;cursor:not-allowed;background:#cbd9d3;color:#42605c}',
    '.ardi-ads-btn:focus-visible,.ardi-ads-close:focus-visible{outline:3px solid #e8ab43;outline-offset:2px}',
    '.ardi-ads-credit{margin:10px 0 0;font-size:.72rem;color:#8a9c97;text-align:center}'
  ].join('');

  function ensureRoot() {
    if (!document.getElementById('ardi-ads-style')) {
      var st = document.createElement('style');
      st.id = 'ardi-ads-style';
      st.textContent = CSS;
      document.head.appendChild(st);
    }
  }

  function buildOverlay(kind) {
    ensureRoot();
    var layer = document.createElement('div');
    layer.className = 'ardi-ads-layer';
    layer.setAttribute('role', 'dialog');
    layer.setAttribute('aria-modal', 'true');
    layer.setAttribute('aria-label', kind === 'rewarded' ? 'Reklam izleyerek ödül kazan' : 'Reklam');
    layer.innerHTML =
      '<div class="ardi-ads-card">' +
      '  <div class="ardi-ads-top">' +
      '    <span class="ardi-ads-label">REKLAM</span>' +
      '    <button type="button" class="ardi-ads-close" aria-label="' + (kind === 'rewarded' ? 'Vazgeç' : 'Kapat ve devam et') + '">×</button>' +
      '  </div>' +
      '  <div class="ardi-ads-body">' +
      '    <div class="ardi-ads-slot"></div>' +
      '    <div class="ardi-ads-house" hidden>' +
      '      <span class="ardi-ads-house-kicker"></span>' +
      '      <strong class="ardi-ads-house-title"></strong>' +
      '      <p class="ardi-ads-house-text"></p>' +
      '      <a class="ardi-ads-house-link" target="_blank" rel="noopener sponsored" hidden></a>' +
      '    </div>' +
      '  </div>' +
      '  <div class="ardi-ads-foot">' +
      '    <span class="ardi-ads-timer" role="status" aria-live="polite"></span>' +
      '    <button type="button" class="ardi-ads-btn" disabled></button>' +
      '  </div>' +
      '  <p class="ardi-ads-credit">Bu alan reklam/sponsor içerir. Reklam yüklenemezse oyun otomatik devam eder.</p>' +
      '</div>';
    return layer;
  }

  function fillHouse(layer) {
    var h = config.house || {};
    if (!h.enabled) return false;
    var box = layer.querySelector('.ardi-ads-house');
    box.querySelector('.ardi-ads-house-kicker').textContent = h.kicker || 'SPONSOR';
    box.querySelector('.ardi-ads-house-title').textContent = h.title || '';
    box.querySelector('.ardi-ads-house-text').textContent = h.text || '';
    var link = box.querySelector('.ardi-ads-house-link');
    if (h.link && h.linkText) {
      link.href = h.link;
      link.textContent = h.linkText;
      link.hidden = false;
    } else {
      link.hidden = true;
    }
    box.hidden = false;
    return true;
  }

  function runAdsense(layer, kind, onFilled) {
    var slot = kind === 'rewarded' ? config.adsense.rewardedSlot : config.adsense.interstitialSlot;
    if (config.provider !== 'adsense' || !config.adsense.client || !slot) return false;
    var holder = layer.querySelector('.ardi-ads-slot');
    var ins = document.createElement('ins');
    ins.className = 'adsbygoogle';
    ins.style.display = 'block';
    ins.style.width = '100%';
    ins.style.minHeight = '190px';
    ins.setAttribute('data-ad-client', config.adsense.client);
    ins.setAttribute('data-ad-slot', slot);
    ins.setAttribute('data-ad-format', 'rectangle');
    ins.setAttribute('data-full-width-responsive', 'true');
    holder.appendChild(ins);
    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    } catch (e) {
      return false;
    }
    var tries = 0;
    var check = setInterval(function () {
      tries += 1;
      var status = ins.getAttribute('data-ad-status');
      if (status === 'filled') {
        clearInterval(check);
        onFilled(true);
      } else if (status === 'unfilled' || tries >= 10) {
        clearInterval(check);
        if (status !== 'filled') {
          holder.innerHTML = '';
          onFilled(false);
        }
      }
    }, 400);
    return true;
  }

  function openOverlay(kind) {
    return new Promise(function (resolve) {
      if (active) {
        active.cancel();
        active = null;
      }
      var layer = buildOverlay(kind);
      document.body.appendChild(layer);
      var closeBtn = layer.querySelector('.ardi-ads-close');
      var timerEl = layer.querySelector('.ardi-ads-timer');
      var actionBtn = layer.querySelector('.ardi-ads-btn');
      var done = false;
      var seconds = kind === 'rewarded' ? Math.max(1, Number(config.rewarded.seconds) || 8) : Math.max(1, Number(config.interstitial.minSeconds) || 5);
      var deadline = Date.now() + seconds * 1000;
      var tick = null;
      var prevOverflow = document.documentElement.style.overflow;
      document.documentElement.style.overflow = 'hidden';

      function finish(result) {
        if (done) return;
        done = true;
        clearInterval(tick);
        document.documentElement.style.overflow = prevOverflow;
        document.removeEventListener('keydown', onKey, true);
        layer.classList.remove('is-open');
        setTimeout(function () {
          if (layer.parentNode) layer.parentNode.removeChild(layer);
        }, 180);
        if (active && active.finish === finish) active = null;
        resolve(result);
      }

      function onKey(e) {
        if (e.key === 'Escape') {
          e.preventDefault();
          finish(false);
        }
      }

      function render() {
        var left = Math.max(0, Math.ceil((deadline - Date.now()) / 1000));
        if (left > 0) {
          timerEl.textContent = kind === 'rewarded' ? left + ' sn sonra ödülün hazır' : left + ' sn sonra devam edebilirsin';
          actionBtn.disabled = true;
          actionBtn.textContent = kind === 'rewarded' ? 'Ödülü Al' : 'Devam Et';
        } else {
          timerEl.textContent = kind === 'rewarded' ? 'Ödülün hazır!' : 'Devam edebilirsin';
          actionBtn.disabled = false;
          actionBtn.textContent = kind === 'rewarded' ? 'Ödülü Al ve Devam Et' : 'Devam Et';
        }
      }

      function start() {
        requestAnimationFrame(function () {
          layer.classList.add('is-open');
        });
        render();
        tick = setInterval(render, 250);
        actionBtn.addEventListener('click', function () {
          var ok = Date.now() >= deadline;
          if (ok) {
            if (kind === 'rewarded') markRewardedUsed();
            finish(true);
          }
        });
        closeBtn.addEventListener('click', function () {
          finish(false);
        });
        layer.addEventListener('click', function (e) {
          if (e.target === layer) finish(false);
        });
        document.addEventListener('keydown', onKey, true);
        try {
          actionBtn.focus({ preventScroll: true });
        } catch (e) {
          /* yoksay */
        }
      }

      active = { kind: kind, finish: finish, cancel: function () { finish(false); } };

      // Reklam alanı: AdSense varsa onu dene; dolmazsa sponsor kartına düş.
      var tryingAdsense = runAdsense(layer, kind, function (filled) {
        if (filled) {
          layer.querySelector('.ardi-ads-house').hidden = true;
        } else {
          if (!fillHouse(layer)) {
            finish(false);
            return;
          }
        }
        start();
      });
      if (!tryingAdsense) {
        if (!fillHouse(layer)) {
          // Gösterilecek reklam/sponsor yok: oyunu bekletmeden devam ettir.
          layer.parentNode && layer.parentNode.removeChild(layer);
          document.documentElement.style.overflow = prevOverflow;
          resolve(false);
          return;
        }
        start();
      }
    });
  }

  function maybeInterstitial(opts) {
    opts = opts || {};
    return ready.then(function () {
      if (!config.enabled) return false;
      if (!config.interstitial || Number(config.interstitial.everyLevels) <= 0) return false;
      var every = Math.max(1, Number(config.interstitial.everyLevels) || 3);
      var completed = Number(opts.completed) || 0;
      if (!completed || completed % every !== 0) return false;
      var key = (opts.game || 'oyun') + ':' + completed;
      var s = readState();
      if (s.lastInterstitialKey === key) return false;
      var now = Date.now();
      if (s.lastInterstitialAt && now - s.lastInterstitialAt < 45000) return false;
      s.lastInterstitialKey = key;
      s.lastInterstitialAt = now;
      writeState(s);
      return openOverlay('interstitial');
    });
  }

  function showRewarded(opts) {
    opts = opts || {};
    return ready.then(function () {
      if (!config.enabled) return false;
      if (!config.rewarded || config.rewarded.enabled === false) return false;
      var limit = Number(config.rewarded.dailyLimit) || 0;
      if (limit > 0 && rewardedUsedToday() >= limit) return false;
      return openOverlay('rewarded');
    });
  }

  window.ArdiAds = {
    __version: '1.0.0',
    ready: ready,
    isEnabled: function () { return config.enabled === true; },
    maybeInterstitial: maybeInterstitial,
    showRewarded: showRewarded,
    getConfig: function () { return clone(config); },
    closeActive: function () { if (active) active.cancel(); }
  };
})();
