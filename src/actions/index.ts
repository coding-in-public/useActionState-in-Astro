import { getActionState } from "@astrojs/react/actions";
import { defineAction, type SafeResult } from "astro:actions";
import { db, Likes } from "astro:db";
import { z } from "astro:schema";

export const server = {
  like: defineAction({
    accept: "form",
    input: z.object({
      postId: z.string(),
    }),
    handler: async ({ postId }, ctx) => {
      const { data: currentLikes = 0, error } = await getActionState<
        SafeResult<Error, number>
      >(ctx);

      // handle errors
      if (error) throw error;

      // write to db
      await db
        .insert(Likes)
        .values({ postId, likes: currentLikes + 1 })
        .onConflictDoUpdate({
          target: Likes.postId,
          set: {
            likes: currentLikes + 1,
          },
        });

      return currentLikes + 1;
    },
  }),
};
