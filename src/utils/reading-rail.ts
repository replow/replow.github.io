// Both copies persist across Swup navigation. Article-specific contents travel with the article.
const rails = Array.from(
	document.querySelectorAll<HTMLElement>(".reading-rail"),
);
function part(container: HTMLElement, selector: string) {
	const element = container.querySelector<HTMLElement>(selector);
	if (!element) throw new Error(`Missing rail component ${selector}`);
	return element;
}
function select(rail: HTMLElement, key: string) {
	for (const button of rail.querySelectorAll<HTMLButtonElement>("[data-panel]"))
		button.setAttribute("aria-pressed", String(button.dataset.panel === key));
	for (const pane of rail.querySelectorAll<HTMLElement>("[data-pane]"))
		pane.hidden = pane.dataset.pane !== key;
	rail.querySelector(".rail-scroll")?.scrollTo(0, 0);
}

function calendar(section: HTMLElement) {
	const posts = JSON.parse(section.dataset.dates || "[]") as [
		string,
		string,
		string,
	][];
	const month = new Date();
	month.setDate(1);
	const days = part(section, ".rail-days");
	const matches = part(section, ".rail-day-posts");
	function draw() {
		const y = month.getFullYear();
		const m = month.getMonth();
		part(section, "h3 span").textContent = `${y} 年 ${m + 1} 月`;
		matches.replaceChildren();
		days.replaceChildren();
		for (const char of "日一二三四五六") {
			const span = document.createElement("small");
			span.textContent = char;
			days.append(span);
		}
		for (let i = 1; i <= new Date(y, m + 1, 0).getDate(); i++) {
			const stamp = `${y}-${String(m + 1).padStart(2, "0")}-${String(i).padStart(2, "0")}`;
			const list = posts.filter(([day]) => day === stamp);
			const item = document.createElement(list.length ? "button" : "span");
			item.textContent = String(i);
			if (i === 1) item.style.gridColumnStart = String(month.getDay() + 1);
			if (list.length) {
				item.title = `${stamp} · ${list.length} 篇文章`;
				item.setAttribute("aria-label", item.title);
				item.onclick = () => {
					matches.replaceChildren();
					for (const [, path, title] of list) {
						const link = document.createElement("a");
						link.href = path;
						link.textContent = title;
						matches.append(link);
					}
				};
			}
			days.append(item);
		}
	}
	section.querySelectorAll("button").forEach((button, index) => {
		button.onclick = () => {
			month.setMonth(month.getMonth() + (index ? 1 : -1));
			draw();
		};
	});
	draw();
}
for (const rail of rails) {
	const avatar = rail.querySelector(".rail-avatar");
	const greet = () => {
		const hour = new Date().getHours();
		const bubble = avatar?.querySelector("span");
		if (bubble)
			bubble.textContent =
				hour < 5
					? "夜深了，早点休息"
					: hour < 12
						? "早上好"
						: hour < 18
							? "下午好"
							: "晚上好";
	};
	avatar?.addEventListener("pointerenter", greet);
	avatar?.addEventListener("focus", greet);
	for (const button of rail.querySelectorAll<HTMLButtonElement>(
		"[data-panel]",
	)) {
		button.onclick = () => select(rail, button.dataset.panel ?? "info");
	}
	const section = rail.querySelector<HTMLElement>(".rail-calendar");
	if (section) calendar(section);
}

let headings: HTMLElement[] = [];
let active = "";
function refresh() {
	const template =
		document.querySelector<HTMLTemplateElement>("#reading-guide")?.content;
	const outline = template?.querySelector("[data-outline]");
	const chapters = template?.querySelector("[data-chapters]");
	const progress = template?.querySelector("[data-progress]");
	const hasToc = Boolean(outline?.childElementCount);
	active = "";
	headings = Array.from(
		document.querySelectorAll<HTMLElement>(
			"#post-container :is(h1,h2,h3,h4)[id]",
		),
	);
	for (const rail of rails) {
		part(rail, ".rail-tabs").hidden = !hasToc && !chapters;
		part(rail, "[data-panel=toc]").hidden = !hasToc;
		part(rail, "[data-panel=series]").hidden = !chapters;
		for (const [selector, source] of [
			["[data-pane=toc]", outline],
			["[data-pane=series]", chapters],
			[".rail-progress", progress],
		] as const) {
			const target = part(rail, selector);
			target.replaceChildren();
			if (source) target.append(source.cloneNode(true));
		}
		for (const a of rail.querySelectorAll<HTMLAnchorElement>(".rail-nav a")) {
			if (a.pathname === location.pathname && a.origin === location.origin) {
				a.setAttribute("aria-current", "page");
				const group = a.closest("details");
				if (group) group.open = true;
			} else a.removeAttribute("aria-current");
		}
		select(rail, hasToc ? "toc" : chapters ? "series" : "info");
	}
	updateScroll();
}
function updateScroll() {
	document.documentElement.classList.toggle("past-cover-top", scrollY > 58);
	if (!headings.length) return;
	let id = headings[0].id;
	for (const h of headings) {
		if (h.getBoundingClientRect().top > 125) break;
		id = h.id;
	}
	if (active === id) return;
	active = id;
	for (const a of document.querySelectorAll<HTMLAnchorElement>(
		".reading-rail [data-outline] a",
	)) {
		if (a.getAttribute("href") === `#${id}`)
			a.setAttribute("aria-current", "location");
		else a.removeAttribute("aria-current");
	}
}
refresh();
// Swup replaces the main element while leaving both navigation surfaces mounted.
const column = document.getElementById("content-column");
if (column) new MutationObserver(refresh).observe(column, { childList: true });
window.addEventListener("scroll", updateScroll, { passive: true });

export {};
