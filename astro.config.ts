// @ts-check
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import mdx from "@astrojs/mdx";
import UnoCSS from "unocss/vite";
import siteConfig from "./src/side.config";
import { withTrailingSlash } from "./src/lib/site-url";
import { readdirSync, readFileSync } from "node:fs";

// Site addition: keep pages with no content of their own out of the sitemap.
// The Blog and Teaching lists come back automatically once they have a published entry;
// /search never has content of its own. (The Publications page must stay: the theme's
// built-site check requires it in the sitemap.)
function hasPublishedEntries(dir: string): boolean {
	let files: string[] = [];
	try {
		files = readdirSync(new URL(dir, import.meta.url), { recursive: true }) as string[];
	} catch {
		return false;
	}
	return files.some((file) => {
		if (!/\.mdx?$/.test(file)) return false;
		const source = readFileSync(new URL(dir + file, import.meta.url), "utf8");
		const frontmatter = source.match(/^---\r?\n([\s\S]*?)\r?\n---/)?.[1] ?? "";
		return !/^draft:\s*true\s*$/m.test(frontmatter);
	});
}
const sitemapExcludedPaths = [
	"/search/",
	...(hasPublishedEntries("./src/content/posts/") ? [] : ["/posts/"]),
	...(hasPublishedEntries("./src/content/teaching/") ? [] : ["/teaching/"]),
];

export default defineConfig({
	site: withTrailingSlash(siteConfig.siteUrl),
	integrations: [
		sitemap({
			filter: (page) => !sitemapExcludedPaths.includes(new URL(page).pathname),
		}),
		mdx(),
		{
			name: "scholars:social-image",
			hooks: {
				"astro:config:done": ({ logger }) => {
					if (/\.svg(?:[?#]|$)/i.test(siteConfig.ogImage ?? "")) {
						logger.warn(
							`ogImage "${siteConfig.ogImage}" is an SVG, which most social platforms do not display. Use a PNG or JPEG image (1200 × 630 recommended).`,
						);
					}
				},
			},
		},
	],
	vite: {
		build: {
			assetsInlineLimit: 0,
		},
		plugins: [UnoCSS()],
	},
	image: {
		responsiveStyles: true,
	},
	prefetch: {
		prefetchAll: true,
		defaultStrategy: "hover",
	},
});
