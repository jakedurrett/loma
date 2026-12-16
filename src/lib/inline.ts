/**
 * Inline formatting for plain-text CMS fields inside repeaters, which can't hold
 * Portable Text: **bold**, *italic*, [label](url), blank lines between paragraphs.
 * Escapes HTML first, so editors can't inject markup.
 */
const escape = (s: string) =>
	s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

const safeHref = (href: string) => (/^(https?:|mailto:|tel:|\/|#)/i.test(href) ? href : "#");

export function inline(text = ""): string {
	return escape(text)
		.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, label, href) => `<a href="${safeHref(href)}">${label}</a>`)
		.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
		.replace(/\*(.+?)\*/g, "<em>$1</em>")
		.replace(/\n/g, "<br>");
}

export function paragraphs(text = ""): string {
	return text
		.split(/\n\s*\n/)
		.filter((p) => p.trim())
		.map((p) => `<p>${inline(p.trim())}</p>`)
		.join("");
}
