import { NextResponse } from "next/server";
import { createLoanApplication } from "@/lib/database";
import { validateLoanApplication } from "@/lib/loan-application";

export const runtime = "nodejs";

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ message: "Please submit a valid enquiry." }, { status: 400 });
  }

  const validation = validateLoanApplication(body);
  if (!validation.success) {
    return NextResponse.json(
      { message: "Please check your details and try again.", errors: validation.errors },
      { status: 400 },
    );
  }

  try {
    const reference = createLoanApplication(validation.data);
    return NextResponse.json(
      { message: "Your enquiry has been received.", reference },
      { status: 201 },
    );
  } catch (error) {
    console.error("Unable to save loan enquiry:", error);
    return NextResponse.json(
      { message: "We could not save your enquiry. Please try again later." },
      { status: 500 },
    );
  }
}
