import Layout from "../components/layout/Layout";
import NoticeForm from "../components/notice/NoticeForm";

export default function AddNoticePage() {
  return (
    <Layout>
      <h2 className="text-3xl font-bold mb-6">Add Notice</h2>

      <NoticeForm />
    </Layout>
  );
}