import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import PostItem, { type PostItemData } from "@/components/PostItem";
import FollowButton from "@/components/FollowButton";

export const dynamic = "force-dynamic";

export default async function ProfilePage({
  params,
}: {
  params: Promise<{ username: string }>;
}) {
  const { username } = await params;
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  const { data: profile } = await supabase
    .from("profiles")
    .select("id, username, display_name, bio, created_at")
    .eq("username", username)
    .maybeSingle();

  if (!profile) notFound();

  const [{ data: posts }, { count: followerCount }, { count: followingCount }] =
    await Promise.all([
      supabase
        .from("posts")
        .select(
          `id, content, created_at, author_id,
           author:profiles!posts_author_id_fkey ( id, username, display_name ),
           likes ( user_id )`
        )
        .eq("author_id", profile.id)
        .order("created_at", { ascending: false })
        .limit(50),
      supabase
        .from("follows")
        .select("follower_id", { count: "exact", head: true })
        .eq("following_id", profile.id),
      supabase
        .from("follows")
        .select("following_id", { count: "exact", head: true })
        .eq("follower_id", profile.id),
    ]);

  let isFollowing = false;
  if (user && user.id !== profile.id) {
    const { data } = await supabase
      .from("follows")
      .select("follower_id")
      .eq("follower_id", user.id)
      .eq("following_id", profile.id)
      .maybeSingle();
    isFollowing = !!data;
  }

  const items: PostItemData[] = (posts ?? []).map((p: any) => ({
    id: p.id,
    content: p.content,
    created_at: p.created_at,
    author: {
      id: p.author?.id ?? p.author_id,
      username: p.author?.username ?? profile.username,
      display_name: p.author?.display_name ?? profile.display_name,
    },
    like_count: Array.isArray(p.likes) ? p.likes.length : 0,
    liked_by_me:
      !!user && Array.isArray(p.likes)
        ? p.likes.some((l: any) => l.user_id === user.id)
        : false,
  }));

  return (
    <div>
      <section className="border-b border-neutral-200 p-6">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h1 className="text-xl font-bold">{profile.display_name}</h1>
            <p className="text-sm text-neutral-500">@{profile.username}</p>
            {profile.bio && (
              <p className="mt-2 whitespace-pre-wrap text-sm">{profile.bio}</p>
            )}
            <p className="mt-3 text-sm text-neutral-600">
              <span className="font-semibold">{followingCount ?? 0}</span> フォロー中
              {"  "}
              <span className="font-semibold">{followerCount ?? 0}</span> フォロワー
            </p>
          </div>
          {user && user.id !== profile.id && (
            <FollowButton
              targetUserId={profile.id}
              initialFollowing={isFollowing}
            />
          )}
        </div>
      </section>
      {items.length === 0 ? (
        <p className="p-8 text-center text-neutral-400">まだ投稿がありません</p>
      ) : (
        items.map((post) => (
          <PostItem key={post.id} post={post} currentUserId={user?.id ?? null} />
        ))
      )}
    </div>
  );
}
