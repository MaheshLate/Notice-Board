import type { NextApiRequest, NextApiResponse } from "next";
import prisma from "../../../lib/prisma";

const validCategories = ["GENERAL", "EXAM", "EVENT"];
const validPriorities = ["NORMAL", "URGENT"];

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  if (req.method === "GET") {
    try {
      const notices = await prisma.notice.findMany({
        orderBy: [
          {
            priority: "desc",
          },
          {
            publishDate: "desc",
          },
        ],
      });

      return res.status(200).json(notices);
    } catch {
      return res.status(500).json({ message: "Failed to fetch notices." });
    }
  }

  if (req.method === "POST") {
    try {
      const { title, body, category, priority, publishDate } = req.body;

      if (!title?.trim())
        return res.status(400).json({ message: "Title is required." });

      if (!body?.trim())
        return res.status(400).json({ message: "Body is required." });

      if (!validCategories.includes(category))
        return res.status(400).json({ message: "Invalid category." });

      if (!validPriorities.includes(priority))
        return res.status(400).json({ message: "Invalid priority." });

      const date = new Date(publishDate);

      if (isNaN(date.getTime()))
        return res.status(400).json({ message: "Invalid publish date." });

      const notice = await prisma.notice.create({
        data: {
          title: title.trim(),
          body: body.trim(),
          category,
          priority,
          publishDate: date,
        },
      });

      return res.status(201).json(notice);
    } catch {
      return res.status(500).json({
        message: "Internal Server Error",
      });
    }
  }

  res.setHeader("Allow", ["GET", "POST"]);

  return res.status(405).json({
    message: "Method Not Allowed",
  });
}