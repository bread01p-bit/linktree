type Props = { title: string; url: string };

// 누르면 해당 주소로 이동하는 링크 카드
export default function LinkCard({ title, url }: Props) {
  return (
    <li>
      <a
        href={url}
        className="flex min-h-14 items-center justify-center rounded-xl border-2 border-ink bg-white px-5 py-3 text-center text-lg font-medium outline-offset-4 outline-ink hover:bg-ink hover:text-white focus-visible:outline-3 active:translate-y-0.5"
      >
        {title}
      </a>
    </li>
  );
}
