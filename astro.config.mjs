import cloudflare from "@astrojs/cloudflare";
import { cacheCloudflare } from "@astrojs/cloudflare/cache";
import react from "@astrojs/react";
import { d1, r2 } from "@emdash-cms/cloudflare";
import { defineConfig, fontProviders } from "astro/config";
import emdash from "emdash/astro";

const page = { maxAge: 600, swr: 60 };
const font = (name, cssVariable, weights, styles = ["normal"]) => ({
	provider: fontProviders.fontsource(),
	name,
	cssVariable,
	weights,
	styles,
	subsets: ["latin"],
	fallbacks: [cssVariable === "--font-ui" ? "sans-serif" : cssVariable === "--font-mono" ? "monospace" : "serif"],
});

export default defineConfig({
	output: "server",
	adapter: cloudflare(),
	image: {
		layout: "constrained",
		responsiveStyles: true,
	},
	fonts: [
		font("Newsreader", "--font-display", [400, 500]),
		font("Source Serif 4", "--font-body", [400, 600], ["normal", "italic"]),
		font("Outfit", "--font-ui", [400, 500, 600]),
		font("Courier Prime", "--font-mono", [400]),
	],
	cache: { provider: cacheCloudflare() },
	routeRules: { "/": page, "/[slug]": page },
	integrations: [
		react(),
		emdash({
			database: d1({ binding: "DB", session: "auto", coalesce: true }),
			storage: r2({ binding: "MEDIA" }),
		}),
	],
	devToolbar: { enabled: false },
});
