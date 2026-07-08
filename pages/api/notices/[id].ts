

import type { NextApiRequest, NextApiResponse } from "next";
import prisma from "../../../lib/prisma";

const validCategories = ["GENERAL", "EXAM", "EVENT"];
const validPriorities = ["NORMAL", "URGENT"];

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  const { id } = req.query;

  if (typeof id !== "string") {
    return res.status(400).json({ message: "Invalid notice id." });
  }

  if (req.method === "GET") {
    const notice = await prisma.notice.findUnique({
      where: { id },
    });

    if (!notice) {
      return res.status(404).json({ message: "Notice not found." });
    }

    return res.status(200).json(notice);
  }

  if (req.method === "PUT") {
    try {
      const { title, body, category, priority, publishDate } = req.body;

      if (!title?.trim())
        return res.status(400).json({ message: "Title required" });

      if (!body?.trim())
        return res.status(400).json({ message: "Body required" });

      if (!validCategories.includes(category))
        return res.status(400).json({ message: "Invalid category" });

      if (!validPriorities.includes(priority))
        return res.status(400).json({ message: "Invalid priority" });

      const notice = await prisma.notice.update({
        where: { id },
        data: {
          title,
          body,
          category,
          priority,
          publishDate: new Date(publishDate),
        },
      });

      return res.status(200).json(notice);
    } catch {
      return res.status(500).json({ message: "Update failed" });
    }
  }

  if (req.method === "DELETE") {
    try {
      await prisma.notice.delete({
        where: { id },
      });

      return res.status(200).json({
        message: "Deleted successfully",
      });
    } catch {
      return res.status(500).json({
        message: "Delete failed",
      });
    }
  }

  res.setHeader("Allow", ["GET", "PUT", "DELETE"]);

  return res.status(405).json({
    message: "Method Not Allowed",
  });
}