import { works } from "./works.js";

const list = document.querySelector("#works-list");
const template = document.querySelector("#work-card-template");

for (const work of works) {
    const card = template.content.cloneNode(true);

    const link = card.querySelector(".work-link");
    link.textContent = work.title;
    link.href = `./works/work.html?id=${work.id}`;

    card.querySelector(".work-description").textContent = work.description;
    card.querySelector(".work-role").textContent = work.role;
    // 制作期間が【 】の仮の文のときは、その行ごと出さない
    if (work.period && !work.period.startsWith("【")) {
        card.querySelector(".work-period").textContent = work.period;
    } else {
        card.querySelector(".work-period").parentElement.remove();
    }

    list.append(card);
}