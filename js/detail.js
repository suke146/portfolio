import { works } from "./works.js";

const params = new URLSearchParams(location.search);
const workId = params.get("id");
const work = works.find((item) => item.id === workId);

const title = document.querySelector("#work-title");
const meta = document.querySelector("#work-meta");
const content = document.querySelector("#work-content");

if (work) {
    document.title = `${work.title}｜就活ポートフォリオ`;
    title.textContent = work.title;
    meta.textContent = work.meta;
    // 制作期間が【 】の仮の文のときは出さない
    if (work.period && !work.period.startsWith("【")) {
        document.querySelector("#work-period").textContent = `制作期間：${work.period}`;
    }

    // 画像（あるときだけ）
    if (work.image) {
        const figure = document.querySelector("#work-figure");
        const img = figure.querySelector("img");
        img.src = work.image;
        img.alt = work.imageAlt;
        figure.hidden = false;
    }

    document.querySelector("#work-overview").textContent = work.overview;
    document.querySelector("#work-role").textContent = work.roleDetail;
    document.querySelector("#work-effort").textContent = work.effort;

    // 使用技術がまだなく、代わりの文（techNote）があればそれを表示する
    if (work.technologies.length === 0 && work.techNote) {
        const note = document.createElement("p");
        note.textContent = work.techNote;
        document.querySelector("#work-stack").replaceWith(note);
    }

    // 使用技術：役割（techRoles）が書いてあれば「技術名：役割」の一覧、なければバッジで表示
    const stack = document.querySelector("#work-stack");
    if (work.techRoles) {
        const roles = document.createElement("dl");
        roles.className = "tech-roles";
        for (const tech of work.technologies) {
            const row = document.createElement("div");
            const name = document.createElement("dt");
            name.className = "badge";
            name.textContent = tech;
            const role = document.createElement("dd");
            role.textContent = work.techRoles[tech] || "";
            row.append(name, role);
            roles.append(row);
        }
        stack.replaceWith(roles);
    } else {
        for (const tech of work.technologies) {
            const li = document.createElement("li");
            li.className = "badge";
            li.textContent = tech;
            stack.append(li);
        }
    }

    // デモへのリンク（あるときだけ）
    if (work.demoUrl) {
        const link = document.createElement("a");
        link.href = work.demoUrl;
        link.textContent = "デモを見る";
        link.target = "_blank";
        link.rel = "noopener";
        link.className = "demo-link";
        document.querySelector("#demo-link").append(link);
    }

    content.hidden = false;
} else {
    title.textContent = "作品が見つかりません";
    meta.textContent = "作品一覧に戻って、作品を選んでください。";
}
