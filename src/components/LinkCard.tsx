type Props = { title: string; url: string; clicks: number; onClick: () => void };

// 누르면 해당 주소로 이동하는 링크 카드. 오른쪽에 클릭 수를 보여 줍니다.
export default function LinkCard({ title, url, clicks, onClick }: Props) {
  return (
    <li>
      <a
        href={url}
        onClick={onClick}
        className="grid min-h-14 grid-cols-[1fr_auto_1fr] items-center gap-2 rounded-xl border-2 border-ink bg-white px-5 py-3 text-center text-lg font-medium outline-offset-4 outline-ink hover:bg-ink hover:text-white focus-visible:outline-3 active:translate-y-0.5"
      >
        <span className="col-start-2">{title}</span>
        <span className="text-right text-sm font-normal">
          {clicks.toLocaleString("ko-KR")}회
        </span>
      </a>
    </li>
  );
}
