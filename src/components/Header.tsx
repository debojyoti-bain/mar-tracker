// src/components/Header.tsx
import React from 'react';

interface HeaderProps {
  /** The aggregated total score/amount */
  readonly totalPoints: number;
  /** Total count of recorded logs */
  readonly entryCount: number;
  /** Unit of measurement (e.g. "pts" for MAR, "₹" for expenses) */
  readonly unit?: string;
}

export const Header: React.FC<HeaderProps> = ({ 
  totalPoints, 
  entryCount, 
  unit = 'pts' 
}) => {
  return (
    <header className="ledger-header">
      <div className="header-brand">
        <h1 className="app-title">MarTracker</h1>
        <p className="app-subtitle">Event-Tagged Activity & Credit Ledger</p>
      </div>

      <div className="running-total-card">
        <span className="total-label">Cumulative Total</span>
        <div className="total-display" aria-live="polite">
          <span className="total-number">{totalPoints}</span>
          <span className="total-unit">{unit}</span>
        </div>
        <span className="entry-counter">
          {entryCount} {entryCount === 1 ? 'activity logged' : 'activities logged'}
        </span>
      </div>
    </header>
  );
};
