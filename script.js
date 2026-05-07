window.addEventListener("scroll", function () {
  const header = document.getElementById("header");

  if (window.scrollY < 150) {
    header.classList.remove("scrolled");
  } else {
    header.classList.add("scrolled");
  }
});
function copyToClipboard() {
  // コピーしたい言葉を指定
  const text = "skynetwork-mcbe.net";

  // クリップボードに書き込み
  navigator.clipboard.writeText(text).then(() => {
  });
}