import { skillGroups } from "./skills.js";
import { works } from "./works.js";

const levelText = {
    3: "人に説明できる",
    2: "問題なく扱える",
    1: "参考のものがあれば使える",
    0: "現在勉強中",
};

const area = document.querySelector("#skill-groups");

for (const group of skillGroups) {
    // レベルを入れたスキルだけを表示する（null は候補なので出さない）
    // レベルの高い順に並べる（同じレベルは skills.js に書いた順のまま）
    const shownSkills = group.skills
        .filter((skill) => skill.level !== null && skill.level !== undefined)
        .sort((a, b) => b.level - a.level);
    if (shownSkills.length === 0) continue;

    const section = document.createElement("section");
    section.className = "top-section";

    const heading = document.createElement("h2");
    heading.textContent = group.name;

    const list = document.createElement("ul");
    list.className = "skill-table";

    for (const skill of shownSkills) {
        const li = document.createElement("li");

        // スキル名を押すと、そのスキルの詳しいページ（skill.html）を開く
        const name = document.createElement("a");
        name.className = "skill-name";
        name.href = `./skill.html?name=${encodeURIComponent(skill.name)}`;
        name.textContent = skill.name;

        const level = document.createElement("span");
        level.className = "skill-level";
        const meter = document.createElement("span");
        meter.className = "level";
        // 0 も「現在勉強中」として表示するので、null（未設定）かどうかで判定する
        if (skill.level !== null && skill.level !== undefined) {
            meter.dataset.level = skill.level;
            level.append(meter, levelText[skill.level]);
        } else {
            level.append(meter, "【レベル未設定】");
        }

        // 根拠：資格のメモと、その技術を使った作品
        const detail = document.createElement("span");
        detail.className = "skill-detail";
        const usedIn = works.filter((work) => work.technologies.includes(skill.name));
        if (skill.note) {
            detail.append(skill.note);
        }
        usedIn.forEach((work, index) => {
            if (skill.note || index > 0) detail.append("、");
            const link = document.createElement("a");
            link.href = `./works/work.html?id=${work.id}`;
            link.textContent = work.title;
            detail.append(link);
        });

        li.append(name, level, detail);
        list.append(li);
    }

    section.append(heading, list);
    area.append(section);
}
