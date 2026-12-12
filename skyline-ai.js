(function () {
  if (document.getElementById("skyline-ai-launcher")) return;
  var style = document.createElement("style");
  style.textContent = `
    #skyline-ai-launcher{position:fixed;right:18px;bottom:86px;z-index:99998;background:#087A55;color:#F8F7F2;border:1px solid #C5A66A;border-radius:30px;padding:13px 18px;font-weight:700;cursor:pointer}
    #skyline-ai-panel{display:none;position:fixed;right:16px;bottom:140px;z-index:99999;width:min(380px,calc(100vw - 32px));height:min(520px,calc(100vh - 170px));background:white;border:1px solid #087A55;border-radius:14px;box-shadow:0 15px 50px #292D2B24;overflow:hidden;font:14px Arial;box-sizing:border-box}
    #skyline-ai-panel.open{display:flex;flex-direction:column}
    #skyline-ai-head{background:#087A55;color:white;padding:14px;display:flex;justify-content:space-between;align-items:center;flex:0 0 auto}
    #skyline-ai-head b{color:#C5A66A}
    #skyline-ai-log{padding:12px;overflow:auto;flex:1 1 auto;min-height:0;background:#F8F7F2}
    #skyline-ai-log p{white-space:pre-wrap;overflow-wrap:anywhere;background:white;border:1px solid #D7DDDA;border-radius:9px;padding:10px;line-height:1.5;margin:0 0 9px}
    #skyline-ai-log .me{background:#D7DDDA}
    #skyline-ai-form{display:flex;padding:10px;gap:8px;flex:0 0 auto;border-top:1px solid #D7DDDA}
    #skyline-ai-input{min-width:0;flex:1;padding:10px;border:1px solid #D7DDDA;border-radius:8px}
    #skyline-ai-form button{background:#087A55;border:0;border-radius:8px;padding:0 14px;font-weight:bold}
    #skyline-ai-form button:disabled{opacity:.6}
  `;
  document.head.appendChild(style);

  var launcher = document.createElement("button");
  launcher.id = "skyline-ai-launcher";
  launcher.type = "button";
  launcher.setAttribute("aria-controls", "skyline-ai-panel");
  launcher.setAttribute("aria-expanded", "false");
  launcher.textContent = "✦ Ask SKYLINE AI";
  document.body.appendChild(launcher);

  var panel = document.createElement("section");
  panel.id = "skyline-ai-panel";
  panel.innerHTML = '<div id="skyline-ai-head"><span><b>SKYLINE AI</b><br>General Assistant · Urdu · English</span><button type="button" id="skyline-ai-close" aria-label="Close">×</button></div><div id="skyline-ai-log" aria-live="polite"><p>Assalam-o-Alaikum! I can help with general questions, education, writing, calculations, technology, construction, property and more. Aap kya poochna chahte hain?</p></div><form id="skyline-ai-form"><input id="skyline-ai-input" maxlength="2000" placeholder="Ask anything…" autocomplete="off" required><button type="submit">Send</button></form>';
  document.body.appendChild(panel);

  var log = panel.querySelector("#skyline-ai-log");
  var input = panel.querySelector("#skyline-ai-input");
  var form = panel.querySelector("#skyline-ai-form");
  var send = form.querySelector("button");
  var history = [];

  launcher.onclick = function () { panel.classList.add("open"); launcher.setAttribute("aria-expanded", "true"); input.focus(); };
  panel.querySelector("#skyline-ai-close").onclick = function () { panel.classList.remove("open"); launcher.setAttribute("aria-expanded", "false"); launcher.focus(); };

  function addMessage(text, className) {
    var item = document.createElement("p");
    if (className) item.className = className;
    item.textContent = text;
    log.appendChild(item);
    log.scrollTop = log.scrollHeight;
    return item;
  }

  form.onsubmit = async function (event) {
    event.preventDefault();
    var message = input.value.trim();
    if (!message || send.disabled) return;
    input.value = "";
    addMessage(message, "me");
    var answer = addMessage("Thinking…");
    send.disabled = true;
    input.disabled = true;
    try {
      var nextHistory = history.concat([{ role: "user", text: message }]).slice(-8);
      var controller = new AbortController();
      var timeoutId = window.setTimeout(function () { controller.abort(); }, 35000);
      send.textContent = "Sending…";
      var response = await fetch("https://skyline44000pk-codergithubio-sthd.vercel.app/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: nextHistory }),
        signal: controller.signal
      });
      window.clearTimeout(timeoutId);
      var data = await response.json().catch(function () { return {}; });
      if (!response.ok) throw new Error(data.error || ("Server returned HTTP " + response.status));
      if (!data.reply) throw new Error(data.error || "AI did not return a reply.");
      answer.textContent = data.reply;
      history = nextHistory.concat([{ role: "model", text: data.reply }]).slice(-8);
    } catch (error) {
      answer.textContent = error && error.name === "AbortError"
        ? "Reply mein zyada waqt lag raha hai. Please dobara try karein. WhatsApp support: +92313-9826270"
        : "Sorry, reply nahi aa saka. " + (error && error.message ? error.message : "Please try again.") + "\nWhatsApp support: +92313-9826270";
    } finally {
      send.disabled = false;
      send.textContent = "Send";
      input.disabled = false;
      input.focus();
      log.scrollTop = log.scrollHeight;
    }
  };
})();