// Site addition: Markdown-style links in short plain-text fields (about.yml bullets, workbench.yml notes).
// [label](https://...) links to another website and opens in a new tab;
// [label](/projects/...) links to a page on this site. All other text stays plain.

export interface InlinePart {
	text: string;
	href?: string;
	external?: boolean;
}

const linkPattern = /\[([^\]]+)\]\((https?:\/\/[^)\s]+|\/[^)\s]*)\)/g;

export function inlineLinkParts(text: string): InlinePart[] {
	const parts: InlinePart[] = [];
	let last = 0;
	for (const match of text.matchAll(linkPattern)) {
		const start = match.index ?? 0;
		if (start > last) parts.push({ text: text.slice(last, start) });
		parts.push({ text: match[1], href: match[2], external: /^https?:/.test(match[2]) });
		last = start + match[0].length;
	}
	if (last < text.length) parts.push({ text: text.slice(last) });
	return parts;
}
