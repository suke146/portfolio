import { skillGroups } from "./skills.js";
import { works } from "./works.js";

const levelText = {
    3: "人に説明できる",
    2: "問題なく扱える",
    1: "参考のものがあれば使える",
    0: "現在勉強中",
};

// URL の ?name=HTML から、表示するスキルを探す
const params = new URLSearchParams(location.search);
const skillName = params.get("name");

let skill = null;
let groupName = "";
for (const group of skillGroups) {
    const found = group.skills.find((item) => item.name === skillName);
    if (found) {
        skill = found;
        groupName = group.name;
        break;
    }
}

const title = document.querySelector("#skill-title");
const meta = document.querySelector("#skill-meta");

if (skill) {
    document.title = `${skill.name}｜就活ポートフォリオ`;
    title.textContent = skill.name;

    // 分野・レベル・資格などの根拠
    const group = document.createElement("span");
    group.textContent = groupName;
    meta.append(group);

    if (skill.level !== null && skill.level !== undefined) {
        const level = document.createElement("span");
        level.className = "skill-level";
        const meter = document.createElement("span");
        meter.className = "level";
        meter.dataset.level = skill.level;
        level.append(meter, levelText[skill.level]);
        meta.append(level);
    }

    if (skill.note) {
        const note = document.createElement("span");
        note.textContent = skill.note;
        meta.append(note);
    }

    document.querySelector("#skill-description").textContent = skill.description || "";

    // 使用した作品：works.js の technologies にこのスキル名が入っている作品
    const list = document.querySelector("#skill-works");
    const usedIn = works.filter((work) => work.technologies.includes(skill.name));

    if (usedIn.length === 0) {
        const empty = document.createElement("p");
        empty.className = "empty-note";
        empty.textContent = "このスキルを使った作品は、まだ載せていません。";
        list.replaceWith(empty);
    }

    for (const work of usedIn) {
        const li = document.createElement("li");

        const workMeta = document.createElement("p");
        workMeta.className = "skill-work-meta";
        workMeta.textContent = work.meta;

        const heading = document.createElement("h3");
        const link = document.createElement("a");
        link.href = `./works/work.html?id=${work.id}`;
        link.textContent = work.title;
        heading.append(link);

        const description = document.createElement("p");
        description.textContent = work.description;

        li.append(workMeta, heading, description);
        list.append(li);
    }

    document.querySelector("#skill-content").hidden = false;
} else {
    title.textContent = "スキルが見つかりません";
    meta.textContent = "スキル一覧に戻って、スキルを選んでください。";
}
