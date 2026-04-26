"use client";

import { useState, useTransition } from "react";
import { toggleFollow } from "@/app/actions";

export default function FollowButton({
  targetUserId,
  initialFollowing,
}: {
  targetUserId: string;
  initialFollowing: boolean;
}) {
  const [following, setFollowing] = useState(initialFollowing);
  const [isPending, startTransition] = useTransition();

  return (
    <button
      type="button"
      disabled={isPending}
      onClick={() => {
        const next = !following;
        setFollowing(next);
        startTransition(async () => {
          const result = await toggleFollow(targetUserId);
          if (result?.error) {
            setFollowing(!next);
          }
        });
      }}
      className={`rounded-full border px-4 py-1 text-sm font-semibold ${
        following
          ? "border-neutral-300 text-neutral-700 hover:bg-neutral-100"
          : "border-neutral-900 bg-neutral-900 text-white hover:bg-neutral-700"
      } disabled:cursor-not-allowed disabled:opacity-50`}
    >
      {following ? "フォロー中" : "フォロー"}
    </button>
  );
}
