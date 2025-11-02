import React from "react";
import { formDateTime } from "../../utils/helpers";
import "./NotesList.css";

const NotesList = ({ notes }) => {
  if (!notes || notes.length == 0) {
    return (
      <div className="notes-empty">
        <p>No notes yet. Start typing to create your first note!</p>
      </div>
    );
  }
  return (
    <div className="notes-list">
      {notes.map((note) => (
        <div key={note.id} className="note-item">
          <p className="note-content">{note.content}</p>
          <div className="note-meta">
            <span>{formDateTime(note.timestamp)}</span>
          </div>
        </div>
      ))}
    </div>
  );
};

export default NotesList;