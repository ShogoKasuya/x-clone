export type Profile = {
  id: string;
  username: string;
  display_name: string;
  bio: string | null;
  created_at: string;
};

export type Post = {
  id: string;
  author_id: string;
  content: string;
  created_at: string;
};

export type PostWithAuthor = Post & {
  author: Pick<Profile, "username" | "display_name">;
  like_count: number;
  liked_by_me: boolean;
};
