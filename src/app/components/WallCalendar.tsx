'use client';

import React, { useEffect, useCallback } from 'react';
import { useCalendar } from '../hooks/useCalendar';
import CalendarHero from './CalendarHero';
import SpiralBinding from './SpiralBinding';
import CalendarNav from './CalendarNav';
import CalendarGrid from './CalendarGrid';
import CalendarLegend from './CalendarLegend';
import NotesPanel from './NotesPanel';

export default function WallCalendar() {
  const {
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
  } = useCalendar();

  // Keyboard navigation
  const handleKeyboard = useCallback((e: KeyboardEvent) => {
    // Don't capture keys when typing in textarea/input
    const target = e.target as HTMLElement;
    if (target.tagName === 'TEXTAREA' || target.tagName === 'INPUT') return;

    switch (e.key) {
      case 'ArrowLeft':
        e.preventDefault();
        goToMonth('prev');
        break;
      case 'ArrowRight':
        e.preventDefault();
        goToMonth('next');
        break;
      case 't':
      case 'T':
        e.preventDefault();
        goToToday();
        break;
      case 'Escape':
        e.preventDefault();
        clearSelection();
        break;
    }
  }, [goToMonth, goToToday, clearSelection]);

  useEffect(() => {
    window.addEventListener('keydown', handleKeyboard);
    return () => window.removeEventListener('keydown', handleKeyboard);
  }, [handleKeyboard]);

  return (
    <div className="calendar-wrapper">
      <main className="wall-calendar" id="wall-calendar">
        <SpiralBinding />
        <CalendarHero
          year={currentYear}
          month={currentMonth}
          isFlipping={isFlipping}
          flipDirection={flipDirection}
        />
        <CalendarNav
          year={currentYear}
          month={currentMonth}
          startDate={startDate}
          endDate={endDate}
          onPrev={() => goToMonth('prev')}
          onNext={() => goToMonth('next')}
          onToday={goToToday}
          onClear={clearSelection}
        />
        <CalendarGrid
          year={currentYear}
          month={currentMonth}
          startDate={startDate}
          endDate={endDate}
          hoverDate={hoverDate}
          notes={notes}
          onDateClick={handleDateClick}
          onDateHover={setHoverDate}
        />
        <CalendarLegend />
      </main>

      <NotesPanel
        notes={notes}
        startDate={startDate}
        endDate={endDate}
        onAddNote={addNote}
        onDeleteNote={deleteNote}
      />
    </div>
  );
}
