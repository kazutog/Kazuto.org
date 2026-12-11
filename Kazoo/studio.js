(function () {
  const THEMES = {
    chrome: { name: "Liquid Chrome", bg1: "#181c24", bg2: "#090b10", g1: "#ffffff", g2: "#9ca3af", g3: "#e5e7eb", b: "rgba(255,255,255,0.28)" },
    obsidian: { name: "Obsidian Stealth", bg1: "#111113", bg2: "#050506", g1: "#9ca3af", g2: "#374151", g3: "#6b7280", b: "rgba(156,163,175,0.22)" },
    emerald: { name: "Cyber Emerald", bg1: "#071a14", bg2: "#030b08", g1: "#6ee7b7", g2: "#059669", g3: "#a7f3d0", b: "rgba(52,211,153,0.32)" },
    rose: { name: "Rose Titanium", bg1: "#1f1216", bg2: "#0d0709", g1: "#fecdd3", g2: "#be123c", g3: "#fda4af", b: "rgba(251,113,133,0.30)" }
  };

  const APPS = [
    { label: "Google Chrome", url: "googlechrome://" },
    { label: "YouTube", url: "https://youtube.com" },
    { label: "Discord", url: "https://discord.com" },
    { label: "Spotify", url: "https://spotify.com" },
    { label: "TikTok", url: "https://tiktok.com" },
    { label: "Google", url: "https://google.com" },
    { label: "Roblox", url: "https://roblox.com" },
    { label: "Minecraft", url: "https://minecraft.wiki" }
  ];

  let theme = "chrome";
  let targets = [];

  const uid = () => "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, c => {
    const r = (Math.random() * 16) | 0;
    return (c === "x" ? r : (r & 0x3) | 0x8).toString(16).toUpperCase();
  });

  const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  const getInput = () => document.querySelector('input[type="text"]');
  const getName = () => (getInput() && getInput().value.trim()) || "KATO ZU";
  const isStealth = () => !!(document.querySelector('input[type="checkbox"]') || {}).checked;

  function makeIcon(ch) {
    const t = THEMES[theme];
    const c = document.createElement("canvas");
    c.width = c.height = 512;
    const x = c.getContext("2d");
    const bg = x.createLinearGradient(0, 0, 512, 512);
    bg.addColorStop(0, t.bg1);
    bg.addColorStop(1, t.bg2);
    x.fillStyle = bg;
    x.fillRect(0, 0, 512, 512);
    x.strokeStyle = t.b;
    x.lineWidth = 6;
    x.strokeRect(26, 26, 460, 460);
    const tg = x.createLinearGradient(0, 130, 0, 390);
    tg.addColorStop(0, t.g1);
    tg.addColorStop(0.5, t.g2);
    tg.addColorStop(1, t.g3);
    x.fillStyle = tg;
    x.font = "900 260px -apple-system, sans-serif";
    x.textAlign = "center";
    x.textBaseline = "middle";
    x.fillText(isStealth() ? "•" : ch.toUpperCase(), 256, 268);
    return c.toDataURL("image/png").split(",")[1];
  }

  function makeWidget() {
    const t = THEMES[theme];
    const raw = getName();
    const txt = isStealth() ? raw.replace(/[^\s]/g, "•") : raw.toUpperCase();
    const c = document.createElement("canvas");
    c.width = 1024;
    c.height = 512;
    const x = c.getContext("2d");
    const bg = x.createLinearGradient(0, 0, 1024, 512);
    bg.addColorStop(0, t.bg1);
    bg.addColorStop(1, t.bg2);
    x.fillStyle = bg;
    x.fillRect(0, 0, 1024, 512);
    x.strokeStyle = t.b;
    x.lineWidth = 6;
    x.strokeRect(28, 28, 968, 456);
    x.fillStyle = "rgba(255,255,255,0.45)";
    x.font = "700 24px -apple-system, sans-serif";
    x.textAlign = "center";
    x.fillText("★ ★ ★ ★ ★   KAZUTO STUDIO   •   " + t.name.toUpperCase(), 512, 92);
    const tg = x.createLinearGradient(0, 170, 0, 350);
    tg.addColorStop(0, t.g1);
    tg.addColorStop(0.5, t.g2);
    tg.addColorStop(1, t.g3);
    x.fillStyle = tg;
    x.font = "900 112px -apple-system, sans-serif";
    x.textBaseline = "middle";
    x.fillText(txt, 512, 268);
    return c.toDataURL("image/png");
  }

  function syncRows() {
    const letters = getName().replace(/\s+/g, "").split("");
    while (targets.length < letters.length) targets.push(APPS[targets.length % APPS.length].url);
    targets = targets.slice(0, letters.length);
    const box = document.getElementById("kzMap");
    if (!box) return;
    box.innerHTML = "";
    letters.forEach((ch, i) => {
      const row = document.createElement("div");
      row.style.cssText = "display:flex;align-items:center;gap:8px;margin-top:6px;";
      const b = document.createElement("span");
      b.textContent = ch.toUpperCase();
      b.style.cssText = "font-weight:900;width:28px;height:28px;border-radius:8px;display:grid;place-items:center;background:rgba(255,255,255,0.1);color:#fff;";
      const s = document.createElement("select");
      s.style.cssText = "flex:1;padding:6px 8px;border-radius:10px;background:#0b0f17;color:#e5e7eb;border:1px solid rgba(255,255,255,0.15);font-size:13px;";
      APPS.forEach(a => {
        const o = document.createElement("option");
        o.value = a.url;
        o.textContent = a.label;
        if (targets[i] === a.url) o.selected = true;
        s.appendChild(o);
      });
      s.onchange = () => (targets[i] = s.value);
      row.append(b, s);
      box.appendChild(row);
    });
  }

  function makeProfile() {
    const name = getName();
    const letters = name.replace(/\s+/g, "").split("");
    const list = letters.length ? letters : ["K", "Z"];
    const items = list.map((ch, i) => {
      const lbl = isStealth() ? "•" : ch.toUpperCase();
      const url = targets[i] || APPS[i % APPS.length].url;
      return `<dict><key>FullScreen</key><true/><key>Icon</key><data>${makeIcon(ch)}</data><key>IsRemovable</key><true/><key>Label</key><string>${esc(lbl)}</string><key>PayloadDisplayName</key><string>${esc(lbl)} Chrome</string><key>PayloadIdentifier</key><string>com.kazuto.clip.${i}.${uid()}</string><key>PayloadType</key><string>com.apple.webClip.managed</string><key>PayloadUUID</key><string>${uid()}</string><key>PayloadVersion</key><integer>1</integer><key>Precomposed</key><true/><key>URL</key><string>${esc(url)}</string></dict>`;
    }).join("");
    return `<?xml version="1.0" encoding="UTF-8"?><!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://apple.com"><plist version="1.0"><dict><key>PayloadContent</key><array>${items}</array><key>PayloadDisplayName</key><string>Kazuto Studio — ${esc(name.toUpperCase())}</string><key>PayloadIdentifier</key><string>com.kazuto.prof.${uid()}</string><key>PayloadOrganization</key><string>Kazuto Studio</string><key>PayloadType</key><string>Configuration</string><key>PayloadUUID</key><string>${uid()}</string><key>PayloadVersion</key><integer>1</integer></dict></plist>`;
  }

  window.addEventListener("DOMContentLoaded", () => {
    const inp = getInput();
    if (inp && !document.getElementById("kzPanel")) {
      const p = document.createElement("div");
      p.id = "kzPanel";
      p.style.cssText = "margin-top:12px;padding:12px;border-radius:14px;background:rgba(255,255,255,0.03);border:1px solid rgba(255,255,255,0.1);";
      const tRow = document.createElement("div");
      tRow.style.cssText = "display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:10px;";
      Object.keys(THEMES).forEach(k => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.textContent = THEMES[k].name;
        btn.style.cssText = "padding:9px;border-radius:10px;font-size:12px;font-weight:700;border:1px solid rgba(255,255,255,0.15);background:" + (k === theme ? "#fff" : "rgba(255,255,255,0.06)") + ";color:" + (k === theme ? "#000" : "#fff") + ";";
        btn.onclick = () => {
          theme = k;
          [...tRow.children].forEach((b, idx) => {
            const on = Object.keys(THEMES)[idx] === theme;
            b.style.background = on ? "#fff" : "rgba(255,255,255,0.06)";
            b.style.color = on ? "#000" : "#fff";
          });
        };
        tRow.appendChild(btn);
      });
      const map = document.createElement("div");
      map.id = "kzMap";
      p.append(tRow, map);
      inp.parentElement.insertAdjacentElement("afterend", p);
      inp.addEventListener("input", syncRows);
      syncRows();
    }

    document.addEventListener("click", e => {
      const el = e.target.closest("button, a");
      if (!el) return;
      const txt = el.textContent.trim().toLowerCase();
      const handler = window.webkit && window.webkit.messageHandlers && window.webkit.messageHandlers.nativeAction;
      if (txt.includes("save widget png")) {
        e.preventDefault();
        e.stopImmediatePropagation();
        if (handler) handler.postMessage({ type: "file", filename: "KazutoStudio_Widget.png", dataUrl: makeWidget() });
      } else if (txt.includes("install chrome icons")) {
        e.preventDefault();
        e.stopImmediatePropagation();
        const b64 = btoa(unescape(encodeURIComponent(makeProfile())));
        if (handler) handler.postMessage({ type: "installProfile", base64: b64 });
      }
    }, true);
  });
})();
