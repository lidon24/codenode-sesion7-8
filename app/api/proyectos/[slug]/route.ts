import { proyectos } from "../route";

export async function GET(
  request: Request,
   { params }: { params: Promise<{ slug: string }> }
) {
  const slug = (await params).slug;
  const proyecto = proyectos.find(p => p.slug === slug);
  return new Response(JSON.stringify(proyecto), {
    status: 200,
    headers: { 'Content-Type': 'application/json' }
  });
};