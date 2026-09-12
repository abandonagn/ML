import Link from "next/link";

export default function MindPage() {
  return (
    <main className="mx-auto max-w-2xl p-8">
      <h1 className="text-2xl font-bold">Mind</h1>
      <p className="mt-2">个人思考。</p>
      <Link href="/" className="mt-8 inline-block">
        ← 返回首页
      </Link>
    </main>
  );
}
