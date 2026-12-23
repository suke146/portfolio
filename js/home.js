import { works } from "./works.js";
import { skillGroups } from "./skills.js";

// トップに出す数（ここを変えると表示数が変わる）
const SKILL_COUNT = 8;
const WORK_COUNT = 3;

// 配列をランダムに並べ替える（元の配列はそのまま）
function shuffle(items) {
    const result = [...items];
    for (let i = result.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [result[i], result[j]] = [result[j], result[i]];
    }
    return result;
}

// ---------- スキル：開くたびにランダム ----------
// 候補：レベルが 1 以上のもの（「ツール」の欄は除く）
const skillPool = skillGroups
    .filter((group) => group.name !== "ツール")
    .flatMap((group) => group.skills)
    .filter((skill) => skill.level !== null && skill.level !== undefined && skill.level >= 1);

const skillsList = document.querySelector("#home-skills");
for (const skill of shuffle(skillPool).slice(0, SKILL_COUNT)) {
    const li = document.createElement("li");
    const link = document.createElement("a");
    link.href = `./skill.html?name=${encodeURIComponent(skill.name)}`;
    link.textContent = skill.name;
    li.append(link);
    skillsList.append(li);
}

// ---------- 作品：開くたびにランダム ----------
// 候補：説明を書き終えた作品だけ（description が【 】の仮の文のものは出さない）
const workPool = works.filter((work) => work.description && !work.description.startsWith("【"));

const worksArea = document.querySelector("#home-works");
for (const work of shuffle(workPool).slice(0, WORK_COUNT)) {
    const article = document.createElement("article");
    article.className = "home-work";

    const meta = document.createElement("p");
    meta.className = "home-work-meta";
    // 制作期間が【 】の仮の文のときは出さない
    const period = work.period && !work.period.startsWith("【") ? `　${work.period}` : "";
    meta.textContent = `${work.meta}${period}`;

    const title = document.createElement("h3");
    const link = document.createElement("a");
    link.href = `./works/work.html?id=${work.id}`;
    link.textContent = work.title;
    title.append(link);

    const description = document.createElement("p");
    description.textContent = work.description;

    const stack = document.createElement("ul");
    stack.className = "stack";
    stack.setAttribute("aria-label", "使用技術");
    for (const tech of work.technologies) {
        const li = document.createElement("li");
        li.className = "badge";
        li.textContent = tech;
        stack.append(li);
    }

    article.append(meta, title, description, stack);
    worksArea.append(article);
}
