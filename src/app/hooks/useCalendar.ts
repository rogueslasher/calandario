'use client';

import { useState, useCallback, useEffect } from 'react';
import { isSameDay } from '../utils/calendar';

export interface NoteEntry {
  id: string;
  text: string;
  dateRange: { start: string; end: string | null };
  createdAt: string;
  color: string;
}

const NOTE_COLORS = [
  '#6366f1', '#ec4899', '#14b8a6', '#f59e0b', '#8b5cf6',
  '#ef4444', '#06b6d4', '#84cc16',
];

function getStorageKey(year: number, month: number): string {
  return `calendar-notes-${year}-${month}`;
}

export function useCalendar() {
  const today = new Date();
  const [currentYear, setCurrentYear] = useState(today.getFullYear());
  const [currentMonth, setCurrentMonth] = useState(today.getMonth());
  const [startDate, setStartDate] = useState<Date | null>(null);
  const [endDate, setEndDate] = useState<Date | null>(null);
  const [hoverDate, setHoverDate] = useState<Date | null>(null);
  const [notes, setNotes] = useState<NoteEntry[]>([]);
  const [isFlipping, setIsFlipping] = useState(false);
  const [flipDirection, setFlipDirection] = useState<'next' | 'prev'>('next');

  // Load notes from localStorage
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const key = getStorageKey(currentYear, currentMonth);
    const saved = localStorage.getItem(key);
    if (saved) {
      try {
        setNotes(JSON.parse(saved));
      } catch {
        setNotes([]);
      }
    } else {
      setNotes([]);
    }
  }, [currentYear, currentMonth]);

  // Save notes to localStorage
  const saveNotes = useCallback((updatedNotes: NoteEntry[]) => {
    setNotes(updatedNotes);
    if (typeof window !== 'undefined') {
      const key = getStorageKey(currentYear, currentMonth);
      localStorage.setItem(key, JSON.stringify(updatedNotes));
    }
  }, [currentYear, currentMonth]);

  const addNote = useCallback((text: string) => {
    const newNote: NoteEntry = {
      id: Date.now().toString(36) + Math.random().toString(36).slice(2),
      text,
      dateRange: {
        start: startDate ? startDate.toISOString() : new Date(currentYear, currentMonth, 1).toISOString(),
        end: endDate ? endDate.toISOString() : null,
      },
      createdAt: new Date().toISOString(),
      color: NOTE_COLORS[Math.floor(Math.random() * NOTE_COLORS.length)],
    };
    saveNotes([...notes, newNote]);
  }, [startDate, endDate, notes, saveNotes, currentYear, currentMonth]);

  const deleteNote = useCallback((id: string) => {
    saveNotes(notes.filter(n => n.id !== id));
  }, [notes, saveNotes]);

  const goToMonth = useCallback((direction: 'next' | 'prev') => {
    setIsFlipping(true);
    setFlipDirection(direction);
    setTimeout(() => {
      if (direction === 'next') {
        if (currentMonth === 11) {
          setCurrentMonth(0);
          setCurrentYear(y => y + 1);
        } else {
          setCurrentMonth(m => m + 1);
        }
      } else {
        if (currentMonth === 0) {
          setCurrentMonth(11);
          setCurrentYear(y => y - 1);
        } else {
          setCurrentMonth(m => m - 1);
        }
      }
      setStartDate(null);
      setEndDate(null);
      setHoverDate(null);
      setTimeout(() => setIsFlipping(false), 400);
    }, 300);
  }, [currentMonth]);

  const handleDateClick = useCallback((date: Date) => {
    if (!startDate || (startDate && endDate)) {
      // Start fresh selection
      setStartDate(date);
      setEndDate(null);
    } else {
      // Set end date
      if (date.getTime() < startDate.getTime()) {
        setEndDate(startDate);
        setStartDate(date);
      } else if (isSameDay(date, startDate)) {
        setEndDate(date);
      } else {
        setEndDate(date);
      }
    }
  }, [startDate, endDate]);

  const clearSelection = useCallback(() => {
    setStartDate(null);
    setEndDate(null);
    setHoverDate(null);
  }, []);

  const goToToday = useCallback(() => {
    const now = new Date();
    setCurrentYear(now.getFullYear());
    setCurrentMonth(now.getMonth());
    setStartDate(null);
    setEndDate(null);
  }, []);

  return {
    currentYear,
    currentMonth,
    startDate,
    endDate,
    hoverDate,
    notes,
    isFlipping,
    flipDirection,
    setHoverDate,
    handleDateClick,
    goToMonth,
    addNote,
    deleteNote,
    clearSelection,
    goToToday,
  };
}
