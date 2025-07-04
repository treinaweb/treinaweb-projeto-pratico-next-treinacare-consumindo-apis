import { getUser } from "@/backend/service/auth.service";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    const user = await getUser();
    return NextResponse.json(user);
  } catch (error) {
    console.error("Error fetching user:", error);
    return NextResponse.json(
      { error: "Não logado"},
      { status: 401 }
    );
  }
}