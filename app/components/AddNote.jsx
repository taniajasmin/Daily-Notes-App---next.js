"use client";

import { useState } from "react";

export default function AddNote() {

  const [title, setTitle] = useState("");

  const [content, setContent] = useState("");

  async function addNote() {

    await fetch("/api/notes", {

      method: "POST",

      headers: {
        "Content-Type": "application/json",
      },

      body: JSON.stringify({
        title,
        content,
      }),
    });

    location.reload();
  }

  return (

    <div className="mb-10">

      <input
        className="border p-2 mr-2"
        placeholder="Title"
        value={title}
        onChange={(e) =>
          setTitle(e.target.value)
        }
      />

      <input
        className="border p-2 mr-2"
        placeholder="Content"
        value={content}
        onChange={(e) =>
          setContent(e.target.value)
        }
      />

      <button
        onClick={addNote}
        className="bg-black text-white px-4 py-2"
      >
        Add Note
      </button>

    </div>
  );
}