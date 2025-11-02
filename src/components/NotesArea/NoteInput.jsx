import React, { useEffect, useRef } from "react";
import "./NoteInput.css";
import arrowIcon from "./arrow.png";

const NoteInput = ({ newNote, setNewNote, onAddNote }) => {
  const textareaRef = useRef();

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.focus();
    }
  }, []);

  const handleKeyPress = (e) => {
    if (e.key == "Enter" && !e.shiftKey) {
      e.preventDefault();
      onAddNote();
    }
  };

  return (
    <div className="note-input-conatiner">
      <div className="note-area">
        <textarea
          ref={textareaRef}
          value={newNote}
          onChange={(e) => setNewNote(e.target.value)}
          onKeyDown={handleKeyPress}
          placeholder="Enter your text here..........."
          className="note-textarea"
          rows="3"
        />
        <button
          onClick={onAddNote}
          disabled={!newNote.trim()}
          className={`send-button ${newNote.trim() ? "active" : ""}`}
        >
          <img className="arrow-icon" src={arrowIcon} alt="" />
        </button>
      </div>
    </div>
  );
};

export default NoteInput;