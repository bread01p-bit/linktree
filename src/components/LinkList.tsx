"use client";

import { useEffect, useState } from "react";
import LinkCard from "@/components/LinkCard";
import { links } from "@/data";

// 링크 카드 목록. 클릭 수는 0으로 시작해서, 서버에서 받으면 실제 값으로 바뀝니다.
export default function LinkList() {
  const [clicks, setClicks] = useState<Record<string, number>>({});

  useEffect(() => {
    fetch("/api/clicks")
      .then((res) => (res.ok ? res.json() : Promise.reject(res.status)))
      .then(setClicks)
      .catch((error) => console.error("클릭 수를 불러오지 못했습니다.", error));
  }, []);

  function countClick(title: string) {
    // sendBeacon: 다른 페이지로 이동하는 중에도 요청이 취소되지 않습니다.
    navigator.sendBeacon("/api/clicks", title);
    setClicks((prev) => ({ ...prev, [title]: (prev[title] ?? 0) + 1 }));
  }

  return (
    <ul className="space-y-5">
      {links.map((link) => (
        <LinkCard
          key={link.title}
          {...link}
          clicks={clicks[link.title] ?? 0}
          onClick={() => countClick(link.title)}
        />
      ))}
    </ul>
  );
}
