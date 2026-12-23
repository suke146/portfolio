// サイト共通の設定
// 更新したら、この日付だけ書き換えれば全ページの「最終更新」が変わる
const UPDATED = "2026-12-23";

const time = document.querySelector("#updated");
if (time) {
    const [y, m, d] = UPDATED.split("-").map(Number);
    time.dateTime = UPDATED;
    time.textContent = `${y}年${m}月${d}日`;
}
