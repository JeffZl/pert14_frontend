import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function GET() {
  const posts = await prisma.post.findMany();
  return NextResponse.json(posts);
}
export async function POST(request: Request) {
  const { title, description } = await request.json();
  const newPost = await prisma.post.create({
    data: {
      title,
      description,
    },
  });
  return NextResponse.json(newPost);
}
export async function DELETE(request: Request) {
  const { id } = await request.json();
  const deletedPost = await prisma.post.delete({
    where: {
      id: Number(id),
    },
  });
  return NextResponse.json(deletedPost);
}