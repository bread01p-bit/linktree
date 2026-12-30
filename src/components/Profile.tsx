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
        className="size-44 rounded-full object-cover"
      />
      <h1 className="mt-7 text-4xl">{profile.name}</h1>
      <p className="mt-3 text-xl">{profile.bio}</p>
    </header>
  );
}
