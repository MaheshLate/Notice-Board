import { useRouter } from "next/router";
import { useState } from "react";

interface NoticeData {
  title: string;
  body: string;
  category: string;
  priority: string;
  publishDate: string;
}

interface NoticeFormProps {
  initialData?: NoticeData;
  isEdit?: boolean;
  noticeId?: string;
}

export default function NoticeForm({
  initialData,
  isEdit = false,
  noticeId,
}: NoticeFormProps) {
  const router = useRouter();

  const [formData, setFormData] = useState<NoticeData>({
    title: initialData?.title ?? "",
    body: initialData?.body ?? "",
    category: initialData?.category ?? "GENERAL",
    priority: initialData?.priority ?? "NORMAL",
    publishDate: initialData?.publishDate ?? "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setLoading(true);

    const url = isEdit
      ? `/api/notices/${noticeId}`
      : "/api/notices";

    const method = isEdit ? "PUT" : "POST";

    try {
      const res = await fetch(url, {
        method,
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (!res.ok) {
        alert(data.message || "Something went wrong.");
        return;
      }

      alert(
        isEdit
          ? "Notice updated successfully!"
          : "Notice added successfully!"
      );

      router.push("/");
    } catch {
      alert("Network error.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-4 bg-white p-6 rounded-lg shadow"
    >
      <div>
        <label htmlFor="title" className="block mb-1 font-semibold">
          Title
        </label>

        <input
          id="title"
          type="text"
          name="title"
          value={formData.title}
          onChange={handleChange}
          className="w-full border rounded p-2"
          required
        />
      </div>

      <div>
        <label htmlFor="body" className="block mb-1 font-semibold">
          Body
        </label>

        <textarea
          id="body"
          name="body"
          rows={5}
          value={formData.body}
          onChange={handleChange}
          className="w-full border rounded p-2"
          required
        />
      </div>

      <div>
        <label htmlFor="category" className="block mb-1 font-semibold">
          Category
        </label>

        <select
          id="category"
          name="category"
          value={formData.category}
          onChange={handleChange}
          className="w-full border rounded p-2"
        >
          <option value="GENERAL">General</option>
          <option value="EXAM">Exam</option>
          <option value="EVENT">Event</option>
        </select>
      </div>

      <div>
        <label htmlFor="priority" className="block mb-1 font-semibold">
          Priority
        </label>

        <select
          id="priority"
          name="priority"
          value={formData.priority}
          onChange={handleChange}
          className="w-full border rounded p-2"
        >
          <option value="NORMAL">Normal</option>
          <option value="URGENT">Urgent</option>
        </select>
      </div>

      <div>
        <label htmlFor="publishDate" className="block mb-1 font-semibold">
          Publish Date
        </label>

        <input
          id="publishDate"
          type="date"
          name="publishDate"
          value={formData.publishDate}
          onChange={handleChange}
          className="w-full border rounded p-2"
          required
        />
      </div>

      <button
        type="submit"
        disabled={loading}
        className="bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white px-5 py-2 rounded"
      >
        {loading
          ? "Saving..."
          : isEdit
          ? "Update Notice"
          : "Add Notice"}
      </button>
    </form>
  );
}