import Link from "next/link";

export interface Notice {
  id: string;
  title: string;
  body: string;
  category: string;
  priority: string;
  publishDate: string;
}

interface Props {
  notice: Notice;
  onDelete?: (id: string) => Promise<void> | void;
}

export default function NoticeCard({ notice, onDelete }: Props) {
  const handleDelete = async () => {
    if (!onDelete) return;

    if (window.confirm("Are you sure you want to delete this notice?")) {
      await onDelete(notice.id);
    }
  };

  return (
    <div className="border border-gray-200 rounded-xl shadow-md p-6 mb-8 bg-white hover:shadow-lg transition-shadow duration-300">
      <div className="flex justify-between items-start">
        <div>
          <h2 className="text-xl font-bold">{notice.title}</h2>

          <div className="flex gap-2 mt-2">
            <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded text-sm">
              {notice.category}
            </span>

            {notice.priority === "URGENT" && (
              <span className="bg-red-600 text-white px-3 py-1 rounded text-sm">
                Urgent
              </span>
            )}
          </div>
        </div>

        <div className="flex gap-2">
          <Link
            href={`/edit-notice/${notice.id}`}
            className="bg-yellow-500 text-white px-3 py-2 rounded"
          >
            Edit
          </Link>

          <button
            onClick={handleDelete}
            className="bg-red-600 text-white px-3 py-2 rounded"
          >
            Delete
          </button>
        </div>
      </div>

      <p className="mt-6 text-gray-700 leading-7">
  {notice.body}
</p>

      <div className="mt-4 flex justify-between text-sm text-gray-500">
        <span>{notice.priority}</span>
        <span>{new Date(notice.publishDate).toLocaleDateString()}</span>
      </div>
    </div>
  );
}