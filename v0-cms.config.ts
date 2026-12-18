import { z } from "zod";
import {
  defaultSchema,
  defineCollection,
  defineConfig,
} from "v0-cms/config";

export default defineConfig({
  collections: {
    profile: defineCollection({
      label: "Profile",
      body: true,
      titleField: "title",
      schema: defaultSchema.extend({
        description: z.string().min(1),
        date: z.string().min(1),
        role: z.string().min(1),
        email: z.string().email(),
        location: z.string().min(1),
        availability: z.enum(["Available", "Not available"]),
      }),
    }),
    projects: defineCollection({
      label: "Selected work",
      schema: defaultSchema.extend({
        description: z.string().min(1),
        date: z.string().min(1),
        role: z.string().min(1),
        category: z.string().min(1),
      }),
    }),
  },
});
