'use client';

import React, { useState } from 'react';
import { NoteEntry } from '../hooks/useCalendar';
import { formatDateRange } from '../utils/calendar';

interface NotesPanelProps {
  notes: NoteEntry[];
  startDate: Date | null;
  endDate: Date | null;
  onAddNote: (text: string) => void;
  onDeleteNote: (id: string) => void;
}

export default function NotesPanel({ notes, startDate, endDate, onAddNote, onDeleteNote }: NotesPanelProps) {
  const [noteText, setNoteText] = useState('');

  const handleAdd = () => {
    const trimmed = noteText.trim();
    if (!trimmed) return;
    onAddNote(trimmed);
    setNoteText('');
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) {
      handleAdd();
    }
  };

  const formatNoteDate = (note: NoteEntry) => {
    const start = new Date(note.dateRange.start);
    const end = note.dateRange.end ? new Date(note.dateRange.end) : null;
    return formatDateRange(start, end);
  };

  return (
    <aside className="notes-panel" id="notes-panel">
      <div className="notes-panel__header">
        <h2 className="notes-panel__title">Notes</h2>
        {notes.length > 0 && (
          <span className="notes-panel__count">{notes.length}</span>
        )}
      </div>

      {(startDate || endDate) && (
        <div className="notes-panel__selection-info">
          <span className="notes-panel__selection-icon">📌</span>
          <span className="notes-panel__selection-text">
            {formatDateRange(startDate, endDate)}
          </span>
        </div>
      )}

      <div className="notes-panel__input-area">
        <textarea
          id="note-input"
          className="notes-panel__textarea"
          placeholder={startDate ? 'Add a note for selected dates...' : 'Select dates and add a note...'}
          value={noteText}
          onChange={(e) => setNoteText(e.target.value)}
          onKeyDown={handleKeyDown}
          rows={3}
        />
        <button
          className="notes-panel__add-btn"
          onClick={handleAdd}
          disabled={!noteText.trim()}
          id="add-note-btn"
        >
          Add Note
        </button>
      </div>

      <div className="notes-list">
        {notes.length === 0 ? (
          <div className="notes-empty">
            <div className="notes-empty__icon">📝</div>
            <p className="notes-empty__text">
              No notes yet.<br />
              Select a date range and jot something down!
            </p>
          </div>
        ) : (
          [...notes].reverse().map(note => (
            <div key={note.id} className="note-card" id={`note-${note.id}`}>
              <div 
                className="note-card__color-bar" 
                style={{ background: note.color }} 
              />
              <p className="note-card__text">{note.text}</p>
              <div className="note-card__meta">
                <span className="note-card__date">{formatNoteDate(note)}</span>
                <button
                  className="note-card__delete"
                  onClick={() => onDeleteNote(note.id)}
                  aria-label="Delete note"
                  title="Delete note"
                >
                  ✕
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </aside>
  );
}
