"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { getPosts } from "@/lib/api";
import { Post } from "@/lib/types";

export default function BlogsPage() {
  const [posts, setPosts] = useState<Post[] | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    getPosts()
      .then(setPosts)
      .catch(() => setError("Failed to load blogs"));
  }, []);

  return (
    <div className="flex flex-1 justify-center bg-zinc-50 dark:bg-black">
      <div className="w-full max-w-3xl px-6 py-16">
        <div className="mb-8 flex items-center justify-between">
          <h1 className="text-3xl font-semibold text-black dark:text-zinc-50">
            Blogs
          </h1>
          <Link
            href="/blogs/new"
            className="flex h-11 items-center justify-center rounded-full bg-foreground px-5 text-background transition-colors hover:bg-[#383838] dark:hover:bg-[#ccc]"
          >
            Create Blog
          </Link>
        </div>

        {error ? (
          <p className="text-red-700 dark:text-red-400">{error}</p>
        ) : posts === null ? (
          <p className="text-zinc-600 dark:text-zinc-400">Loading…</p>
        ) : posts.length === 0 ? (
          <p className="text-zinc-600 dark:text-zinc-400">
            No blogs yet. Be the first to create one.
          </p>
        ) : (
          <ul className="flex flex-col gap-4">
            {posts.map((post) => (
              <li key={post.id}>
                <Link
                  href={`/blogs/view?id=${post.id}`}
                  className="block rounded-xl border border-black/8 bg-white p-5 transition-colors hover:border-black/20 dark:border-white/[.145] dark:bg-zinc-950 dark:hover:border-white/30"
                >
                  <h2 className="text-xl font-medium text-black dark:text-zinc-50">
                    {post.title}
                  </h2>
                  <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
                    {post.author ?? "Unknown author"}
                    {post.published_date &&
                      ` · ${new Date(post.published_date).toLocaleDateString()}`}
                  </p>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
