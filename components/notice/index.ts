import type { NextApiRequest, NextApiResponse } from "next";
//import  prisma  from "../../lib/prisma";
import prisma  from "../../lib/prisma";



export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  if (req.method === "GET") {
    const notices = await prisma.notice.findMany({
      orderBy: {
        publishDate: "desc",
      },
    });

    return res.status(200).json(notices);
  }

  if (req.method === "POST") {
    try {
      const { title, body, category, priority, publishDate } = req.body;

      const notice = await prisma.notice.create({
        data: {
          title,
          body,
          category,
          priority,
          publishDate: new Date(publishDate),
        },
      });

      return res.status(201).json(notice);
    } catch (error) {
      console.error(error);
      return res.status(500).json({
        message: "Internal Server Error",
      });
    }
  }

  return res.status(405).json({
    message: "Method Not Allowed",
  });
}