import { Bird, Cat, Tree } from "@/components/Doodles";
import LinkCard from "@/components/LinkCard";
import Profile from "@/components/Profile";
import { links } from "@/data";

export default function Home() {
  return (
    <div className="flex min-h-dvh items-center justify-center p-4">
      {/* 와이어프레임의 바깥쪽 둥근 테두리 */}
      <main className="relative w-full max-w-sm rounded-4xl border-2 border-ink px-10 pt-10 pb-28">
        <Bird className="absolute top-9 right-6 w-12" />
        <Profile />
        <nav aria-label="링크 목록" className="relative mt-20">
          <Cat className="pointer-events-none absolute -top-14.5 right-3 z-10 w-30" />
          <ul className="space-y-5">
            {links.map((link) => (
              <LinkCard key={link.title} {...link} />
            ))}
          </ul>
        </nav>
        <Tree className="absolute bottom-0 left-10 w-14" />
      </main>
    </div>
  );
}
