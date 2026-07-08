

import Link from "next/link";

export default function Header() {
  return (
    <header className="bg-blue-600 text-white shadow">
      <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
        <h1 className="text-2xl font-bold">Notice Board</h1>

        <nav className="flex gap-6">
          <Link href="/">Home</Link>
          <Link href="/add-notice">Add Notice</Link>
        </nav>
      </div>
    </header>
  );
}