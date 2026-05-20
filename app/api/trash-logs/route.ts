/* import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import TrashLog from "@/models/TrashLog";

export async function GET() {
  await connectDB();

  const logs = await TrashLog.find()
    .sort({ createdAt: -1 })
    .limit(50);

  return NextResponse.json(logs);
}

export async function POST(req: NextRequest) {
  try {
    await connectDB();

    const body = await req.json();

    const log = await TrashLog.create({
      className: body.className,
      confidence: Number(body.confidence),
      weight: body.weight ? Number(body.weight) : null,
      fillLevel: body.fillLevel ? Number(body.fillLevel) : null,
      imagePath: body.imagePath || null,
      deviceId: body.deviceId || null,
    });

    return NextResponse.json(
      {
        message: "saved",
        data: log,
      },
      { status: 201 }
    );
  } catch (error) {
    return NextResponse.json(
      {
        message: "error",
        error,
      },
      { status: 500 }
    );
  }
} */

import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import TrashLog from "@/models/TrashLog";

export async function GET() {
  await connectDB();

  const logs = await TrashLog.find()
    .sort({ createdAt: -1 })
    .limit(50);

  return NextResponse.json(logs);
}

export async function POST(req: NextRequest) {
  await connectDB();

  const body = await req.json();

  const log = await TrashLog.create({
    className: body.className,
    confidence: Number(body.confidence),
    weight: body.weight ? Number(body.weight) : null,
    fillLevel: body.fillLevel ? Number(body.fillLevel) : null,
    imagePath: body.imagePath || null,
    deviceId: body.deviceId || null,
  });

  const io = (global as any).io;
  if (io) {
    io.emit("new-trash-log", log);
  }

  return NextResponse.json({ message: "saved", data: log });
}