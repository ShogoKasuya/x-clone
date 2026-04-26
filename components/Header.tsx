import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { signOut } from "@/app/actions";

export default async function Header() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  let username: string | null = null;
  if (user) {
    const { data: profile } = await supabase
      .from("profiles")
      .select("username")
      .eq("id", user.id)
      .maybeSingle();
    username = profile?.username ?? null;
  }

  return (
    <header className="sticky top-0 z-10 flex items-center justify-between border-b border-neutral-200 bg-white/80 px-4 py-3 backdrop-blur">
      <Link href="/" className="text-xl font-bold tracking-tight">
        X Clone
      </Link>
      <nav className="flex items-center gap-4 text-sm">
        {user ? (
          <>
            {username && (
              <Link
                href={`/profile/${username}`}
                className="text-neutral-700 hover:underline"
              >
                @{username}
              </Link>
            )}
            <form action={signOut}>
              <button
                type="submit"
                className="rounded-full border border-neutral-300 px-3 py-1 text-neutral-700 hover:bg-neutral-100"
              >
                ログアウト
              </button>
            </form>
          </>
        ) : (
          <>
            <Link href="/login" className="text-neutral-700 hover:underline">
              ログイン
            </Link>
            <Link
              href="/signup"
              className="rounded-full bg-neutral-900 px-3 py-1 text-white hover:bg-neutral-700"
            >
              新規登録
            </Link>
          </>
        )}
      </nav>
    </header>
  );
}
