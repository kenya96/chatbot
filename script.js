function hello() {
  console.log("こんにちは！");
}
hello();
hello();
hello();
const btn = document.getElementById("mode-btn");
const modeText = document.getElementById("mode-text");

btn.addEventListener("click", () => {
  modeText.style.color = "white";
  // 1. もし今の文字が「ことちん」だったら
  if (modeText.textContent === "ことちん") {
    document.body.style.backgroundColor = "pink";
    modeText.style.fontSize = "20px";
    modeText.textContent = "ゴールデンカムイ"; // 次のターゲットへ
  }
  // 2. そうではなく、もし「ゴールデンカムイ」だったら
  else if (modeText.textContent === "ゴールデンカムイ") {
    document.body.style.backgroundColor = "gold";
    modeText.style.fontSize = "100px";
    modeText.textContent = "森林モード"; // さらに次のターゲットへ
  }
  //3. そうでなく、もし「森林モード」だったら
  else if (modeText.textContent === "森林モード") {
    document.body.style.backgroundColor = "blue";
    modeText.style.fontSize = "200px";
    modeText.textContent = "けんやだいとう"; // さらに次のターゲットへ
  } else if (modeText.textContent === "けんやだいとう") {
    document.body.style.backgroundColor = "red";
    modeText.style.fontSize = "50px";
    modeText.textContent = "ワサビ";
  }
  // 最後：それ以外なら最初に戻る
  else {
    document.body.style.backgroundColor = "green";
    modeText.style.fontSize = "50px";
    modeText.textContent = "ことちん";
  }
});
