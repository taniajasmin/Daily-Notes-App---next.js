import { prisma } from "@/lib/prisma";


// GET ALL NOTES
export async function GET() {

  const notes =
    await prisma.note.findMany({

      orderBy: {
        id: "desc",
      },
    });

  return Response.json(notes);
}


// CREATE NOTE
export async function POST(req) {

  const body = await req.json();

  const note =
    await prisma.note.create({

      data: {
        title: body.title,
        content: body.content,
      },
    });

  return Response.json(note);
}


// Update Note
export async function PUT(req, { params }) {

  const body = await req.json();

  const note =
    await prisma.note.update({

      where: {
        id: Number(params.id),
      },

      data: {
        title: body.title,
        content: body.content,
      },
    });

  return Response.json(note);
}

