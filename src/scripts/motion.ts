/**
 * Scroll reveals.
 *
 * A page's opening block (marked `data-intro`) plays its own load sequence in CSS. Every block
 * after it, and any part of the intro marked `data-later` once the layout stacks, is split here into reading units (headings, paragraphs, photos, table rows, cards)
 * that fade up as they enter the viewport. Units that arrive together play in story order:
 * block by block, the headline first, then the picture, then the words.
 *
 * Runs only when the inline script in <head> added `motion` (motion allowed, observer
 * supported). Until it adds `motion-ready`, global.css keeps those blocks hidden, so nothing
 * flashes, and a CSS fallback shows them anyway if this script never runs.
 */
const UNITS = "h2, h3, p, li, figure, img, hr, caption, tr, details, dl > div, .rt > *, .cta, .callout, .tabs, .zones, .bar, .link";
const MEDIA = "figure:not(.quote), img";
// Embedded frames (JotForm, video) are left out: third-party scripts manage them, and a hidden
// frame must never wait on us to show.
const STEP = 90; // ms between units that arrive together
const MAX_STEPS = 8; // a long batch never waits more than STEP * MAX_STEPS
const AFTER_INTRO = 500; // units already on screen at load wait for the intro to open
const STACKED = "(max-width: 1023px)";

const root = document.documentElement;

if (root.classList.contains("motion")) {
	const order = new Map<Element, number>();
	const rank = (el: Element) => (el.matches("h2, h3") ? 0 : el.matches(MEDIA) ? 1 : 2);

	const scenes = matchMedia(STACKED).matches ? "main > :not([data-intro]), [data-intro] [data-later]" : "main > :not([data-intro])";
	for (const block of document.querySelectorAll(scenes)) {
		for (const el of block.querySelectorAll<HTMLElement>(UNITS)) {
			// Keep only the outermost unit: a card animates as one, not its heading and text again.
			const outer = el.parentElement?.closest(UNITS);
			if ((outer && block.contains(outer)) || el.closest(".sr-only")) continue;
			el.dataset.reveal = el.matches(MEDIA) ? "media" : el.matches("hr") ? "line" : "";
			order.set(el, order.size + 1);
		}
	}

	const block = new Map([...order.keys()].map((el) => [el, el.closest("main > *")]));
	const blocks = [...document.querySelectorAll("main > *")];
	const show = (el: Element, delay: number) => {
		(el as HTMLElement).style.setProperty("--delay", `${delay}ms`);
		el.classList.add("is-in");
		observer.unobserve(el);
	};

	let first = true;
	const observer = new IntersectionObserver(
		(entries) => {
			const offset = first ? AFTER_INTRO : 0;
			first = false;
			entries
				.filter((e) => e.isIntersecting)
				.map((e) => e.target)
				.sort((a, b) => blocks.indexOf(block.get(a)!) - blocks.indexOf(block.get(b)!) || rank(a) - rank(b) || order.get(a)! - order.get(b)!)
				.forEach((el, i) => show(el, offset + Math.min(i, MAX_STEPS) * STEP));
		},
		{ rootMargin: "0px 0px -8% 0px" },
	);
	for (const el of order.keys()) observer.observe(el);

	// Keyboard users never land on something still hidden.
	document.addEventListener("focusin", (e) => {
		const unit = (e.target as Element).closest("[data-reveal]:not(.is-in)");
		if (unit) show(unit, 0);
	});

	root.classList.add("motion-ready");
}
