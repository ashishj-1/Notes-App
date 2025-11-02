import React, { useState } from 'react';
import Sidebar from './components/Sidebar/Sidebar';
import NotesArea from './components/NotesArea/NoteArea.jsx';
import EmptyState from './components/EmptyState/EmptyState';
import { useLocalStorage } from './hooks/useLocalStorage.js';
import { useResponsive } from './hooks/useResponsive.js';
import { STORAGE_KEYS } from './utils/constants.js';
import './App.css';

console.log('STORAGE_KEYS:', STORAGE_KEYS);

// Main application component
const App = () => {
  const [groups, setGroups] = useLocalStorage(STORAGE_KEYS.GROUPS, []);
  const [notes, setNotes] = useLocalStorage(STORAGE_KEYS.NOTES, {});
  const [selectedGroup, setSelectedGroup] = useState(null);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [newNote, setNewNote] = useState('');
  const [showNotes, setShowNotes] = useState(false);
  const { isMobile } = useResponsive();

  // Handle group creation
  const handleCreateGroup = (newGroup) => {
    const updatedGroups = [...groups, newGroup];
    setGroups(updatedGroups);
    setNotes(prev => ({ ...prev, [newGroup.id]: [] }));
  };

  // Handle group selection
  const handleGroupSelect = (group) => {
    setSelectedGroup(group);
    if (isMobile) {
      setShowNotes(true);
    }
  };

  // Handle adding new note
  const handleAddNote = () => {
    if (!newNote.trim() || !selectedGroup) return;

    const note = {
      id: Date.now(),
      content: newNote.trim(),
      timestamp: Date.now()
    };

    const updatedNotes = {
      ...notes,
      [selectedGroup.id]: [...(notes[selectedGroup.id] || []), note]
    };

    setNotes(updatedNotes);
    setNewNote('');
  };

  // Handle back navigation on mobile
  const handleBackClick = () => {
    setShowNotes(false);
    setSelectedGroup(null);
  };

  return (
    <div className="app">
      {/* Sidebar Component */}
      <Sidebar
        groups={groups}
        selectedGroup={selectedGroup}
        onGroupSelect={handleGroupSelect}
        showCreateModal={showCreateModal}
        setShowCreateModal={setShowCreateModal}
        onCreateGroup={handleCreateGroup}
        isMobile={isMobile}
        showNotes={showNotes}
      />

      {/* Main Content Area */}
      <div className={`main-content ${isMobile && !showNotes ? 'hidden' : ''}`}>
        {selectedGroup ? (
          <NotesArea
            selectedGroup={selectedGroup}
            notes={notes}
            newNote={newNote}
            setNewNote={setNewNote}
            onAddNote={handleAddNote}
            onBackClick={handleBackClick}
            isMobile={isMobile}
          />
        ) : (
          <EmptyState />
        )}
      </div>
    </div>
  );
};

export default App;