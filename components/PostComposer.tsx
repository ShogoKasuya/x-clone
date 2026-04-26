"use client";

import { useRef, useState, useTransition } from "react";
import { createPost } from "@/app/actions";

export default function PostComposer() {
  const formRef = useRef<HTMLFormElement>(null);
  const [content, setContent] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  return (
    <form
      ref={formRef}
      action={(formData) => {
        startTransition(async () => {
          const result = await createPost(formData);
          if (result?.error) {
            setError(result.error);
          } else {
            setError(null);
            setContent("");
            formRef.current?.reset();
          }
        });
      }}
      className="border-b border-neutral-200 p-4"
    >
      <textarea
        name="content"
        value={content}
        onChange={(e) => setContent(e.target.value)}
        placeholder="いまどうしてる？"
        maxLength={280}
        rows={3}
        className="w-full resize-none border-0 p-0 text-base outline-none placeholder:text-neutral-400 focus:ring-0"
      />
      <div className="mt-2 flex items-center justify-between">
        <span
          className={`text-xs ${
            content.length > 260 ? "text-red-500" : "text-neutral-400"
          }`}
        >
          {content.length}/280
        </span>
        <button
          type="submit"
          disabled={isPending || content.trim().length === 0}
          className="rounded-full bg-neutral-900 px-4 py-1.5 text-sm font-semibold text-white hover:bg-neutral-700 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {isPending ? "投稿中…" : "投稿する"}
        </button>
      </div>
      {error && <p className="mt-2 text-sm text-red-500">{error}</p>}
    </form>
  );
}
