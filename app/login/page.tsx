import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import LoginForm from "./LoginForm";

export default async function LoginPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (user) redirect("/");

  return (
    <div className="p-6">
      <h1 className="mb-6 text-2xl font-bold">ログイン</h1>
      <LoginForm />
      <p className="mt-6 text-sm text-neutral-600">
        アカウントをお持ちでない方は{" "}
        <Link href="/signup" className="font-semibold underline">
          新規登録
        </Link>
      </p>
    </div>
  );
}
