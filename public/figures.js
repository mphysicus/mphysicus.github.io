/*
 * Click-to-enlarge for figures inside project pages and posts (styles in figures.css).
 * Click an image, or press Enter on it, to enlarge it; click anywhere or press Esc to close.
 *
 * Load it right after a Markdown file's frontmatter, keeping the data-astro-rerun attribute:
 *   <script src="/figures.js" defer data-astro-rerun></script>
 * The theme switches pages without a full reload and normally runs a script only on the first
 * page that has it; data-astro-rerun makes it run on every such page. Each run sets up only the
 * images of the current page, and the Esc key handler is added only once.
 */
(() => {
	const OVERLAY_ID = "figure-lightbox";

	function close() {
		document.getElementById(OVERLAY_ID)?.classList.remove("is-open");
	}

	function getOverlay() {
		let overlay = document.getElementById(OVERLAY_ID);
		if (!overlay) {
			overlay = document.createElement("div");
			overlay.id = OVERLAY_ID;
			overlay.className = "figure-lightbox";
			overlay.setAttribute("aria-hidden", "true");
			overlay.append(document.createElement("img"));
			overlay.addEventListener("click", close);
			document.body.append(overlay);
		}
		return overlay;
	}

	function open(image) {
		const overlay = getOverlay();
		const enlarged = overlay.querySelector("img");
		enlarged.src = image.currentSrc || image.src;
		enlarged.alt = image.alt;
		overlay.classList.add("is-open");
	}

	for (const image of document.querySelectorAll(".prose figure img")) {
		if ("lightbox" in image.dataset) continue;
		image.dataset.lightbox = "";
		image.tabIndex = 0;
		image.setAttribute("role", "button");
		image.addEventListener("click", () => open(image));
		image.addEventListener("keydown", (event) => {
			if (event.key === "Enter" || event.key === " ") {
				event.preventDefault();
				open(image);
			}
		});
	}

	if (!window.__figureLightboxKeys) {
		window.__figureLightboxKeys = true;
		document.addEventListener("keydown", (event) => {
			if (event.key === "Escape") close();
		});
	}
})();
