(() => {
  const RELEASE_API = "https://api.github.com/repos/lumasync-app/LumaSync-releases/releases/latest";

  const I18N = {
    zh: {
      pageTitle: "LumaSync — macOS 外接显示器亮度同步工具 | Native DDC/CI Brightness Sync",
      pageDescription: "LumaSync 是专为 Apple Silicon（M1–M4）打造的极简 macOS 外接显示器亮度同步工具。原生 DDC/CI 硬件调光 + 0% 极暗软件接力，休眠唤醒自动恢复，合盖支持 F1/F2 亮度键，已通过 Apple 公证。",
      toggleBtn: "EN",
      "nav.features": "特性",
      "nav.compare": "对比",
      "nav.pricing": "定价",
      "nav.faq": "常见问题",
      "nav.download": "下载",
      "hero.badge": "Apple Silicon M1–M4 · macOS 14+ · 已通过 Apple 公证",
      "hero.title": "外接屏亮度，本该无感同步。",
      "hero.subtitle": "不再忍受休眠后失灵，也无需为上百个复杂选项买单。<br />极简菜单栏工具，原生 DDC/CI 硬件同步，低至 0% 极暗护眼。",
      "hero.download": "下载免费试用版",
      "hero.changelog": "更新日志",
      "hero.meta": "支持 Sparkle 2 自动更新 · 8 国语言",
      "demo.tag": "实时交互演示",
      "demo.instruction": "拖动滑块或点击 F1 / F2，体验硬件 DDC 与 15% 以下极暗接力",
      "demo.macbook": "MacBook 内置屏",
      "demo.statusReady": "已就绪 · 硬件同步正常",
      "demo.statusPaused": "同步已暂停",
      "demo.builtinTitle": "MacBook 内置屏幕",
      "demo.sourceBadge": "主控",
      "demo.ddcBadge": "DDC 硬件",
      "demo.offsetLabel": "亮度偏移",
      "demo.launchAtLogin": "开机自动启动",
      "demo.quit": "退出",
      "features.title": "只做好一件事，但做到极致稳定。",
      "features.sub": "从底层 DDC 通信队列到多屏热插拔，每一处都针对真实痛点打磨。",
      "f1.title": "硬件 DDC + 极暗接力",
      "f1.desc": "15%–100% 走 Apple Silicon 原生 IOAVService 硬件调光，画质零损耗；15% 以下背光触底后无缝切换软件 Gamma 平滑压暗，深夜关灯也柔和不刺眼。",
      "f2.title": "睡醒不失灵，全程免重连",
      "f2.desc": "独立后台串行防抖队列保护显示器固件；休眠唤醒、拔插拓展坞、切信号源后自动静默重建连接——真正稳的工具不该让你去点“重连”。",
      "f3.title": "多屏偏移 & 合盖 F1/F2 快捷键",
      "f3.desc": "支持多台外接屏独立保存 -40% ~ +40% 亮度偏移（带 0% 磁吸与一键归零）；合盖或 Mac mini/Studio 模式下直接用 F1/F2 调光并弹出 16 格原生 HUD。",
      "f4.title": "轻量原厂质感，公证直装",
      "f4.desc": "纯 Swift 6 原生编写，常驻顶部菜单栏不占 Dock；已通过 Apple Developer ID 签名与在线公证，内置 Sparkle 2 自动更新与 8 国语言。",
      "compare.title": "为什么是 LumaSync？",
      "compare.sub": "如果你只想要“安静、稳定、好看”的多屏亮度同步，不必在抽风和昂贵之间妥协。",
      "cmp.colFeature": "维度",
      "cmp.r1": "多屏自动亮度同步",
      "cmp.r1mc": "支持，偶发休眠失灵",
      "cmp.r1bd": "需升级 Pro 付费版",
      "cmp.r1ls": "核心专注 · 自动自愈",
      "cmp.r2": "0% 极暗混合调光",
      "cmp.yes": "支持",
      "cmp.r2ls": "15% 以下无缝接力",
      "cmp.r3": "界面复杂度",
      "cmp.r3mc": "中等（设置项较多）",
      "cmp.r3bd": "较重（面向高阶玩家）",
      "cmp.r3ls": "极简 · 开箱即用",
      "cmp.r4": "价格定位",
      "cmp.free": "免费",
      "cmp.r4ls": "公测免费 · 正式版 $5.99（约 ¥43）买断",
      "shot.caption": "macOS 实机菜单栏界面 · MacBook Pro + DELL S2722QC 硬件 DDC 同步",
      "pricing.badge": "14 天免费试用 · 一次性买断",
      "pricing.title": "先用 14 天，满意再买断",
      "pricing.desc": "下载即享完整功能，充分验证你的每一台外接显示器。一次性买断 <strong>$5.99 USD（约 ¥43，支持支付宝）</strong>，支持最多 3 台个人 Mac 与随时换机解绑，绝无月度订阅。",
      "pricing.li1": "Apple Silicon (M1 / M2 / M3 / M4) 原生支持，含合盖 F1/F2 快捷键",
      "pricing.li2": "已通过 Apple 官方公证，支持绑定最多 3 台个人 Mac",
      "pricing.li3": "包含同大版本免费 Sparkle 自动更新 + 14 天无理由退款",
      "pricing.priceNow": "$5.99",
      "pricing.priceSub": "一次性买断 · 当前公测期免费体验",
      "pricing.cta": "免费下载 LumaSync",
      "pricing.footnote": "macOS 14 Sonoma+ · Apple Silicon · 14 天无理由退款",
      "faq.title": "常见问题",
      "faq.q1": "支持哪些外接显示器与连接方式？",
      "faq.a1": "支持绝大多数支持 DDC/CI 的外接显示器（Dell、LG、BenQ、三星、华硕、华为、小米等）以及 Apple 原厂 Studio Display / Pro Display XDR。Type-C 直连、DisplayPort、雷电拓展坞与大部分 HDMI 均可硬件控光；如果遇到 DisplayLink 等不支持 DDC 的设备，LumaSync 会自动切换为软件调光兜底，绝不闪退。",
      "faq.q2": "为什么不支持 Intel Mac？为什么不在 Mac App Store？",
      "faq.a2": "LumaSync 专注于为 Apple Silicon（M1–M4）打磨最稳定的原生 IOAVService 硬件控制。同时因为 macOS App Store 沙盒机制禁止读取系统亮度与 DDC 硬件通信（BetterDisplay、Lunar、MonitorControl 均因此不在商店），LumaSync 采用独立官网分发，并已完成 Apple Developer ID 签名与在线公证。",
      "faq.q3": "为什么显示器亮度调到 0% 还是不够暗的问题被解决了？",
      "faq.a3": "外接显示器的物理背光在硬件 0% 时通常仍保留 40–60 nits 底光。LumaSync 在 15%–100% 仅使用无损硬件背光；当你继续调低到 15% 以下时，自动由系统软件 Gamma 接力平滑压暗至接近黑屏，调回 15% 以上或退出应用时自动完整恢复原厂色彩表。",
      "faq.q4": "支持哪些语言？怎么切换？",
      "faq.a4": "原生支持 8 种语言（简体中文、繁體中文、English、日本語、한국어、Deutsch、Français、Español），默认自动跟随 macOS 系统语言。你也可以在「系统设置 → 通用 → 语言与地区 → 应用程序」中单独为 LumaSync 指定语言。",
      "footer.etymology": "Luma（Luminance 光感）+ Sync（同步）",
      "footer.privacy": "隐私政策",
      "footer.terms": "服务条款",
      "footer.refund": "退款政策",
      "footer.contact": "联系支持",
      "telemetry.hw": (hw) => `硬件 DDC ${hw}%`,
      "telemetry.gamma": (g) => `硬件 0% · 软件 Gamma ${g}%`
    },
    en: {
      pageTitle: "LumaSync — macOS External Monitor Brightness Sync (Native DDC/CI)",
      pageDescription: "Minimal, rock-solid macOS menu bar app for Apple Silicon (M1–M4) that syncs external monitor brightness via native DDC/CI hardware control, 0% sub-zero dimming, and clamshell F1/F2 keys.",
      toggleBtn: "中文",
      "nav.features": "Features",
      "nav.compare": "Compare",
      "nav.pricing": "Pricing",
      "nav.faq": "FAQ",
      "nav.download": "Download",
      "hero.badge": "Apple Silicon M1–M4 · macOS 14+ · Apple Notarized",
      "hero.title": "External display brightness,<br />effortlessly in sync.",
      "hero.subtitle": "No more broken sync after sleep, and no paying for hundreds of bloated settings.<br />A tiny native menu bar app with hardware DDC/CI and smooth sub-zero dimming.",
      "hero.download": "Download Free Trial",
      "hero.changelog": "Changelog",
      "hero.meta": "Sparkle 2 Auto-Updates · 8 Native Languages",
      "demo.tag": "Interactive Preview",
      "demo.instruction": "Drag the sliders or press F1 / F2 to try hardware DDC & sub-15% Gamma dimming",
      "demo.macbook": "MacBook Built-in",
      "demo.statusReady": "Ready · Hardware Sync Active",
      "demo.statusPaused": "Sync Paused",
      "demo.builtinTitle": "MacBook Built-in Display",
      "demo.sourceBadge": "Source",
      "demo.ddcBadge": "Hardware DDC",
      "demo.offsetLabel": "Offset",
      "demo.launchAtLogin": "Launch at Login",
      "demo.quit": "Quit",
      "features.title": "One job, engineered to never flake.",
      "features.sub": "From serial I2C throttling to silent wake recovery, every detail fixes real-world display annoyances.",
      "f1.title": "Hardware DDC + Sub-Zero Dimming",
      "f1.desc": "15%–100% uses native Apple Silicon IOAVService hardware backlight with zero color loss. Below 15%, smooth software Gamma seamlessly dims further for late-night comfort.",
      "f2.title": "Wake-Proof & Zero Manual Reconnect",
      "f2.desc": "A dedicated coalesced serial queue protects monitor firmware. Sleep/wake, dock hot-plugging, and input switches recover silently in the background.",
      "f3.title": "Per-Display Offset & Clamshell Keys",
      "f3.desc": "Each monitor saves its own -40% to +40% offset with magnetic 0% snap. In clamshell or Mac mini/Studio mode, press F1 / F2 directly with a sleek 16-step native HUD.",
      "f4.title": "Native Craft, Apple Notarized",
      "f4.desc": "Built in pure Swift 6 with zero Dock clutter. Signed with Developer ID, Apple Notarized, equipped with Sparkle 2 updates and 8 native languages.",
      "compare.title": "Why LumaSync?",
      "compare.sub": "If you just want calm, reliable multi-display brightness sync without bloat or $23 Pro paywalls.",
      "cmp.colFeature": "Feature",
      "cmp.r1": "Multi-display Auto Sync",
      "cmp.r1mc": "Yes, occasional wake glitches",
      "cmp.r1bd": "Locked behind Pro tier",
      "cmp.r1ls": "Core focus · Self-healing",
      "cmp.r2": "Sub-zero Dark Dimming",
      "cmp.yes": "Yes",
      "cmp.r2ls": "Seamless relay below 15%",
      "cmp.r3": "UI Simplicity",
      "cmp.r3mc": "Moderate",
      "cmp.r3bd": "Heavy / Power-user",
      "cmp.r3ls": "Minimal · Zero config",
      "cmp.r4": "Pricing",
      "cmp.free": "Free",
      "cmp.r4ls": "Free Beta · $5.99 one-time at v1.0",
      "shot.caption": "Actual macOS menu bar UI · MacBook Pro + DELL S2722QC over native DDC",
      "pricing.badge": "14-Day Free Trial · One-Time Purchase",
      "pricing.title": "Try free for 14 days. Buy once, keep forever.",
      "pricing.desc": "Verify full compatibility on your desk setup first. Simple one-time purchase at <strong>$5.99 USD</strong> covering up to 3 personal Macs with easy seat deactivation. Never a subscription.",
      "pricing.li1": "Native Apple Silicon (M1–M4) + Clamshell F1/F2 control",
      "pricing.li2": "Apple Notarized DMG · Up to 3 personal Macs per license",
      "pricing.li3": "Free Sparkle 2 updates within v1.x + 14-day refund policy",
      "pricing.priceNow": "$5.99",
      "pricing.priceSub": "One-time payment · Free during Public Beta",
      "pricing.cta": "Download Free Trial",
      "pricing.footnote": "macOS 14 Sonoma+ · Apple Silicon only · 14-day refunds",
      "faq.title": "Frequently Asked Questions",
      "faq.q1": "Which external monitors and connections are supported?",
      "faq.a1": "Works with virtually any DDC/CI monitor (Dell, LG, BenQ, Samsung, ASUS, etc.) as well as Apple Studio Display and Pro Display XDR over USB-C, DisplayPort, Thunderbolt docks, and most HDMI ports. For non-DDC setups like DisplayLink, LumaSync smoothly falls back to software dimming.",
      "faq.q2": "Why Apple Silicon only? Why not on the Mac App Store?",
      "faq.a2": "LumaSync focuses exclusively on rock-solid Apple Silicon IOAVService hardware control. macOS App Store sandboxing strictly blocks DDC/CI I2C hardware communication and brightness APIs (which is why BetterDisplay, Lunar, and MonitorControl distribute directly too). LumaSync is Apple Notarized for safe direct installation.",
      "faq.q3": "How does LumaSync dim below a monitor's minimum hardware brightness?",
      "faq.a3": "Most external monitors still emit 40–60 nits even at hardware brightness 0. LumaSync uses pure lossless hardware backlight from 15% to 100%, and smoothly layers software Gamma dimming below 15% down to near-dark—automatically restoring native ColorSync tables above 15% or on quit.",
      "faq.q4": "Which languages are supported?",
      "faq.a4": "8 native languages: English, Simplified Chinese, Traditional Chinese, Japanese, Korean, German, French, and Spanish. It follows your macOS language automatically, or can be customized per-app in System Settings → General → Language & Region.",
      "footer.etymology": "Luma (Luminance) + Sync",
      "footer.privacy": "Privacy",
      "footer.terms": "Terms",
      "footer.refund": "Refunds",
      "footer.contact": "Support",
      "telemetry.hw": (hw) => `Hardware DDC ${hw}%`,
      "telemetry.gamma": (g) => `HW 0% · Software Gamma ${g}%`
    }
  };

  const urlLang = (new URLSearchParams(location.search || "").get("lang") || "").toLowerCase();
  const isEnPath = location.pathname === "/en" || location.pathname.startsWith("/en/");
  let currentLang = urlLang === "en" || urlLang === "zh"
    ? urlLang
    : (isEnPath ? "en" : "zh");

  function applyLanguage(lang) {
    currentLang = lang;
    const dict = I18N[lang];
    document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
    document.title = dict.pageTitle;
    const descMeta = document.querySelector('meta[name="description"]');
    if (descMeta && dict.pageDescription) {
      descMeta.setAttribute("content", dict.pageDescription);
    }
    document.getElementById("lang-toggle").textContent = dict.toggleBtn;

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (typeof dict[key] === "string") {
        el.innerHTML = dict[key];
      }
    });
    const realShot = document.getElementById("real-shot-img");
    if (realShot) {
      realShot.setAttribute("src", lang === "en" ? "/assets/popover-real-en.jpg" : "/assets/popover-real.jpg");
      realShot.setAttribute(
        "alt",
        lang === "en"
          ? "LumaSync macOS menu bar popover syncing MacBook built-in display with DELL S2722QC over native DDC"
          : "LumaSync macOS 菜单栏实机界面，MacBook Pro 与 DELL S2722QC 硬件 DDC 亮度同步"
      );
    }
    updateDemoUI();
  }

  // Interactive Demo State
  const state = {
    masterSync: true,
    extSync: true,
    source: 75,
    ext: 75,
    offset: 0
  };

  const els = {
    masterSync: document.getElementById("demo-master-sync"),
    extSync: document.getElementById("demo-ext-sync"),
    sourceSlider: document.getElementById("demo-source-slider"),
    extSlider: document.getElementById("demo-ext-slider"),
    offsetSlider: document.getElementById("demo-offset-slider"),
    sourcePct: document.getElementById("demo-source-pct"),
    extPct: document.getElementById("demo-ext-pct"),
    offsetBtn: document.getElementById("demo-offset-btn"),
    offsetRow: document.getElementById("demo-offset-row"),
    mbDimmer: document.getElementById("mb-dimmer"),
    monDimmer: document.getElementById("mon-dimmer"),
    mbOsd: document.getElementById("mb-osd"),
    monOsd: document.getElementById("mon-osd"),
    telemetry: document.getElementById("telemetry-pill"),
    connector: document.getElementById("sync-connector"),
    popStatus: document.getElementById("pop-status"),
    keyDim: document.getElementById("key-dim"),
    keyBright: document.getElementById("key-bright")
  };

  function clamp(v, min, max) {
    return Math.max(min, Math.min(max, v));
  }

  function updateSliderTrack(input, color) {
    const min = Number(input.min);
    const max = Number(input.max);
    const val = Number(input.value);
    const pct = ((val - min) / (max - min)) * 100;
    input.style.background = `linear-gradient(to right, ${color} 0%, ${color} ${pct}%, rgba(0,0,0,0.12) ${pct}%, rgba(0,0,0,0.12) 100%)`;
  }

  function updateDemoUI() {
    const dict = I18N[currentLang];

    if (state.masterSync && state.extSync) {
      state.ext = clamp(state.source + state.offset, 0, 100);
    }

    els.sourceSlider.value = state.source;
    els.extSlider.value = state.ext;
    els.offsetSlider.value = state.offset;

    els.sourcePct.textContent = `${state.source}%`;
    els.extPct.textContent = `${state.ext}%`;
    els.mbOsd.textContent = `${state.source}%`;
    els.monOsd.textContent = `${state.ext}%`;

    // Visual screen dimming simulation (very deep dark near 0%)
    const mbOpacity = 0.94 * (1 - Math.pow(state.source / 100, 0.78));
    const monOpacity = 0.94 * (1 - Math.pow(state.ext / 100, 0.78));
    els.mbDimmer.style.opacity = mbOpacity.toFixed(3);
    els.monDimmer.style.opacity = monOpacity.toFixed(3);

    // Hybrid DDC + Sub-zero Gamma telemetry
    if (state.ext >= 15) {
      const hwPct = Math.round(((state.ext - 15) / 85) * 100);
      els.telemetry.textContent = dict["telemetry.hw"](hwPct);
      els.telemetry.classList.remove("gamma-mode");
    } else {
      const subRatio = state.ext / 15;
      const gammaPct = Math.round((0.02 + 0.98 * Math.pow(subRatio, 1.25)) * 100);
      els.telemetry.textContent = dict["telemetry.gamma"](gammaPct);
      els.telemetry.classList.add("gamma-mode");
    }

    // Offset pill
    els.offsetRow.style.display = state.masterSync && state.extSync ? "flex" : "none";
    if (state.offset === 0) {
      els.offsetBtn.textContent = "0%";
      els.offsetBtn.classList.remove("active");
    } else {
      els.offsetBtn.textContent = `↺ ${state.offset > 0 ? "+" : ""}${state.offset}%`;
      els.offsetBtn.classList.add("active");
    }

    // Sync status indicator
    const active = state.masterSync && state.extSync;
    els.connector.classList.toggle("paused", !active);
    els.popStatus.textContent = state.masterSync ? dict["demo.statusReady"] : dict["demo.statusPaused"];

    updateSliderTrack(els.sourceSlider, "#F97316");
    updateSliderTrack(els.extSlider, "#007AFF");
    updateSliderTrack(els.offsetSlider, "#007AFF");
  }

  els.sourceSlider.addEventListener("input", (e) => {
    state.source = Number(e.target.value);
    updateDemoUI();
  });

  els.extSlider.addEventListener("input", (e) => {
    state.ext = Number(e.target.value);
    if (state.masterSync && state.extSync) {
      state.offset = clamp(state.ext - state.source, -40, 40);
    }
    updateDemoUI();
  });

  els.offsetSlider.addEventListener("input", (e) => {
    const raw = Number(e.target.value);
    state.offset = Math.abs(raw) <= 2 ? 0 : raw;
    updateDemoUI();
  });

  els.offsetBtn.addEventListener("click", () => {
    if (state.offset !== 0) {
      state.offset = 0;
      updateDemoUI();
    }
  });

  els.masterSync.addEventListener("change", (e) => {
    state.masterSync = e.target.checked;
    updateDemoUI();
  });

  els.extSync.addEventListener("change", (e) => {
    state.extSync = e.target.checked;
    updateDemoUI();
  });

  els.keyDim.addEventListener("click", () => {
    state.source = clamp(state.source - 10, 0, 100);
    updateDemoUI();
  });

  els.keyBright.addEventListener("click", () => {
    state.source = clamp(state.source + 10, 0, 100);
    updateDemoUI();
  });

  document.getElementById("lang-toggle").addEventListener("click", () => {
    applyLanguage(currentLang === "zh" ? "en" : "zh");
  });

  // Dynamically hydrate latest DMG URL, tag, and size from public LumaSync-releases repo
  async function loadLatestRelease() {
    try {
      const res = await fetch(RELEASE_API, { headers: { Accept: "application/vnd.github+json" } });
      if (!res.ok) return;
      const data = await res.json();
      const dmg = (data.assets || []).find((a) => a.name && a.name.endsWith(".dmg"));
      if (data.tag_name) {
        document.querySelectorAll(".js-version-label").forEach((el) => {
          el.textContent = data.tag_name;
        });
      }
      if (dmg && dmg.browser_download_url) {
        document.querySelectorAll(".download-link").forEach((a) => {
          a.setAttribute("href", dmg.browser_download_url);
        });
        if (typeof dmg.size === "number") {
          const mb = (dmg.size / (1024 * 1024)).toFixed(1);
          document.querySelectorAll(".js-size-label").forEach((el) => {
            el.textContent = `${mb} MB`;
          });
        }
      }
    } catch {
      // Silently keep baked-in v0.3.1 fallback link
    }
  }

  // Cookie-free, privacy-preserving website analytics (zero cookies, zero PII)
  const TRACK_ENDPOINT = "https://cloudbase-sh-d1gv5ic4p909e0a3c-1307850796.ap-shanghai.app.tcloudbase.com/lumasync-license/track";

  function detectDeviceBucket() {
    const ua = navigator.userAgent || "";
    if (/iPhone|iPad|iPod|Android|Mobile/i.test(ua)) return "mobile";
    if (/Macintosh|Mac OS X/i.test(ua)) return "mac";
    if (/Windows/i.test(ua)) return "windows";
    if (/Linux/i.test(ua)) return "linux";
    return "other";
  }

  function trackSiteEvent(eventType, label) {
    try {
      const host = location.hostname || "";
      if (location.protocol === "file:" || host === "localhost" || host === "127.0.0.1") return;
      const params = new URLSearchParams(location.search || "");
      const payload = JSON.stringify({
        event_type: eventType,
        path: location.pathname || "/",
        label: label || "",
        referrer: document.referrer || "",
        utm_source: params.get("utm_source") || "",
        utm_medium: params.get("utm_medium") || "",
        utm_campaign: params.get("utm_campaign") || "",
        lang: currentLang,
        device: detectDeviceBucket()
      });
      if (navigator.sendBeacon) {
        const blob = new Blob([payload], { type: "text/plain;charset=UTF-8" });
        if (navigator.sendBeacon(TRACK_ENDPOINT, blob)) return;
      }
      fetch(TRACK_ENDPOINT, {
        method: "POST",
        mode: "cors",
        keepalive: true,
        headers: { "Content-Type": "text/plain;charset=UTF-8" },
        body: payload
      }).catch(() => {});
    } catch {
      // Never affect page interaction
    }
  }

  document.querySelectorAll(".download-link").forEach((a) => {
    a.addEventListener("click", () => {
      trackSiteEvent("download_click", a.getAttribute("data-track-label") || "download");
    });
  });

  document.querySelectorAll("[data-track-outbound]").forEach((a) => {
    a.addEventListener("click", () => {
      trackSiteEvent("outbound_click", a.getAttribute("data-track-outbound") || "outbound");
    });
  });

  applyLanguage(currentLang);
  loadLatestRelease();
  trackSiteEvent("pageview", "");
})();
