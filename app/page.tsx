import Link from "next/link";
import { profile } from "@/content/profile";

const sections = [
  { href: "/mind", label: "Mind" },
  { href: "/lab", label: "Lab" },
  { href: "/journey", label: "Journey" },
  { href: "/playground", label: "Playground" },
];

export default function Home() {
  return (
    <main className="mx-auto max-w-2xl p-8">
      <h1 className="text-2xl font-bold">{profile.name}</h1>
      <p className="mt-2">{profile.currentChapter}</p>
      <ul className="mt-4">
        {profile.identityTags.map((tag) => (
          <li key={tag}>{tag}</li>
        ))}
      </ul>

      <nav className="mt-8">
        <ul>
          {sections.map((section) => (
            <li key={section.href}>
              <Link href={section.href}>{section.label}</Link>
            </li>
          ))}
        </ul>
      </nav>
    </main>
  );
}
