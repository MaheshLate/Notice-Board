


import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import Layout from "@/components/layout/Layout";
import NoticeForm from "@/components/notice/NoticeForm";

export default function EditNotice() {
  const router = useRouter();
  const { id } = router.query;

  interface NoticeData {
  title: string;
  body: string;
  category: string;
  priority: string;
  publishDate: string;
}

const [notice, setNotice] = useState<NoticeData | null>(null);

  useEffect(() => {
    if (!id) return;

    fetch(`/api/notices/${id}`)
      .then((r) => r.json())
      .then((data) =>
        setNotice({
          ...data,
          publishDate: data.publishDate.split("T")[0],
        })
      );
  }, [id]);

  if (!notice)
    return (
      <Layout>
        <p>Loading...</p>
      </Layout>
    );

  return (
    <Layout>
      <h1 className="text-3xl font-bold mb-6">
        Edit Notice
      </h1>

      <NoticeForm
        initialData={notice}
        isEdit
        noticeId={id as string}
      />
    </Layout>
  );
}