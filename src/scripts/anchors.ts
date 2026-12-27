/**
 * Links to a section (/enroll#reserve, the price buttons).
 *
 * Left to itself, the browser keeps gliding to the section while forms and photos load, and
 * pulls visitors back there after they have scrolled away. So the glide runs only for links
 * pressed on the page, and the first scroll, tap, click or key ends it and drops the #section
 * from the address.
 */
const root = document.documentElement;

// Forms above the section can still change height after a visitor lands on it. Stay with the
// section until they scroll, by any means, or touch the page.
const target = location.hash ? document.getElementById(decodeURIComponent(location.hash.slice(1))) : null;
let landed = -1;
const settle = new ResizeObserver(() => {
	if (landed >= 0 && Math.abs(scrollY - landed) > 1) return settle.disconnect();
	target?.scrollIntoView({ behavior: "instant" });
	landed = scrollY;
});
if (target) settle.observe(document.body);

const release = () => {
	settle.disconnect();
	if (root.classList.contains("glide")) {
		root.classList.remove("glide");
		scrollTo({ top: scrollY, behavior: "instant" });
	}
	if (location.hash) history.replaceState(history.state, "", location.pathname + location.search);
};
for (const input of ["wheel", "touchstart", "pointerdown", "keydown"]) addEventListener(input, release, { passive: true, capture: true });

document.addEventListener("click", (e) => {
	const link = (e.target as Element).closest<HTMLAnchorElement>("a[href*='#']");
	if (link && link.pathname === location.pathname && link.hash) root.classList.add("glide");
});

export {};
