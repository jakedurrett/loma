/** JotForm embeds: every form on the site is a JotForm, linked from the CMS. */

const JOTFORM = /^https:\/\/([a-z0-9-]+\.)*jotform\.com\//i;

/** The link, if it points at JotForm; anything else is refused so the CMS can't frame other sites. */
export const jotformUrl = (url?: string | null) => (url && JOTFORM.test(url) ? url : undefined);

/** The form's numeric id, which JotForm's resize handler uses to find the iframe. */
export const jotformId = (url: string) => url.match(/\/(\d{6,})(?:[/?#]|$)/)?.[1];

interface Block {
	_type: string;
	children?: { text?: string; marks?: string[] }[];
	markDefs?: { _key: string; _type: string; href?: string }[];
}

/**
 * A rich-text paragraph that is nothing but one JotForm link becomes the form itself.
 * The link text names the form (the iframe's title).
 */
export function formLink(block: Block): { url: string; name: string } | undefined {
	if (block._type !== "block" || block.markDefs?.length !== 1) return;
	const [def] = block.markDefs;
	const text = block.children?.map((c) => c.text ?? "").join("").trim();
	const url = def._type === "link" ? jotformUrl(def.href) : undefined;
	const whole = block.children?.every((c) => !c.text?.trim() || c.marks?.includes(def._key));
	return url && text && whole ? { url, name: text } : undefined;
}
