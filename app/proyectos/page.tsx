"use client";

import { Proyecto } from "@/types/proyecto.type";
import { useEffect, useState } from "react";

export default function Home() {
    const [proyectos, setProyectos] = useState<Proyecto[]>([]);

    useEffect(() => {
        fetch("/api/proyectos")
            .then(res => res.json())
            .then(data => setProyectos(data));
    }, []);

  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
        <main className="flex flex-1 w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
            {proyectos.map((proyecto) => (
                <div key={proyecto.id} className="mb-8 border rounded-lg p-4 shadow-md bg-gray-100 dark:bg-gray-800">
                    <h2 className="text-xl font-bold">{proyecto.title}</h2>
                    <p className="text-gray-600 dark:text-gray-400">{proyecto.description}</p>
                </div>
            ))}
        </main>
    </div>
  );

}
