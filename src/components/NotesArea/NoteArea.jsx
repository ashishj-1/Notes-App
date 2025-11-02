import React from "react";
import NotesHeader from "./NotesHeader";
import NotesList from "./NotesList";
import NoteInput from "./NoteInput";
import "./NoteArea.css";

// Main notes area component
const NotesArea = ({
  selectedGroup,
  notes,
  newNote,
  setNewNote,
  onAddNote,
  onBackClick,
  isMobile,
}) => {
  return (
    <div className="notes-area">
      <NotesHeader
        selectedGroup={selectedGroup}
        onBackClick={onBackClick}
        isMobile={isMobile}
      />

      <NotesList notes={notes[selectedGroup.id]} />

      <NoteInput
        newNote={newNote}
        setNewNote={setNewNote}
        onAddNote={onAddNote}
      />
    </div>
  );
};

export default NotesArea;