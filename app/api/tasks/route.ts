import { sql } from "@/lib/db";

export async function GET() {
  const tasks = await sql`SELECT * FROM tasks ORDER BY id DESC`;
  return Response.json(tasks);
}

export async function POST(req: Request) {
  const body = await req.json();

  await sql`
    INSERT INTO tasks (text)
    VALUES (${body.task})
  `;

  return Response.json({ message: "Task added" });
}

export async function DELETE(req: Request) {
  const body = await req.json();

  await sql`
    DELETE FROM tasks
    WHERE id = ${body.id}
  `;

  return Response.json({ message: "Task deleted" });
}