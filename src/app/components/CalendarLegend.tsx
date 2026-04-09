'use client';

import React from 'react';

export default function CalendarLegend() {
  return (
    <>
      <div className="calendar-legend">
        <div className="calendar-legend__item">
          <span className="calendar-legend__dot calendar-legend__dot--start" />
          <span>Start</span>
        </div>
        <div className="calendar-legend__item">
          <span className="calendar-legend__dot calendar-legend__dot--end" />
          <span>End</span>
        </div>
        <div className="calendar-legend__item">
          <span className="calendar-legend__dot calendar-legend__dot--range" />
          <span>Range</span>
        </div>
        <div className="calendar-legend__item">
          <span className="calendar-legend__dot calendar-legend__dot--today" />
          <span>Today</span>
        </div>
      </div>
      <div className="keyboard-hints">
        <span className="keyboard-hint"><kbd>←</kbd> Prev month</span>
        <span className="keyboard-hint"><kbd>→</kbd> Next month</span>
        <span className="keyboard-hint"><kbd>T</kbd> Today</span>
        <span className="keyboard-hint"><kbd>Esc</kbd> Clear</span>
      </div>
    </>
  );
}
