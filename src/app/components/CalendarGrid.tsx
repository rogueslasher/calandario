'use client';

import React, { useMemo } from 'react';
import {
  DAY_NAMES,
  getDaysInMonth,
  getFirstDayOfMonth,
  isToday,
  isSameDay,
  isDateInRange,
  getHoliday,
} from '../utils/calendar';
import { NoteEntry } from '../hooks/useCalendar';

interface CalendarGridProps {
  year: number;
  month: number;
  startDate: Date | null;
  endDate: Date | null;
  hoverDate: Date | null;
  notes: NoteEntry[];
  onDateClick: (date: Date) => void;
  onDateHover: (date: Date | null) => void;
}

export default function CalendarGrid({
  year, month, startDate, endDate, hoverDate, notes, onDateClick, onDateHover,
}: CalendarGridProps) {
  const daysInMonth = getDaysInMonth(year, month);
  const firstDay = getFirstDayOfMonth(year, month);

  // Build dates with note markers
  const noteDates = useMemo(() => {
    const set = new Set<number>();
    notes.forEach(n => {
      const start = new Date(n.dateRange.start);
      if (start.getMonth() === month && start.getFullYear() === year) {
        set.add(start.getDate());
      }
      if (n.dateRange.end) {
        const end = new Date(n.dateRange.end);
        if (end.getMonth() === month && end.getFullYear() === year) {
          set.add(end.getDate());
        }
      }
    });
    return set;
  }, [notes, month, year]);

  const effectiveEnd = endDate || (startDate && hoverDate && hoverDate.getTime() > startDate.getTime() ? hoverDate : null);

  const cells: React.ReactNode[] = [];

  // Empty cells for offset
  for (let i = 0; i < firstDay; i++) {
    cells.push(<div key={`empty-${i}`} className="day-cell day-cell--empty" />);
  }

  for (let day = 1; day <= daysInMonth; day++) {
    const date = new Date(year, month, day);
    const dayOfWeek = (firstDay + day - 1) % 7; // 0=Mon...6=Sun
    const isWeekend = dayOfWeek >= 5;
    const today = isToday(year, month, day);
    const holiday = getHoliday(month, day);

    const isStart = startDate ? isSameDay(date, startDate) : false;
    const isEnd = endDate ? isSameDay(date, endDate) : false;
    const inRange = isDateInRange(date, startDate, effectiveEnd);
    const isHoverPreview = !endDate && startDate && hoverDate && 
      !isSameDay(date, startDate) &&
      isDateInRange(date, startDate, hoverDate) &&
      hoverDate.getTime() > startDate.getTime();

    const hasNote = noteDates.has(day);

    const classNames = [
      'day-cell',
      today ? 'day-cell--today' : '',
      isWeekend ? 'day-cell--weekend' : '',
      isStart ? 'day-cell--start' : '',
      isEnd ? 'day-cell--end' : '',
      inRange ? 'day-cell--in-range' : '',
      isHoverPreview ? 'day-cell--hover-preview' : '',
    ].filter(Boolean).join(' ');

    cells.push(
      <button
        key={day}
        className={classNames}
        onClick={() => onDateClick(date)}
        onMouseEnter={() => onDateHover(date)}
        onMouseLeave={() => onDateHover(null)}
        aria-label={`${day} ${holiday ? `- ${holiday.name}` : ''}`}
        title={holiday ? `${holiday.emoji} ${holiday.name}` : undefined}
        id={`day-${year}-${month}-${day}`}
      >
        {holiday && <span className="day-cell__holiday">{holiday.emoji}</span>}
        <span>{day}</span>
        {hasNote && <span className="day-cell__note-dot" />}
      </button>
    );
  }

  return (
    <div className="calendar-grid">
      <div className="calendar-grid__header">
        {DAY_NAMES.map(name => (
          <div key={name} className="calendar-grid__day-label">{name}</div>
        ))}
      </div>
      <div className="calendar-grid__body">
        {cells}
      </div>
    </div>
  );
}
