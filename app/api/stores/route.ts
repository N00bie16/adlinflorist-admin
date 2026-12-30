import { NextResponse } from 'next/server';
import { getAuthUserId } from '@/lib/auth';
import { Prisma } from '@prisma/client';

import prismadb from '@/lib/prismadb';

export async function POST(
  req: Request,
) {
  try {
    const userId = await getAuthUserId();
    const body = await req.json();

    const name = typeof body.name === "string" ? body.name.trim() : "";

    if (!userId) {
      return new NextResponse("Unauthorized", { status: 403 });
    }

    if (!name) {
      return new NextResponse("Name is required", { status: 400 });
    }

    const existingStore = await prismadb.store.findFirst({
      where: {
        name,
        userId,
      },
    });

    if (existingStore) {
      return NextResponse.json(existingStore);
    }

    try {
      const store = await prismadb.store.create({
        data: {
          name,
          userId,
        }
      });

      return NextResponse.json(store);
    } catch (error) {
      if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2002") {
        const store = await prismadb.store.findFirst({
          where: { name, userId },
        });

        if (store) {
          return NextResponse.json(store);
        }
      }

      throw error;
    }
  } catch (error) {
    console.log('[STORES_POST]', error);
    return new NextResponse("Internal error", { status: 500 });
  }
};
