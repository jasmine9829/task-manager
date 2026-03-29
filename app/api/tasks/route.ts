export const dynamic = "force-dynamic";

let tasks: string[] = [];

export async function GET() {
  return Response.json(tasks);
}

export async function POST(req: Request) {
  const body = await req.json();
  tasks.push(body.task);
  return Response.json({ message: "Task added" });
}

export async function DELETE(req: Request) {
  const body = await req.json();
  const index = body.index;

  tasks = tasks.filter((_, i) => i !== index);

  return Response.json({ message: "Task deleted" });
}