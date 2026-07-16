import Link from "next/link";
import { notFound } from "next/navigation";
import { getPost } from "@/lib/api";

export default async function PostDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const post = await getPost(id);

  if (!post) notFound();

  return (
    <div className="flex flex-1 justify-center bg-zinc-50 dark:bg-black">
      <div className="w-full max-w-3xl px-6 py-16">
        <Link
          href="/blogs"
          className="text-sm text-zinc-600 hover:text-black dark:text-zinc-400 dark:hover:text-zinc-50"
        >
          ← Back to blogs
        </Link>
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
      </div>
    </div>
  );
}
