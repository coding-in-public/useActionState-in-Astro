import { actions } from "astro:actions";
import { withState } from "@astrojs/react/actions";
import { useActionState } from "react";

export function Like({
  postId,
  numOfLikes,
}: {
  postId: string;
  numOfLikes: number;
}) {
  const [state, action, isPending] = useActionState(withState(actions.like), {
    data: numOfLikes,
    error: undefined,
  });

  return (
    <form>
      <input type="hidden" name="postId" value={postId} />
      <button
        type="submit"
        formAction={action}
        className="like-button"
        disabled={isPending}
      >
        {state.data} ❤️
      </button>
    </form>
  );
}
