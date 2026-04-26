import Link from "next/link";
import LikeButton from "./LikeButton";
import DeletePostButton from "./DeletePostButton";

export type PostItemData = {
  id: string;
  content: string;
  created_at: string;
  author: {
    id: string;
    username: string;
    display_name: string;
  };
  like_count: number;
  liked_by_me: boolean;
};

function formatTime(iso: string) {
  const d = new Date(iso);
  return d.toLocaleString("ja-JP", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export default function PostItem({
  post,
  currentUserId,
}: {
  post: PostItemData;
  currentUserId: string | null;
}) {
  const isOwn = currentUserId === post.author.id;
  return (
    <article className="border-b border-neutral-200 p-4">
      <div className="flex items-baseline justify-between gap-2">
        <div className="min-w-0 truncate">
          <Link
            href={`/profile/${post.author.username}`}
            className="font-bold hover:underline"
          >
            {post.author.display_name}
          </Link>
          <span className="ml-2 text-sm text-neutral-500">
            @{post.author.username}
          </span>
        </div>
        <time className="shrink-0 text-xs text-neutral-400">
          {formatTime(post.created_at)}
        </time>
      </div>
      <p className="mt-1 whitespace-pre-wrap break-words text-base">
        {post.content}
      </p>
      <div className="mt-3 flex items-center gap-4">
        <LikeButton
          postId={post.id}
          initialLiked={post.liked_by_me}
          initialCount={post.like_count}
          disabled={!currentUserId}
        />
        {isOwn && <DeletePostButton postId={post.id} />}
      </div>
    </article>
  );
}
