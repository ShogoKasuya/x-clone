"use client";

import { useState, useTransition } from "react";
import { signUp } from "@/app/actions";

export default function SignUpForm() {
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  return (
    <form
      action={(formData) => {
        startTransition(async () => {
          const result = await signUp(formData);
          if (result?.error) setError(result.error);
        });
      }}
      className="flex flex-col gap-3"
    >
      <label className="flex flex-col gap-1 text-sm">
        メール
        <input
          name="email"
          type="email"
          required
          autoComplete="email"
          className="rounded-md border border-neutral-300 px-3 py-2 text-base focus:border-neutral-900 focus:outline-none"
        />
      </label>
      <label className="flex flex-col gap-1 text-sm">
        パスワード（6文字以上）
        <input
          name="password"
          type="password"
          required
          minLength={6}
          autoComplete="new-password"
          className="rounded-md border border-neutral-300 px-3 py-2 text-base focus:border-neutral-900 focus:outline-none"
        />
      </label>
      <label className="flex flex-col gap-1 text-sm">
        ユーザー名（半角英数_、3〜20文字）
        <input
          name="username"
          required
          pattern="[a-zA-Z0-9_]{3,20}"
          className="rounded-md border border-neutral-300 px-3 py-2 text-base focus:border-neutral-900 focus:outline-none"
        />
      </label>
      <label className="flex flex-col gap-1 text-sm">
        表示名
        <input
          name="display_name"
          required
          maxLength={50}
          className="rounded-md border border-neutral-300 px-3 py-2 text-base focus:border-neutral-900 focus:outline-none"
        />
      </label>
      {error && <p className="text-sm text-red-500">{error}</p>}
      <button
        type="submit"
        disabled={isPending}
        className="mt-2 rounded-full bg-neutral-900 py-2 text-sm font-semibold text-white hover:bg-neutral-700 disabled:opacity-50"
      >
        {isPending ? "登録中…" : "登録する"}
      </button>
    </form>
  );
}
