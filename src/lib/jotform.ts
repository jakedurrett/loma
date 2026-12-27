/** JotForm embeds: every form on the site is a JotForm, linked from the CMS. */

const JOTFORM = /^https:\/\/([a-z0-9-]+\.)*jotform\.com\//i;

/** The link, if it points at JotForm; anything else is refused so the CMS can't frame other sites. */
export const jotformUrl = (url?: string | null) => (url && JOTFORM.test(url) ? url : undefined);

/** The form's numeric id, which JotForm's resize handler uses to find the iframe. */
export const jotformId = (url: string) => url.match(/\/(\d{6,})(?:[/?#]|$)/)?.[1];

/** Adds answers to a form's link, by JotForm field name. JotForm wants spaces as %20, not +. */
export function prefill(url: string, params: Record<string, string> = {}): string {
	const next = new URL(url);
	for (const [field, answer] of Object.entries(params)) next.searchParams.set(field, answer);
	next.search = next.search.replace(/\+/g, "%20");
	return next.href;
}

interface Block {
	_type: string;
	children?: { text?: string; marks?: string[] }[];
	markDefs?: { _key: string; _type: string; href?: string }[];
}

/**
 * A rich-text paragraph that is nothing but a JotForm link (or a pasted JotForm address)
 * becomes the form itself. Linked text names the form (the iframe's title).
 */
export function formLink(block: Block, fallbackName = "Form"): { url: string; name: string } | undefined {
	if (block._type !== "block") return;
	const text = block.children?.map((c) => c.text ?? "").join("").trim() ?? "";
	const defs = block.markDefs ?? [];
	if (defs.length === 0) {
		const url = jotformUrl(text);
		return url && !/\s/.test(text) ? { url, name: fallbackName } : undefined;
	}
	if (defs.length !== 1) return;
	const [def] = defs;
	const url = def._type === "link" ? jotformUrl(def.href) : undefined;
	const whole = block.children?.every((c) => !c.text?.trim() || c.marks?.includes(def._key));
	return url && text && whole ? { url, name: text } : undefined;
}
