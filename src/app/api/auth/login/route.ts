import { generateToken } from "@/server/utils/generateToken";
import { PrismaClient } from "@prisma/client";
import * as bcrypt from 'bcrypt';
import { NextResponse } from "next/server";

const prisma = new PrismaClient()

export async function POST(req: Request) {
  const data = await req.json()

  const exsistUser = await prisma.users.findUnique({ where: { email: data.email } })

  if (!exsistUser) {
    return NextResponse.json({ error: 'Invalude username or password !?' }, { status: 400 })
  }

  const deshif = await bcrypt.compare(data.password, exsistUser.password)

  if (!deshif) {
    return NextResponse.json({ error: 'Invalude username or password !?' }, { status: 400 })
  }

  const tokens = await generateToken({ id: exsistUser.id })
  return NextResponse.json(tokens)

}
