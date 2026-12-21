import { describe, expect, it } from "vitest";
import { inlineLinkParts } from "../src/lib/inline-links";

describe("inline links", () => {
	it("keeps plain text as a single part", () => {
		expect(inlineLinkParts("No links here.")).toEqual([{ text: "No links here." }]);
	});

	it("splits external and internal links from surrounding text", () => {
		expect(
			inlineLinkParts("Use [BasicSync](https://example.org/app) or see [ROPE](/projects/rope)."),
		).toEqual([
			{ text: "Use " },
			{ text: "BasicSync", href: "https://example.org/app", external: true },
			{ text: " or see " },
			{ text: "ROPE", href: "/projects/rope", external: false },
			{ text: "." },
		]);
	});

	it("leaves unsupported link targets as plain text", () => {
		expect(inlineLinkParts("[mail](mailto:me@example.org)")).toEqual([
			{ text: "[mail](mailto:me@example.org)" },
		]);
	});
});
