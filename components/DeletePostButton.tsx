"use client";

import { useTransition } from "react";
import { deletePost } from "@/app/actions";

export default function DeletePostButton({ postId }: { postId: string }) {
  const [isPending, startTransition] = useTransition();
  return (
    <button
      type="button"
      disabled={isPending}
      onClick={() => {
        if (!confirm("この投稿を削除しますか？")) return;
        startTransition(async () => {
          await deletePost(postId);
        });
      }}
      className="text-sm text-neutral-500 hover:text-red-500 disabled:cursor-not-allowed"
    >
      削除
    </button>
  );
}
