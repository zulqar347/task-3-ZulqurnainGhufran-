import connectDB from "@/lib/db";
import User from "@/lib/models/users";
import { NextResponse } from "next/server";

interface PageProps {
  params: Promise<{ name: string }>;
}

export const GET = async (req: Request, { params }: PageProps) => {
  try {
    await connectDB();
    const { name } = await params;
    console.log(name);
    const user = await User.findOne({ name: name });
    if (!user) {
      return NextResponse.json(
        { message: "No User with these credentials found" },
        { status: 400 },
      );
    }
    return NextResponse.json({ user: user }, { status: 200 });
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { Error: "Error While fetching User" },
      { status: 500 },
    );
  }
};

export const PUT = async (req: Request, { params }: PageProps) => {
  try {
    await connectDB();

    const { name: originalName } = await params;

    const body = await req.json();
    const { name, role, email } = body;

    const updateData: Partial<{ name: string; role: string; email: string }> =
      {};
    if (name) updateData.name = name;
    if (role) updateData.role = role;
    if (email) updateData.email = email;

    // Searching directly by the raw name variable, matching GET's approach
    const updatedUser = await User.findOneAndUpdate(
      { name: originalName },
      { $set: updateData },
      { new: true, runValidators: true },
    );

    if (!updatedUser) {
      return NextResponse.json({ message: "User not found" }, { status: 404 });
    }

    return NextResponse.json(
      { message: "User Updated Successfully", user: updatedUser },
      { status: 200 },
    );
  } catch (error) {
    console.error("Update Error:", error);
    return NextResponse.json({ error: "Error Updating User" }, { status: 500 });
  }
};

export const DELETE = async (req: Request, { params }: PageProps) => {
  try {
    await connectDB();
    const { name } = await params;

    // Find user by name and delete from MongoDB
    const deletedUser = await User.findOneAndDelete({ name: name });

    if (!deletedUser) {
      return NextResponse.json({ message: "User not found" }, { status: 404 });
    }

    return NextResponse.json(
      { message: "User deleted successfully", user: deletedUser },
      { status: 200 },
    );
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { error: "Error while deleting User" },
      { status: 500 },
    );
  }
};
