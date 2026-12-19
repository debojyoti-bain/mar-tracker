// src/components/QuickAddPanel.tsx
import React, { useState } from 'react';
import type { QuickActionButton } from '../types/ledger';

interface QuickAddPanelProps {
  /** List of configurable quick-action buttons */
  readonly buttons: QuickActionButton[];
  /** Handler to log an entry when a quick button is clicked */
  readonly onQuickAdd: (points: number, title?: string) => void;
  /** Handler to create a new custom quick-action button */
  readonly onAddButton: (label: string, points: number) => void;
  /** Handler to delete a quick-action button */
  readonly onDeleteButton: (id: string) => void;
}

export const QuickAddPanel: React.FC<QuickAddPanelProps> = ({
  buttons,
  onQuickAdd,
  onAddButton,
  onDeleteButton,
}) => {
  // Local UI state for the "New Button" mini-form
  const [isCreating, setIsCreating] = useState(false);
  const [newLabel, setNewLabel] = useState('');
  const [newPoints, setNewPoints] = useState('');

  const handleButtonClick = (button: QuickActionButton) => {
    // Prompt the user for an activity or certificate name
    const input = window.prompt(
      `Logging +${button.points} points for "${button.label}".\nEnter certificate/activity name (or leave empty for default):`
    );

    // If user didn't hit 'Cancel' in prompt
    if (input !== null) {
      onQuickAdd(button.points, input);
    }
  };

  const handleCreateSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const pointsNum = parseFloat(newPoints);

    if (isNaN(pointsNum) || pointsNum <= 0) {
      alert('Please enter a valid positive point value.');
      return;
    }

    onAddButton(newLabel.trim() || `+${pointsNum}`, pointsNum);
    setNewLabel('');
    setNewPoints('');
    setIsCreating(false);
  };

  return (
    <section className="quick-add-panel">
      <div className="panel-header">
        <h2 className="panel-title">Quick Add Points</h2>
        <button
          type="button"
          className="btn-text-action"
          onClick={() => setIsCreating(!isCreating)}
        >
          {isCreating ? '✕ Cancel' : '+ Custom Button'}
        </button>
      </div>

      {isCreating && (
        <form className="custom-button-form" onSubmit={handleCreateSubmit}>
          <input
            type="text"
            placeholder="Label (e.g., Hackathon)"
            value={newLabel}
            onChange={(e) => setNewLabel(e.target.value)}
            className="input-field"
          />
          <input
            type="number"
            step="any"
            placeholder="Points (e.g., 25)"
            value={newPoints}
            onChange={(e) => setNewPoints(e.target.value)}
            className="input-field points-input"
            required
          />
          <button type="submit" className="btn-primary">
            Save Button
          </button>
        </form>
      )}

      <div className="buttons-grid">
        {buttons.map((btn) => (
          <div key={btn.id} className="quick-btn-wrapper">
            <button
              type="button"
              className="quick-add-btn"
              onClick={() => handleButtonClick(btn)}
            >
              <span className="btn-points">+{btn.points}</span>
              <span className="btn-label">{btn.label}</span>
            </button>
            <button
              type="button"
              className="delete-pill-btn"
              title="Delete button preset"
              onClick={() => onDeleteButton(btn.id)}
            >
              ×
            </button>
          </div>
        ))}
      </div>
    </section>
  );
};
