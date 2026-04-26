import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import SignUpForm from "./SignUpForm";

export default async function SignUpPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (user) redirect("/");

  return (
    <div className="p-6">
      <h1 className="mb-6 text-2xl font-bold">新規登録</h1>
      <SignUpForm />
      <p className="mt-6 text-sm text-neutral-600">
        既にアカウントをお持ちの方は{" "}
        <Link href="/login" className="font-semibold underline">
          ログイン
        </Link>
      </p>
    </div>
  );
}
