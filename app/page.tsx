import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import PostComposer from "@/components/PostComposer";
import PostItem, { type PostItemData } from "@/components/PostItem";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const { data: posts } = await supabase
    .from("posts")
    .select(
      `id, content, created_at, author_id,
       author:profiles!posts_author_id_fkey ( id, username, display_name ),
       likes ( user_id )`
    )
    .order("created_at", { ascending: false })
    .limit(50);

  const items: PostItemData[] = (posts ?? []).map((p: any) => ({
    id: p.id,
    content: p.content,
    created_at: p.created_at,
    author: {
      id: p.author?.id ?? p.author_id,
      username: p.author?.username ?? "unknown",
      display_name: p.author?.display_name ?? "unknown",
    },
    like_count: Array.isArray(p.likes) ? p.likes.length : 0,
    liked_by_me: !!user && Array.isArray(p.likes)
      ? p.likes.some((l: any) => l.user_id === user.id)
      : false,
  }));

  return (
    <div>
      {user ? (
        <PostComposer />
      ) : (
        <div className="border-b border-neutral-200 p-4 text-sm text-neutral-600">
          投稿するには{" "}
          <Link href="/login" className="font-semibold underline">
            ログイン
          </Link>{" "}
          または{" "}
          <Link href="/signup" className="font-semibold underline">
            新規登録
          </Link>{" "}
          してください。
        </div>
      )}
      {items.length === 0 ? (
        <p className="p-8 text-center text-neutral-400">
          まだ投稿がありません
        </p>
      ) : (
        items.map((post) => (
          <PostItem key={post.id} post={post} currentUserId={user?.id ?? null} />
        ))
      )}
    </div>
  );
}
