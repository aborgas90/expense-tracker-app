import httpAppRequest from "@/helper/helper";
import { NextResponse } from "next/server";

export async function GET(req, res) {
  try {
    const response = await httpAppRequest(req, "/dashboard/last-transaction");
    return NextResponse.json(response);
  } catch (error) {
    return NextResponse.json(
      { message: error.message },
      { status: error.code || 500 }
    );
  }
}
