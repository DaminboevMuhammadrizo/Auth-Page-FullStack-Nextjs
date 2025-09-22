import { generateToken } from "@/server/utils/generateToken";
import { PrismaClient } from "@prisma/client";
import * as bcrypt from 'bcrypt';
import { NextResponse } from "next/server";

const prisma = new PrismaClient()

export async function POST(req: Request) {
  const data = await req.json()

  const exsistUser = await prisma.users.findUnique({ where: { email: data.email } })

  if (exsistUser) {
    return NextResponse.json({ message: 'Email alerdy exsts !' }, { status: 409 })
  }

  if (!+data.age) {
    return NextResponse.json({ message: 'Age mus be a number' }, { status: 400 })
  }

  const shifrPass = await bcrypt.hash(data.password, 10)

  const user = await prisma.users.create({
    data: {
      email: data.email,
      age: data.age,
      password: shifrPass,
      gender: data.gender,
      region: data.region,
      district: data.district
    }
  })

  const tokens = await generateToken({ id: user.id })
  return NextResponse.json(tokens)
}
