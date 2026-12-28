// 找到網頁上顯示句子的地方和按鈕
const cheerText = document.getElementById("cheer-text");
const cheerButton = document.getElementById("cheer-button");

let current = 0; // 現在顯示第幾句（電腦從 0 開始數）

function showCheer() {
  cheerText.textContent = cheers[current];
}

// 每按一下就換下一句，最後一句之後回到第一句
cheerButton.addEventListener("click", () => {
  current = (current + 1) % cheers.length;
  showCheer();
});

showCheer();
