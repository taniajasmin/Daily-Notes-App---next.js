"use client";

import { useState } from "react";

export default function EditNote({ note }) {

  const [editing, setEditing] =
    useState(false);

  const [title, setTitle] =
    useState(note.title);

  const [content, setContent] =
    useState(note.content);

  async function updateNote() {

    await fetch(`/api/notes/${note.id}`, {

      method: "PUT",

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

  if (editing) {

    return (

      <div className="mt-4">

        <input
          className="border p-2 mr-2"
          value={title}
          onChange={(e) =>
            setTitle(e.target.value)
          }
        />

        <input
          className="border p-2 mr-2"
          value={content}
          onChange={(e) =>
            setContent(e.target.value)
          }
        />

        <button
          onClick={updateNote}
          className="bg-blue-500 text-white px-3 py-2"
        >
          Save
        </button>

      </div>
    );
  }

  return (

    <button
      onClick={() => setEditing(true)}
      className="bg-green-500 text-white px-3 py-2 mt-3"
    >
      Edit
    </button>
  );
}