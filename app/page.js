import { prisma } from "@/lib/prisma";

import AddNote from "./components/AddNote";
import EditNote from "./components/EditNote";

export default async function Home() {

  const notes =
    await prisma.note.findMany({

      orderBy: {
        id: "desc",
      },
    });

  return (

    <div className="p-10">

      <h1 className="text-2xl font-bold mb-5">
        Notes App
      </h1>

      <AddNote />

      {notes.map((note) => (
        <div
          key={note.id}
          className="border p-4 mb-4 rounded"
        >
          <h2 className="text-xl font-bold">
            {note.title}
          </h2>

          <p>{note.content}</p>

          <EditNote note={note} />
        </div>
      ))}

    </div>
  );
}