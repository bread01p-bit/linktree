import LinkCard from "@/components/LinkCard";
import Profile from "@/components/Profile";
import { links } from "@/data";

export default function Home() {
  return (
    <div className="flex min-h-dvh items-center justify-center p-4">
      {/* 와이어프레임의 바깥쪽 둥근 테두리 */}
      <main className="w-full max-w-sm rounded-4xl border-2 border-ink bg-white px-10 py-12">
        <Profile />
        <nav aria-label="링크 목록" className="mt-9">
          <ul className="space-y-8">
            {links.map((link) => (
              <LinkCard key={link.title} {...link} />
            ))}
          </ul>
        </nav>
      </main>
    </div>
  );
}
