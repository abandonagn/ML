import Link from "next/link";

export default function LabPage() {
  return (
    <main className="mx-auto max-w-2xl p-8">
      <h1 className="text-2xl font-bold">Lab</h1>
      <p className="mt-2">学习笔记。</p>
      <Link href="/" className="mt-8 inline-block">
        ← 返回首页
      </Link>
    </main>
  );
}
