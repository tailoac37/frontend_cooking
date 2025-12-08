"use client";

import { useState } from "react";
import { getAuthHeader } from "@/app/utils/auth";

export default function EditModal({ cate, onClose, onSaved }: any) {
  const [name, setName] = useState(cate.name || "");
  const [description, setDescription] = useState(cate.description || "");
  const [image, setImage] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);

  // 🔥 ID danh mục đúng theo backend
  const id = cate.categoryId;

  const submit = async () => {
    setLoading(true);

    const formData = new FormData();
    formData.append("categories", JSON.stringify({ name, description }));

    if (image) {
      formData.append("image", image);
    }

    const res = await fetch(`/api/proxy/admin/categories/${id}`, {
      method: "PATCH",
      headers: getAuthHeader() as HeadersInit,
      body: formData,
    });

    setLoading(false);

    if (res.ok) {
      onSaved();
      onClose();
    } else {
      alert("Cập nhật thất bại!");
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-white p-6 rounded-xl w-full max-w-md space-y-4 shadow-xl">

        <h2 className="text-lg font-semibold">Chỉnh sửa danh mục</h2>

        {/* TÊN DANH MỤC */}
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Tên danh mục"
          className="w-full border rounded-lg px-3 py-2 text-sm"
        />

        {/* MÔ TẢ */}
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Mô tả danh mục"
          className="w-full border rounded-lg px-3 py-2 text-sm min-h-[80px]"
        />

        {/* ẢNH */}
        <input
          type="file"
          accept="image/*"
          onChange={(e) => setImage(e.target.files?.[0] || null)}
          className="text-sm"
        />

        {/* ACTION BUTTONS */}
        <div className="flex justify-end gap-3 pt-2">
          <button
            onClick={onClose}
            className="px-4 py-2 border rounded-lg text-sm hover:bg-gray-50"
          >
            Hủy
          </button>

          <button
            onClick={submit}
            disabled={loading}
            className="px-4 py-2 bg-black text-white rounded-lg text-sm disabled:opacity-60"
          >
            {loading ? "Đang lưu..." : "Lưu thay đổi"}
          </button>
        </div>
      </div>
    </div>
  );
}
