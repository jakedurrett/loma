/** Public URL for a file field (PDFs), matching how EmDash resolves stored media. */
export function fileUrl(
	file: { id: string; url?: string; src?: string; meta?: Record<string, unknown> } | null | undefined,
	resolve?: (storageKey: string) => string,
): string | undefined {
	if (!file) return undefined;
	const key = typeof file.meta?.storageKey === "string" ? file.meta.storageKey : undefined;
	if (key) return resolve ? resolve(key) : `/_emdash/api/media/file/${key}`;
	return file.url ?? file.src ?? `/_emdash/api/media/file/${file.id}`;
}

/** The CMS "Photo shape" select, as a CSS aspect ratio. "Original" keeps the photo's own. */
export function ratio(shape?: string): string | undefined {
	const match = shape?.match(/(\d+):(\d+)/);
	return match ? `${match[1]} / ${match[2]}` : undefined;
}
