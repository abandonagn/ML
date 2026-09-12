import Link from "next/link";
import { favorites } from "@/content/favorites";

export default function PlaygroundPage() {
  return (
    <main className="mx-auto max-w-2xl p-8">
      <h1 className="text-2xl font-bold">Playground</h1>
      <ul className="mt-4">
        {favorites.map((favorite) => (
          <li key={favorite.id} className="mt-4">
            <p className="font-semibold">{favorite.title}</p>
            <p>
              {favorite.type} · {favorite.creator}
            </p>
            <p>{favorite.reason}</p>
            <p>{favorite.tags.join(", ")}</p>
          </li>
        ))}
      </ul>
      <Link href="/" className="mt-8 inline-block">
        ← 返回首页
      </Link>
    </main>
  );
}
