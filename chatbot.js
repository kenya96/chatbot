function getReply(message) {
  if (message.includes("営業時間")) {
    return "営業時間は9時〜20時です。";
  } else if (message.includes("場所") || message.includes("どこ")) {
    return "渋谷駅から徒歩5分です。";
  } else if (message.includes("予約")) {
    return "予約はお電話（03-1234-5678）にてお願いします。";
  } else if (message.includes("値段") || message.includes("料金")) {
    return "ランチは1000円〜、ディナーは3000円〜です。";
  } else {
    return "すみません、わかりませんでした。お電話でお問い合わせください。";
  }
}

function sendMessage() {
  const input = document.getElementById("user-input");
  const chatBox = document.getElementById("chat-box");
  const userMessage = input.value.trim();

  if (userMessage === "") return;

  // ユーザーのメッセージを表示
  chatBox.innerHTML += `<div class="message user">${userMessage}</div>`;

  // ボットの返答を表示
  const reply = getReply(userMessage);
  chatBox.innerHTML += `<div class="message bot">${reply}</div>`;

  // 入力欄をリセット
  input.value = "";

  // 一番下までスクロール
  chatBox.scrollTop = chatBox.scrollHeight;
}

// Enterキーでも送信できるようにする
document.getElementById("user-input").addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    sendMessage();
  }
});
