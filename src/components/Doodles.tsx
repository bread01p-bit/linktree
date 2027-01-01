// 페이지를 꾸미는 선 그림들. 장식이라 화면 낭독기는 건너뜁니다.
const line = {
  "aria-hidden": true,
  fill: "white",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round",
} as const;

export function Bird({ className }: { className: string }) {
  return (
    <svg {...line} viewBox="0 0 56 44" className={className}>
      <path d="M3 30c8 1 13-1 17-6C17 15 19 7 26 3c3 6 8 9 12 13 3-4 9-4 11 0l5 3-5 2c-1 11-10 18-21 17-9 0-18-2-25-8Z" />
      <path d="M20 24c5 4 11 4 16 0" fill="none" />
      <circle cx="44" cy="18" r="1.4" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function Cat({ className }: { className: string }) {
  return (
    <svg {...line} viewBox="0 0 120 84" className={className}>
      <path d="M26 59C20 34 42 22 66 24c26 2 40 16 38 35Z" />
      <path d="M78 27c-1 7 3 11 9 12M66 24c-1 7 2 11 7 13" fill="none" />
      {/* 카드 아래로 늘어진 꼬리 */}
      <path d="M100 54c8 4 6 14 3 20" fill="none" strokeWidth="9" />
      <path d="M100 54c8 4 6 14 3 20" fill="none" stroke="white" strokeWidth="5" />
      <path d="M12 38 13 17l11 7q8-3 16 0l11-7 1 21c0 13-9 21-20 21s-20-8-20-21Z" />
      <path d="M21 38q3 3 6 0M37 38q3 3 6 0M28 45q2 3 4 0 2 3 4 0" fill="none" />
    </svg>
  );
}

export function Tree({ className }: { className: string }) {
  return (
    <svg {...line} viewBox="0 0 64 92" className={className}>
      <path d="M32 52v40M32 76l11-9" strokeWidth="6" strokeLinecap="butt" />
      <path d="M20 58C8 60 1 48 8 39 1 29 9 17 20 19 23 4 43 4 46 19c11-1 18 11 11 20 6 10-2 21-13 19-6 7-18 7-24 0Z" />
      <path d="M25 37q2 2 4 0M36 37q2 2 4 0M30 43q3 3 6 0" fill="none" />
    </svg>
  );
}
