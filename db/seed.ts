import { db, Likes } from "astro:db";

// https://astro.build/db/seed
export default async function seed() {
	await db.insert(Likes).values({ postId: "first-post", likes: 1 });
}
