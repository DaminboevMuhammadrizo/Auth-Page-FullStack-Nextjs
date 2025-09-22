import { JwtPayload } from "@/server/types/interfaces";
import { verifyToken } from "@/server/utils/getToken";
import { PrismaClient } from "@prisma/client";
import { NextRequest, NextResponse } from "next/server";

const prisma = new PrismaClient();

export async function GET(req: NextRequest) {
  const authHeader = req.headers.get('authorization');

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const token = authHeader.split(' ')[1];

  const decoded = verifyToken(token) as JwtPayload | null;

  if (!decoded || !decoded.id) {
    return NextResponse.json({ error: 'Invalid token' }, { status: 401 });
  }

  const user = await prisma.users.findUnique({
    where: { id: decoded.id },
    select: {
      id: true,
      email: true,
      age: true,
      gender: true,
      region: true,
      district: true,
    }
  });

  if (!user) {
    return NextResponse.json({ error: 'User not found' }, { status: 404 });
  }

  return NextResponse.json(user);
}
