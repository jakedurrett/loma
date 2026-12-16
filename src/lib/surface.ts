/** Maps the CMS "Background" select to a surface class. Cream is the page itself. */
const surfaces: Record<string, string> = { Paper: "on-paper", Green: "on-green", Mustard: "on-mustard" };

export function band(background?: string) {
	const surface = background ? surfaces[background] : undefined;
	return surface ? ["band", surface] : [];
}

/** Maps the CMS "Space below" select to a rhythm class. "Section" is the default rhythm. */
export function space(value?: string) {
	return value && value !== "Section" ? `gap-${value.toLowerCase().replace(" ", "-")}` : undefined;
}

export const tint: Record<string, string> = {
	White: "var(--white)",
	Mustard: "var(--tint-mustard)",
	Lake: "var(--tint-lake)",
	Sage: "var(--tint-sage)",
	Paper: "var(--paper)",
	Green: "var(--green)",
};

export const solid: Record<string, string> = { ...tint, Lake: "var(--lake)", Sage: "var(--tint-sage)", Mustard: "var(--mustard)" };
