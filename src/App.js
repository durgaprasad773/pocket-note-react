import React, { useState, useEffect } from 'react';
import './App.css';
import Sidebar from './components/Sidebar/Sidebar';
import NotesView from './components/NotesView/NotesView';
import WelcomeScreen from './components/WelcomeScreen/WelcomeScreen';

function App() {
  const [groups, setGroups] = useState([]);
  const [selectedGroup, setSelectedGroup] = useState(null);

  // Load groups from localStorage on mount
  useEffect(() => {
    const savedGroups = localStorage.getItem('pocketNotesGroups');
    if (savedGroups) {
      setGroups(JSON.parse(savedGroups));
    }
  }, []);

  // Save groups to localStorage whenever they change
  useEffect(() => {
    if (groups.length > 0) {
      localStorage.setItem('pocketNotesGroups', JSON.stringify(groups));
    }
  }, [groups]);

  const addGroup = (groupName, color) => {
    const newGroup = {
      id: Date.now(),
      name: groupName,
      color: color,
      notes: []
    };
    setGroups([...groups, newGroup]);
  };

  const addNote = (groupId, noteText) => {
    const updatedGroups = groups.map(group => {
      if (group.id === groupId) {
        const newNote = {
          id: Date.now(),
          text: noteText,
          timestamp: new Date()
        };
        return { ...group, notes: [...group.notes, newNote] };
      }
      return group;
    });
    setGroups(updatedGroups);
    
    // Update selectedGroup to reflect the new note
    if (selectedGroup && selectedGroup.id === groupId) {
      const updatedSelectedGroup = updatedGroups.find(g => g.id === groupId);
      setSelectedGroup(updatedSelectedGroup);
    }
  };

  return (
    <div className="app">
      <Sidebar 
        groups={groups}
        selectedGroup={selectedGroup}
        onGroupSelect={setSelectedGroup}
        onAddGroup={addGroup}
      />
      {selectedGroup ? (
        <NotesView 
          group={selectedGroup}
          onAddNote={addNote}
          onBack={() => setSelectedGroup(null)}
        />
      ) : (
        <WelcomeScreen />
      )}
    </div>
  );
}

export default App;
