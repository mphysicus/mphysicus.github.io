/**
 * Scholar Pages - primary configuration
 *
 * Start here for identity, profile, links, and page introductions.
 * Publications, CV records, projects, courses, and posts live in src/data
 * and src/content so this file stays quick to scan.
 */
import { defineSiteConfig } from "./src/config/site";

export const siteConfig = defineSiteConfig({
	// Required: the four values most sites should personalize first.
	author: "Prakhar Maurya",
	siteUrl: "https://mphysicus.github.io",
	hero: {
		// No big headline: a single space shows nothing (an empty string would repeat your name).
		headline: " ",
		// The line below the links; it is also the home page description in search results.
		subheadline:
			"Interested in deep learning, and in its applications to astronomy, astrophysics, and other sciences.",
		profileImage: "/profile.jpg",
		profileAlt: "Portrait of Prakhar Maurya",
	},

	// Common profile and discovery settings.
	title: "Prakhar Maurya",
	description:
		"Prakhar Maurya - BS-MS Physics & Data Science student at IISER Pune, working on machine learning for astronomy and astrophysics.",
	keywords: [
		"Prakhar Maurya",
		"IISER Pune",
		"NCRA-TIFR",
		"deep learning",
		"machine learning",
		"astronomy",
		"astrophysics",
		"radio astronomy",
		"self-supervised learning",
		"contrastive learning",
	],
	// Optional social-preview overrides:
	// language: "en",
	// locale: "en_US",
	// ogImage: "/social-card.png", // Prefer a 1200 × 630 raster image.
	// ogImageAlt: "Scholar name - academic portfolio",
	// ogImageWidth: 1200,
	// ogImageHeight: 630,
	affiliations: [
		// With a url, the theme prints "role institution" with no comma, so the role ends in "at".
		{
			role: "Fifth-year BS-MS Student (Physics major, Data Science minor) at",
			institution: "IISER Pune",
			url: "https://www.iiserpune.ac.in/",
		},
		{
			role: "MS Thesis Student at",
			institution: "NCRA-TIFR",
			url: "https://www.ncra.tifr.res.in/",
		},
	],
	researchInterests: [
		"Deep Learning",
		"Astronomy & Astrophysics",
		"Radio Astronomy",
		"Self-Supervised Learning",
		"Multimodal Representation Learning",
	],
	socialLinks: [
		{
			label: "CV",
			href: "/cv.pdf",
			icon: "i-mdi:file-account-outline",
		},
		{
			label: "GitHub",
			href: "https://github.com/mphysicus",
			icon: "i-mdi:github",
		},
		{
			label: "Email",
			href: "mailto:prakhar.maurya@students.iiserpune.ac.in",
			icon: "i-mdi:email-outline",
		},
		{
			label: "Bluesky",
			href: "https://bsky.app/profile/mphysicus.bsky.social",
			icon: "i-mdi:butterfly-outline",
		},
		{
			label: "Hugging Face",
			href: "https://huggingface.co/mphysicus",
			icon: "i-mdi:emoticon-happy-outline",
		},
		{
			label: "Sifa ID",
			href: "https://sifa.id/p/mphysicus.bsky.social",
			icon: "i-mdi:card-account-details-outline",
		},
	],

	// Only link the sections that have content. Add { href: "/researches", label: "Research" }
	// once there are publications, or { href: "/teaching", label: "Teaching" } for courses.
	navLinks: [
		{ href: "/about", label: "About" },
		{ href: "/projects", label: "Projects" },
		{ href: "/posts", label: "Blog" },
		{ href: "/workbench", label: "Workbench" }, // src/pages/workbench/, content in src/data/workbench.yml
		{ href: "/search", label: "Search" }, // src/pages/search.astro, an addition to the theme
	],

	// Footer display: links are hidden by default for a quieter academic layout.
	footer: {
		showProfileLinks: false, // Set true to show the social links above in the footer.
		showAuthor: true, // Set false to show the copyright line without the author name.
	},

	// Optional: omit any entry to use the concise academic default copy.
	pageTitles: {
		about: {
			description:
				"I am a fifth-year BS-MS student at the Indian Institute of Science Education and Research (IISER) Pune, majoring in Physics with a minor in Data Science. I am doing my MS thesis at NCRA-TIFR, supervised by Dr. Yogesh Wadadekar, in collaboration with Omkar Bait. I am interested in deep learning, both as a field of research and in its applications to astronomy, astrophysics, and other sciences. I am currently looking for PhD positions starting in 2027.\n\nI also enjoy tinkering with my Linux system and writing bash scripts to automate my workflow.",
		},
		projects: {
			title: "Research Projects",
			description:
				"Ongoing projects applying deep learning to astronomy, astrophysics, and climate science.",
		},
	},

	// Homepage composition: switch off any block you do not want to display.
	homeBlocks: {
		hero: { enabled: true },
		showcase: {
			enabled: true,
			title: "Research Projects",
			description: "Deep learning for astronomy, astrophysics, and climate science",
		},
		publications: { enabled: false },
		posts: { enabled: true },
	},
});

export default siteConfig;
