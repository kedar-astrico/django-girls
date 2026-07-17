"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createPost, ApiError } from "@/lib/api";

export default function NewBlogPage() {
  const router = useRouter();
  const [title, setTitle] = useState("");
  const [text, setText] = useState("");
  const [publishedAt, setPublishedAt] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      const post = await createPost({
        title,
        text,
        published_at: publishedAt
          ? new Date(publishedAt).toISOString()
          : undefined,
      });
      router.push(`/blogs/view?id=${post.id}`);
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "Something went wrong");
      setSubmitting(false);
    }
  }

  return (
    <div className="flex flex-1 justify-center bg-zinc-50 dark:bg-black">
      <div className="w-full max-w-2xl px-6 py-16">
        <h1 className="mb-8 text-3xl font-semibold text-black dark:text-zinc-50">
          Create Blog
        </h1>
        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          {error && (
            <p className="rounded-md border border-red-300 bg-red-50 px-3 py-2 text-sm text-red-700 dark:border-red-900 dark:bg-red-950 dark:text-red-400">
              {error}
            </p>
          )}
          <div className="flex flex-col gap-1">
            <label
              htmlFor="title"
              className="text-sm text-zinc-600 dark:text-zinc-400"
            >
              Title
            </label>
            <input
              id="title"
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="rounded-md border border-black/8 px-3 py-2 text-black dark:border-white/[.145] dark:text-zinc-50 dark:bg-black"
            />
          </div>
          <div className="flex flex-col gap-1">
            <label
              htmlFor="text"
              className="text-sm text-zinc-600 dark:text-zinc-400"
            >
              Text
            </label>
            <textarea
              id="text"
              required
              rows={10}
              value={text}
              onChange={(e) => setText(e.target.value)}
              className="rounded-md border border-black/8 px-3 py-2 text-black dark:border-white/[.145] dark:text-zinc-50 dark:bg-black"
            />
          </div>
          <div className="flex flex-col gap-1">
            <label
              htmlFor="published_at"
              className="text-sm text-zinc-600 dark:text-zinc-400"
            >
              Published at (optional)
            </label>
            <input
              id="published_at"
              type="datetime-local"
              value={publishedAt}
              onChange={(e) => setPublishedAt(e.target.value)}
              className="rounded-md border border-black/8 px-3 py-2 text-black dark:border-white/[.145] dark:text-zinc-50 dark:bg-black"
            />
          </div>
          <button
            type="submit"
            disabled={submitting}
            className="mt-2 h-11 rounded-full bg-foreground px-5 text-background transition-colors hover:bg-[#383838] disabled:opacity-50 dark:hover:bg-[#ccc]"
          >
            {submitting ? "Publishing…" : "Publish"}
          </button>
        </form>
      </div>
    </div>
  );
}
