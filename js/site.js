const UPDATED = "2026-12-24";

const time = document.querySelector("#updated");
if (time) {
    const [y, m, d] = UPDATED.split("-").map(Number);
    time.dateTime = UPDATED;
    time.textContent = `${y}年${m}月${d}日`;
}
