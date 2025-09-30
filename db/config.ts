import { column, defineDb, defineTable } from "astro:db";

// https://astro.build/db/config

const Likes = defineTable({
	columns: {
		postId: column.text({ primaryKey: true }),
		likes: column.number({ default: 0 }),
	},
});

export default defineDb({
	tables: {
		Likes,
	},
});
