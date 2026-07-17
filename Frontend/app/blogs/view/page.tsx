"use client";

import { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { getPost } from "@/lib/api";
import { Post } from "@/lib/types";

function BlogView() {
  const searchParams = useSearchParams();
  const id = searchParams.get("id");
  const [fetched, setFetched] = useState<{
    id: string;
    post: Post | null;
  } | null>(null);

  useEffect(() => {
    if (!id) return;

    let cancelled = false;
    getPost(id).then((post) => {
      if (!cancelled) setFetched({ id, post });
    });

    return () => {
      cancelled = true;
    };
  }, [id]);

  // Derive UI state: no id → not found; stale/missing fetch → loading
  const post = !id ? null : fetched?.id === id ? fetched.post : undefined;

  return (
    <div className="w-full max-w-3xl px-6 py-16">
      <Link
        href="/blogs"
        className="text-sm text-zinc-600 hover:text-black dark:text-zinc-400 dark:hover:text-zinc-50"
      >
        ← Back to blogs
      </Link>

      {post === undefined ? (
        <p className="mt-4 text-zinc-600 dark:text-zinc-400">Loading…</p>
      ) : post === null ? (
        <p className="mt-4 text-zinc-600 dark:text-zinc-400">Blog not found.</p>
      ) : (
        <>
          <h1 className="mt-4 text-3xl font-semibold text-black dark:text-zinc-50">
            {post.title}
          </h1>
          <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
            {post.author ?? "Unknown author"}
            {post.published_date &&
              ` · ${new Date(post.published_date).toLocaleDateString()}`}
          </p>
          <p className="mt-6 whitespace-pre-wrap text-black dark:text-zinc-50">
            {post.text}
          </p>
        </>
      )}
    </div>
  );
}

export default function BlogViewPage() {
  return (
    <div className="flex flex-1 justify-center bg-zinc-50 dark:bg-black">
      <Suspense
        fallback={
          <p className="mt-16 text-zinc-600 dark:text-zinc-400">Loading…</p>
        }
      >
        <BlogView />
      </Suspense>
    </div>
  );
}
