"use strict";

for (const cta of document.querySelectorAll(".cta")) {
    let touchEnd;
    cta.addEventListener("pointerenter", (e) => {
        const rect = cta.getBoundingClientRect();
        cta.style.setProperty("--x", e.clientX - rect.left - cta.clientLeft + "px");
        cta.style.setProperty("--y", e.clientY - rect.top - cta.clientTop + "px");
    });
    cta.addEventListener("focus", () => {
        if (cta.matches(":focus-visible")) {
            cta.style.removeProperty("--x");
            cta.style.removeProperty("--y");
        }
    });
    cta.addEventListener("pointerdown", (e) => {
        if (e.pointerType === "mouse") return;
        clearTimeout(touchEnd);
        cta.classList.add("touch");
        touchEnd = setTimeout(() => cta.classList.remove("touch"), 1100);
    });
}
const $ = (q) => document.querySelector(q);

for (const menu of document.querySelectorAll("header details")) {
    document.addEventListener("click", (event) => {
        if (!menu.contains(event.target) || event.target.closest("a")) menu.open = false;
    });
    menu.addEventListener("focusout", (event) => {
        if (event.relatedTarget && !menu.contains(event.relatedTarget)) menu.open = false;
    });
    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && menu.open) {
            menu.open = false;
            menu.querySelector("summary").focus();
        }
    });
}

const picker = $(".theme-picker");
const trigger = picker.querySelector("summary");
const themes = picker.querySelectorAll("button");
function syncThemePicker() {
    for (const option of themes) {
        const selected = option.value === document.documentElement.dataset.preference;
        option.setAttribute("aria-pressed", String(selected));
        if (selected) {
            trigger.replaceChildren(option.querySelector("svg").cloneNode(true));
            trigger.title = "Theme: " + option.textContent.trim();
            trigger.setAttribute("aria-label", trigger.title);
        }
    }
}
syncThemePicker();
systemTheme.addEventListener("change", () => {
    if (document.documentElement.dataset.preference === "system") applyTheme("system");
});
for (const option of themes) {
    option.addEventListener("click", () => {
        applyTheme(option.value);
        syncThemePicker();
        picker.open = false;
        trigger.focus({ preventScroll: true });
        try {
            localStorage.setItem("theme", option.value);
        } catch {}
    });
}
const header = $("header");

function updateHeader() {
    header.classList.toggle("floating", scrollY > 16);
}
addEventListener("scroll", updateHeader, { passive: true });
addEventListener("resize", updateHeader);
updateHeader();

const nav = $("#contents");
if (nav) {
    const sidebar = nav.parentElement;
    const menu = $(".mobile-menu");
    const sections = menu.querySelector(".menu-sections");
    const compact = matchMedia("(max-width: 860px)");
    function placeNavigation() {
        menu.open = false;
        if (compact.matches) sections.replaceWith(nav);
        else {
            if (menu.contains(nav)) nav.replaceWith(sections);
            sidebar.append(nav);
        }
    }
    placeNavigation();
    compact.addEventListener("change", placeNavigation);

    const links = [...nav.querySelectorAll(".table-of-contents a")];
    const headings = links.map((link) => document.getElementById(decodeURIComponent(link.hash.slice(1))));
    let active;
    function trackHeading() {
        let index = -1;
        for (const [i, heading] of headings.entries()) {
            if (!heading) continue;
            if (heading.getBoundingClientRect().top > 130) break;
            index = i;
        }
        const link = links[index] || nav.querySelector('[aria-current="page"]');
        if (!link || active === link) return;
        active?.removeAttribute("data-active");
        active = link;
        active.dataset.active = "";
        if (!compact.matches) {
            const box = nav.getBoundingClientRect();
            const row = link.getBoundingClientRect();
            if (row.top < box.top || row.bottom > box.bottom) nav.scrollTop += row.top - box.top - box.height / 3;
        }
    }
    menu.addEventListener("toggle", () => {
        if (menu.open && active) {
            const panel = nav.parentElement;
            panel.scrollTop +=
                active.getBoundingClientRect().top - panel.getBoundingClientRect().top - panel.clientHeight / 3;
        }
    });
    addEventListener("scroll", trackHeading, { passive: true });
    addEventListener("load", trackHeading);
    trackHeading();
}
