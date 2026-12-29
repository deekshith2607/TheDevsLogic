import { NextResponse } from "next/server";

const allowedHelp = new Set([
  "Business problem",
  "Product idea",
  "Existing system",
  "Not sure yet",
]);
const allowedProjectTypes = new Set([
  "Website or landing page",
  "Web application",
  "Mobile app development (iOS & Android)",
  "Backend or API",
  "Workflow automation",
  "Dashboard or management system",
  "Existing product improvement",
  "Other",
]);
const clean = (value: unknown) =>
  typeof value === "string" ? value.trim() : "";

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { message: "Please submit the form again." },
      { status: 400 },
    );
  }
  if (!body || typeof body !== "object")
    return NextResponse.json(
      { message: "Please check the form fields and try again." },
      { status: 400 },
    );

  const fields = body as Record<string, unknown>;
  const name = clean(fields.name);
  const email = clean(fields.email);
  const description = clean(fields.description);
  const needHelpWith = clean(fields.needHelpWith);
  const projectType = clean(fields.projectType);
  const budget = clean(fields.budget);
  if (clean(fields.website))
    return NextResponse.json({
      message: "Thanks. Your message has been received.",
    });
  if (name.length < 2 || name.length > 100)
    return NextResponse.json(
      { message: "Enter a name between 2 and 100 characters." },
      { status: 400 },
    );
  if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
    return NextResponse.json(
      { message: "Enter a valid email address." },
      { status: 400 },
    );
  if (description.length < 10 || description.length > 5000)
    return NextResponse.json(
      {
        message: "Project description must be between 10 and 5,000 characters.",
      },
      { status: 400 },
    );
  if (needHelpWith && !allowedHelp.has(needHelpWith))
    return NextResponse.json(
      { message: "Choose a valid help category." },
      { status: 400 },
    );
  if (projectType && !allowedProjectTypes.has(projectType))
    return NextResponse.json(
      { message: "Choose a valid project type." },
      { status: 400 },
    );
  if (budget.length > 100)
    return NextResponse.json(
      { message: "Keep your budget under 100 characters." },
      { status: 400 },
    );

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL ?? "deekshitho2607@gmail.com";
  const from = process.env.CONTACT_FROM_EMAIL;
  if (from?.includes("a-sender-on-your-verified-domain"))
    return NextResponse.json(
      {
        message:
          "Email sender setup is incomplete. Replace CONTACT_FROM_EMAIL with a real sender address on a domain verified with Resend.",
      },
      { status: 503 },
    );
  if (!apiKey || !to || !from)
    return NextResponse.json(
      {
        message:
          "The contact form is not connected to email yet. Please try again later.",
      },
      { status: 503 },
    );

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: email,
        subject: `TheDevsLogic enquiry from ${name}`,
        text: [
          `Name: ${name}`,
          `Email: ${email}`,
          `Need: ${needHelpWith || "Not specified"}`,
          `Project type: ${projectType || "Not specified"}`,
          `Budget: ${budget || "Not specified"}`,
          "",
          "Description:",
          description,
        ].join("\n"),
      }),
      signal: AbortSignal.timeout(10000),
    });
    if (!response.ok) {
      let providerError = "unknown";
      try {
        const result: unknown = await response.json();
        if (result && typeof result === "object" && "name" in result) {
          const name = result.name;
          if (typeof name === "string") providerError = name.slice(0, 80);
        }
      } catch {
        providerError = "unreadable provider response";
      }
      console.error("Resend contact email failed", {
        status: response.status,
        error: providerError,
      });
      return NextResponse.json(
        {
          message:
            "We couldn’t deliver your message right now. Please try again later.",
        },
        { status: 502 },
      );
    }
    return NextResponse.json({
      message: "Your message has been delivered. Thank you for reaching out.",
    });
  } catch {
    return NextResponse.json(
      {
        message:
          "We couldn’t deliver your message right now. Please try again later.",
      },
      { status: 502 },
    );
  }
}
