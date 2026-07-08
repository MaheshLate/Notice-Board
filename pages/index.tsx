import { useEffect, useState } from "react";
import Layout from "@/components/layout/Layout";
import NoticeCard, { Notice } from "@/components/notice/NoticeCard";

export default function Home() {
  const [notices, setNotices] = useState<Notice[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const res = await fetch("/api/notices");
        const data = await res.json();
        setNotices(data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const deleteNotice = async (id: string) => {
    if (!window.confirm("Are you sure you want to delete this notice?")) {
      return;
    }

    const res = await fetch(`/api/notices/${id}`, {
      method: "DELETE",
    });

    if (res.ok) {
      setNotices((prev) => prev.filter((notice) => notice.id !== id));
    } else {
      alert("Failed to delete notice.");
    }
  };

  if (loading) {
    return (
      <Layout>
        <p className="text-center text-lg">Loading...</p>
      </Layout>
    );
  }

  return (
    <Layout>
      <h1 className="text-3xl font-bold mb-6">College Notice Board</h1>

      {notices.length === 0 ? (
        <p className="text-center">No notices available.</p>
      ) : (
        notices.map((notice) => (
          <NoticeCard
            key={notice.id}
            notice={notice}
            onDelete={deleteNotice}
          />
        ))
      )}
    </Layout>
  );
}
