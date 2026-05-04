import { Proyecto } from "@/types/proyecto.type";

export const proyectos: Proyecto[] = [
    {
        id: 1,
        title: 'Proyecto 1',
        description: 'Descripción del proyecto 1',
        slug: 'proyecto-1',
        image: 'https://via.placeholder.com/150',
    },
    {
        id: 2,
        title: 'Proyecto 2',
        slug: 'proyecto-2',
        description: 'Descripción del proyecto 2',
        image: 'https://via.placeholder.com/150',
    },
    {
        id: 3,
        title: 'Proyecto 3',
        description: 'Descripción del proyecto 3',
        slug: 'proyecto-3',
        image: 'https://via.placeholder.com/150',
    },
];

export async function GET(request: Request) {
    return new Response(JSON.stringify(proyectos), {
        status: 200,
        headers: { 'Content-Type': 'application/json' }
    });
};

export async function POST(request: Request) {
    const newProyecto: Proyecto = await request.json();
    newProyecto.id = proyectos.length + 1;
    proyectos.push(newProyecto);
    return new Response(JSON.stringify(newProyecto), {
        status: 201,
        headers: { 'Content-Type': 'application/json' }
    });
};