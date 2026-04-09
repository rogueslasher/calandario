'use client';

import React from 'react';

export default function SpiralBinding() {
  const holes = Array.from({ length: 20 }, (_, i) => i);
  return (
    <div className="spiral-binding">
      {holes.map(i => (
        <div key={i} className="spiral-hole" />
      ))}
    </div>
  );
}
