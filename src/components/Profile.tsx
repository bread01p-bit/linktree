import Image from "next/image";
import { profile } from "@/data";

// 원형 프로필 사진, 이름, 한 줄 소개
export default function Profile() {
  return (
    <header className="flex flex-col items-center text-center">
      <Image
        src={profile.photo}
        alt={`${profile.name} 프로필 사진`}
        width={176}
        height={176}
        preload
        className="size-44 rounded-full border-2 border-ink object-cover"
      />
      <h1 className="mt-6 text-4xl font-bold tracking-tight">{profile.name}</h1>
      <p className="mt-2 text-xl font-light">{profile.bio}</p>
    </header>
  );
}
