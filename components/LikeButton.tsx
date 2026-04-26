"use client";

import { useTransition, useState } from "react";
import { toggleLike } from "@/app/actions";

export default function LikeButton({
  postId,
  initialLiked,
  initialCount,
  disabled = false,
}: {
  postId: string;
  initialLiked: boolean;
  initialCount: number;
  disabled?: boolean;
}) {
  const [liked, setLiked] = useState(initialLiked);
  const [count, setCount] = useState(initialCount);
  const [isPending, startTransition] = useTransition();

  return (
    <button
      type="button"
      disabled={disabled || isPending}
      onClick={() => {
        const nextLiked = !liked;
        setLiked(nextLiked);
        setCount((c) => c + (nextLiked ? 1 : -1));
        startTransition(async () => {
          const result = await toggleLike(postId);
          if (result?.error) {
            // revert on failure
            setLiked(!nextLiked);
            setCount((c) => c + (nextLiked ? -1 : 1));
          }
        });
      }}
      className={`inline-flex items-center gap-1 text-sm ${
        liked ? "text-red-500" : "text-neutral-500"
      } hover:text-red-500 disabled:cursor-not-allowed`}
      aria-label={liked ? "いいねを取り消す" : "いいねする"}
    >
      <span aria-hidden>{liked ? "♥" : "♡"}</span>
      <span>{count}</span>
    </button>
  );
}
