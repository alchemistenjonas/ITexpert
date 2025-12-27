document.addEventListener("DOMContentLoaded", () => {
  const statusEl = document.getElementById("status");
  const btnEn = document.getElementById("btnEn");
  const btnZh = document.getElementById("btnZh");

  const messages = {
    en: [
      "Didn't think you'd check my link bebe, yay! :')",
      "Because of that you deserve my appreciation!",
      "Just tell me you saw it and see what happens!",
      "I just want you to know...",
      "You are my princess",
      "And",
      "UGLY"
    ],
    zh: [
      "沒想到你真的會點進來欸寶貝～好可愛 🥹",
      "因為這樣，你值得我好好寵一下 💕",
      "快跟我說你有看到～然後繼續點 😏",
      "我其實只是想跟你說一件事…",
      "你是我的小公主 👑",
      "然後呢……",
      "騙你的啦 😆 你超可愛的"
    ]
  };

  let lang = null;
  let step = 0;
  let timer = null;
  let locked = false;

  function showMessage() {
    if (locked) return;

    const msgList = messages[lang];
    statusEl.textContent = msgList[step];
    locked = true;

    // Final message stays forever
    if (step === msgList.length - 1) return;

    timer = setTimeout(() => {
      statusEl.textContent = "";
      step++;
      locked = false;
    }, 5000);
  }

  function startLanguage(chosenLang) {
    lang = chosenLang;
    step = 0;
    statusEl.textContent = "";

    // Remove the other button
    if (lang === "en") btnZh.remove();
    if (lang === "zh") btnEn.remove();

    showMessage();
  }

  btnEn.addEventListener("click", () => {
    if (!lang) startLanguage("en");
    else showMessage();
  });

  btnZh.addEventListener("click", () => {
    if (!lang) startLanguage("zh");
    else showMessage();
  });
});
