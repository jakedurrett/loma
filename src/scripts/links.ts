/**
 * Links that leave the site, and files such as PDFs, open in a new tab, wherever they are
 * written in the CMS. Screen readers hear the hint from the hidden #new-tab line in Base.astro.
 */
for (const link of document.querySelectorAll<HTMLAnchorElement>("a[href]")) {
	const leaves = /^https?:$/.test(link.protocol) && link.origin !== location.origin;
	if (!leaves && !link.pathname.startsWith("/_emdash/api/media/file/")) continue;
	link.target = "_blank";
	link.relList.add("noopener");
	if (!/new tab/i.test(link.textContent ?? "")) link.setAttribute("aria-describedby", "new-tab");
}

export {};
