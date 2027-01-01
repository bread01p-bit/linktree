import { connection } from "next/server";
import { links } from "@/data";
import { clicksCollection } from "@/lib/mongodb";

// 모든 링크의 클릭 수를 한 번에 돌려줍니다. 예: { "GitHub": 42, "Blog": 3 }
export async function GET() {
  await connection();
  const docs = await clicksCollection().find().toArray();
  return Response.json(Object.fromEntries(docs.map((d) => [d._id, d.count])));
}

// 받은 이름의 링크 클릭 수를 1 더합니다.
// shortcut: 같은 사람의 반복 클릭도 모두 셉니다. 조작이 문제가 되면 횟수 제한을 추가하세요.
export async function POST(request: Request) {
  const title = await request.text();
  if (!links.some((link) => link.title === title)) {
    return new Response("없는 링크입니다.", { status: 404 });
  }
  await clicksCollection().updateOne(
    { _id: title },
    { $inc: { count: 1 } },
    { upsert: true },
  );
  return new Response(null, { status: 204 });
}
