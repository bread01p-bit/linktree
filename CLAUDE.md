# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

# 링크나무 (Link in Bio 서비스)

## 프로젝트 개요

Linktree처럼 내 모든 링크를 한 페이지에 모아 두고 하나의 URL로 공유할 수 있는 서비스입니다.

## 기술스택
- Next.js 16(App Router)
- Tailwind CSS
- MongoDB Atlas(클릭 수 저장)
- Vercel(배포)

## 주요 기능
- 프로필 표시(이름, 소개, 사진)
- 링크 카드 목록
- 링크 클릭 수 집계

## 코드 규칙
- TypeScript 사용
- 컴포넌트는 src/components/ 아래에 작성
- 환경 변수는 .env.local에 저장(절대 커밋하지 않도록 하고, .gitignore 도 생성함)
- 모바일 우선 반응형 디자인(디자인 스킬 사용)

## 명령어
```bash
npm run dev        # 개발 서버 실행 (http://localhost:3000)
npm run build      # 배포용 빌드
npm run start      # 빌드 결과 실행 (build를 먼저 해야 함)
npm run lint       # 코드 규칙 검사
npx tsc --noEmit   # 타입 검사
```
테스트 도구는 아직 설치되어 있지 않습니다.

클릭 수 기능에는 `.env.local`의 `MONGODB_URI`가 필요합니다. 없으면 `/api/clicks`만 실패하고, 페이지는 클릭 수 0으로 표시됩니다.

## 구조
- **내용은 `src/data.ts` 한 곳에서 관리**: 프로필과 링크 목록이 여기 있고, 화면, 메타데이터, API가 모두 이 파일을 읽습니다. 현재 값은 더미라서 배포 전에 바꿔야 합니다.
- **클릭 집계 흐름**: `LinkList`(클라이언트 컴포넌트)가 `GET /api/clicks`로 전체 클릭 수를 받고, 클릭하면 화면 숫자를 먼저 올리면서 `navigator.sendBeacon`으로 링크 이름을 `POST /api/clicks`에 보냅니다. 페이지를 떠나는 중에도 요청이 취소되지 않게 하려는 것이므로 일반 `fetch`로 바꾸지 마세요.
- **링크의 `title`이 DB 키**: `linktree.clicks` 컬렉션의 문서는 `{ _id: title, count }`입니다. `title`은 서로 겹치면 안 되고, 바꾸면 클릭 수가 0부터 다시 시작합니다. `POST`는 `src/data.ts`에 없는 이름을 404로 거절합니다.
- **DB 연결**: `src/lib/mongodb.ts`의 `clicksCollection()`을 사용합니다. 연결을 `globalThis`에 보관해 재사용하므로 `MongoClient`를 따로 만들지 마세요.
- **Next.js 설정**: `cacheComponents`가 켜져 있어, `GET /api/clicks`는 `await connection()`으로 요청 시점에 실행되게 합니다.
- **Tailwind v4**: 설정 파일이나 PostCSS 없이 `next.config.ts`의 Turbopack 로더로 동작합니다. 색상(`paper`, `ink`)과 글꼴은 `src/app/globals.css`의 `@theme`에 있습니다.
- **디자인 기준**: `wireframe.png`(화면 배치), `PRD.md`(요구사항)
