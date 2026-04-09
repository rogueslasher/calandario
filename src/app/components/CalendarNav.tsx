'use client';

import React from 'react';
import { MONTH_NAMES, formatDateRange } from '../utils/calendar';

interface CalendarNavProps {
  year: number;
  month: number;
  startDate: Date | null;
  endDate: Date | null;
  onPrev: () => void;
  onNext: () => void;
  onToday: () => void;
  onClear: () => void;
}

export default function CalendarNav({
  year, month, startDate, endDate, onPrev, onNext, onToday, onClear,
}: CalendarNavProps) {
  const hasSelection = startDate !== null;

  return (
    <div className="calendar-nav">
      <button
        className="calendar-nav__btn"
        onClick={onPrev}
        aria-label="Previous month"
        id="prev-month-btn"
      >
        ‹
      </button>

      <div className="calendar-nav__center">
        <button
          className="calendar-nav__today-btn"
          onClick={onToday}
          id="today-btn"
        >
          Today
        </button>

        {hasSelection && (
          <div className="calendar-nav__selection-badge">
            <span>{formatDateRange(startDate, endDate)}</span>
            <button
              className="calendar-nav__clear-btn"
              onClick={onClear}
              aria-label="Clear selection"
              title="Clear selection"
            >
              ✕
            </button>
          </div>
        )}
      </div>

      <button
        className="calendar-nav__btn"
        onClick={onNext}
        aria-label="Next month"
        id="next-month-btn"
      >
        ›
      </button>
    </div>
  );
}
