import { NextRequest, NextResponse } from "next/server";

const BASE_URL = "https://cookingweb.onrender.com/api";

export async function GET(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  // 🔥 lấy params từ Promise
  const { id } = await context.params;

  // 🔥 lấy token từ FE
  const token = req.headers.get("authorization") || "";

  if (!token) {
    return NextResponse.json(
      { error: "Unauthorized: missing token" },
      { status: 401 }
    );
  }

  // 🔥 gọi BE đúng endpoint của ông
  const response = await fetch(`${BASE_URL}/getUser/${id}`, {
    method: "GET",
    headers: {
      Authorization: token,
    },
  });

  // 🔥 backend đôi lúc trả text → luôn parse an toàn
  const raw = await response.text();

  let json: any;
  try {
    json = JSON.parse(raw);
  } catch {
    json = raw;
  }

  return NextResponse.json(json, { status: response.status });
}
