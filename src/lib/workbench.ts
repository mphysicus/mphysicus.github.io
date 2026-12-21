import { z } from "astro/zod";
import { contentTextSchema } from "./content";

const optionalText = contentTextSchema.optional();

const workbenchItemSchema = z
	.object({
		name: contentTextSchema,
		link: optionalText,
		description: optionalText,
		// Short notes shown in an expandable "Notes" panel on the item's card.
		notes: z.array(contentTextSchema).optional(),
		// File name (without .md) of a detailed notes page in src/content/workbench/.
		page: optionalText,
	})
	.strict();

const workbenchSectionSchema = z
	.object({
		title: contentTextSchema,
		icon: optionalText,
		description: optionalText,
		items: z.array(workbenchItemSchema).optional(),
	})
	.strict();

export const workbenchDataSchema = z
	.object({
		title: optionalText,
		description: optionalText,
		// A notice shown at the top of the page, e.g. that it is under construction.
		notice: optionalText,
		sections: z.array(workbenchSectionSchema).optional(),
	})
	.strict();

export type WorkbenchData = z.infer<typeof workbenchDataSchema>;
