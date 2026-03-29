let tasks: string[] = [];

export async function GET() {
  return Response.json(tasks);
}

export async function POST(req: Request) {
  const body = await req.json();
  tasks.push(body.task);
  return Response.json({ message: "Task added" });
}