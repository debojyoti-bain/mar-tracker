// src/components/Timeline.tsx
import React, { useState } from 'react';
import type { AcademicYearGroup, LedgerEntry } from '../types/ledger';

interface TimelineProps {
  readonly groups: AcademicYearGroup[];
  readonly onUpdateEntry: (id: string, updates: Partial<LedgerEntry>) => void;
  readonly onDeleteEntry: (id: string) => void;
  readonly unit?: string;
}

export const Timeline: React.FC<TimelineProps> = ({
  groups,
  onUpdateEntry,
  onDeleteEntry,
  unit = 'pts',
}) => {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editTitle, setEditTitle] = useState('');
  const [editPoints, setEditPoints] = useState('');
  const [editDate, setEditDate] = useState('');

  const startEditing = (entry: LedgerEntry) => {
    setEditingId(entry.id);
    setEditTitle(entry.title);
    setEditPoints(entry.points.toString());
    setEditDate(entry.date);
  };

  const cancelEditing = () => {
    setEditingId(null);
  };

  const saveEdit = (id: string) => {
    const pointsNum = parseFloat(editPoints);
    if (isNaN(pointsNum)) {
      alert('Points must be a valid number.');
      return;
    }

    onUpdateEntry(id, {
      title: editTitle.trim() || 'Untitled Activity',
      points: pointsNum,
      date: editDate,
    });

    setEditingId(null);
  };

  if (groups.length === 0) {
    return (
      <div className="empty-state">
        <p className="empty-title">No activities recorded in this notebook.</p>
        <p className="empty-subtitle">Use the quick buttons on the left to log your first points.</p>
      </div>
    );
  }

  return (
    <section className="timeline-container">
      <div className="timeline-top-bar">
        <h2 className="timeline-heading">Activity Audit Log</h2>
        <button
          type="button"
          className="btn-print"
          onClick={() => window.print()}
          title="Print or Save official PDF report"
        >
          🖨️ Print Sheet
        </button>
      </div>

      {groups.map((group) => (
        <div key={group.academicYear} className="year-group">
          <div className="year-header">
            <h3 className="year-label">Academic Year: {group.academicYear}</h3>
            <span className="year-subtotal">
              Subtotal: <strong>{group.subtotal} {unit}</strong>
            </span>
          </div>

          <div className="entry-list">
            {group.entries.map((entry) => {
              const isEditing = editingId === entry.id;

              return (
                <div key={entry.id} className="entry-row">
                  {isEditing ? (
                    <div className="edit-mode-form">
                      <input
                        type="text"
                        value={editTitle}
                        onChange={(e) => setEditTitle(e.target.value)}
                        className="input-field edit-title"
                        placeholder="Activity name"
                      />
                      <input
                        type="number"
                        step="any"
                        value={editPoints}
                        onChange={(e) => setEditPoints(e.target.value)}
                        className="input-field edit-points"
                        placeholder="Points"
                      />
                      <input
                        type="date"
                        value={editDate}
                        onChange={(e) => setEditDate(e.target.value)}
                        className="input-field edit-date"
                      />
                      <button 
                        type="button" 
                        onClick={() => saveEdit(entry.id)} 
                        className="btn-save"
                      >
                        Save
                      </button>
                      <button 
                        type="button" 
                        onClick={cancelEditing} 
                        className="btn-cancel"
                      >
                        Cancel
                      </button>
                    </div>
                  ) : (
                    <div className="display-mode-row">
                      <div className="entry-info">
                        <span className="entry-title">{entry.title}</span>
                        <span className="entry-date">{entry.date}</span>
                      </div>

                      <div className="entry-actions">
                        <span className="entry-points-badge">
                          +{entry.points} {unit}
                        </span>
                        <button
                          type="button"
                          className="btn-icon"
                          title="Edit activity"
                          onClick={() => startEditing(entry)}
                        >
                          ✎
                        </button>
                        <button
                          type="button"
                          className="btn-icon delete"
                          title="Delete activity"
                          onClick={() => onDeleteEntry(entry.id)}
                        >
                          🗑
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      ))}
    </section>
  );
};
