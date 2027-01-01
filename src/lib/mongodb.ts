import { MongoClient } from "mongodb";

// 개발 중 파일을 저장할 때마다 연결이 새로 쌓이지 않도록 globalThis에 보관해 재사용합니다.
const store = globalThis as { mongoClient?: MongoClient };

// 클릭 수 저장소. 링크 하나가 { _id: 링크 이름, count: 클릭 수 } 문서 하나입니다.
export function clicksCollection() {
  const uri = process.env.MONGODB_URI;
  if (!uri) throw new Error("환경변수 MONGODB_URI가 없습니다.");
  store.mongoClient ??= new MongoClient(uri, { serverSelectionTimeoutMS: 5000 });
  return store.mongoClient
    .db("linktree")
    .collection<{ _id: string; count: number }>("clicks");
}
