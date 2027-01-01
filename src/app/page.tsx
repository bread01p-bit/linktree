import { Bird, Cat, Tree } from "@/components/Doodles";
import LinkList from "@/components/LinkList";
import Profile from "@/components/Profile";

export default function Home() {
  return (
    <div className="flex min-h-dvh items-center justify-center p-4">
      {/* 와이어프레임의 바깥쪽 둥근 테두리 */}
      <main className="relative w-full max-w-sm rounded-4xl border-2 border-ink px-10 pt-10 pb-28">
        <Bird className="absolute top-9 right-6 w-12" />
        <Profile />
        <nav aria-label="링크 목록" className="relative mt-20">
          <Cat className="pointer-events-none absolute -top-14.5 left-3 z-10 w-30 -scale-x-100" />
          <LinkList />
        </nav>
        <Tree className="absolute bottom-0 left-10 w-14" />
      </main>
    </div>
  );
}
