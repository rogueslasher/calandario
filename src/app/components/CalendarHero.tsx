'use client';

import React from 'react';
import { MONTH_IMAGES, MONTH_NAMES } from '../utils/calendar';

interface CalendarHeroProps {
  year: number;
  month: number;
  isFlipping: boolean;
  flipDirection: 'next' | 'prev';
}

export default function CalendarHero({ year, month, isFlipping, flipDirection }: CalendarHeroProps) {
  const imageSrc = MONTH_IMAGES[month];
  const monthName = MONTH_NAMES[month];

  const wrapperClass = [
    'calendar-hero__image-wrapper',
    isFlipping && flipDirection === 'next' ? 'flipping-next' : '',
    isFlipping && flipDirection === 'prev' ? 'flipping-prev' : '',
  ].filter(Boolean).join(' ');

  return (
    <div className="calendar-hero">
      <div className={wrapperClass}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img 
          className="calendar-hero__img"
          src={imageSrc} 
          alt={`${monthName} ${year} calendar`}
          loading="eager"
        />
        <div className="calendar-hero__overlay">
          <span className="calendar-hero__year">{year}</span>
          <h1 className="calendar-hero__month">{monthName}</h1>
        </div>
      </div>
    </div>
  );
}
