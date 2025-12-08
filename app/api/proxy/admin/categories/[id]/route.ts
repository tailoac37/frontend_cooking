import { NextRequest, NextResponse } from "next/server";

export async function PATCH(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;

  if (!id) {
    return NextResponse.json({ error: "Missing id" }, { status: 400 });
  }

  try {
    const token = req.headers.get("authorization") ?? "";

    // Lấy FormData từ request FE
    const form = await req.formData();

    // ❗Không set Content-Type — để fetch tự set boundary
    const backendRes = await fetch(
      `https://cookingweb.onrender.com/api/admin/categories/${id}`,
      {
        method: "PATCH",
        headers: {
          Authorization: token,
        },
        body: form,
      }
    );

    const text = await backendRes.text();
    let json;
    try {
      json = JSON.parse(text);
    } catch {
      json = { message: text };
    }

    return NextResponse.json(json, { status: backendRes.status });
  } catch (error) {
    console.error("❌ Proxy update category error:", error);
    return NextResponse.json({ error: "Proxy failed" }, { status: 500 });
  }
}

export async function DELETE(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;
  const token = req.headers.get("authorization") ?? "";

  const res = await fetch(
    `https://cookingweb.onrender.com/api/admin/categories/${id}`,
    {
      method: "DELETE",
      headers: { Authorization: token },
    }
  );

  const txt = await res.text();

  try {
    return NextResponse.json(JSON.parse(txt), { status: res.status });
  } catch {
    return NextResponse.json({ message: txt }, { status: res.status });
  }
}
