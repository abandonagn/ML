import Link from "next/link";
import { journeyEvents } from "@/content/journey";

export default function JourneyPage() {
  return (
    <main className="mx-auto max-w-2xl p-8">
      <h1 className="text-2xl font-bold">Journey</h1>
      <ul className="mt-4">
        {journeyEvents.map((event) => (
          <li key={event.id} className="mt-4">
            <p className="font-semibold">{event.title}</p>
            <p>{event.date}</p>
            <p>{event.description}</p>
            <p>{event.reflection}</p>
          </li>
        ))}
      </ul>
      <Link href="/" className="mt-8 inline-block">
        ← 返回首页
      </Link>
    </main>
  );
}
