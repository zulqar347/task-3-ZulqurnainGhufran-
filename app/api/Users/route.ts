import connectDB from "@/lib/db";
import User from "@/lib/models/users";
import { NextRequest, NextResponse } from "next/server";

export const GET = async () => {
  try {
    await connectDB();
    const users = await User.find();
    return NextResponse.json({ users: users }, { status: 200 });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error });
  }
};

export const POST = async (req: NextRequest) => {
  try {
    const body = await req.json();
    const { name, email, role } = body;
    if (!name || !email || !role) {
      return NextResponse.json(
        { Error: "name, email , and role are the required Fields" },
        { status: 400 },
      );
    }
    await connectDB();
    const newUser = new User({ name, email, role });
    await newUser.save();
    return NextResponse.json(
      { message: "User added successfully to MongoDB!", user: newUser },
      { status: 201 },
    );
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: error }, { status: 500 });
  }
};
