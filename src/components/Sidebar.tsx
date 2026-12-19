// src/components/Sidebar.tsx
import React, { useState } from 'react';
import type { Notebook } from '../types/ledger';

interface SidebarProps {
  readonly isOpen: boolean;
  readonly onClose: () => void;
  readonly notebooks: Notebook[];
  readonly activeNotebookId: string;
  readonly onSwitchNotebook: (id: string) => void;
  readonly onCreateNotebook: (name: string, unit: string) => void;
  readonly onDeleteNotebook: (id: string) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  isOpen,
  onClose,
  notebooks,
  activeNotebookId,
  onSwitchNotebook,
  onCreateNotebook,
  onDeleteNotebook,
}) => {
  const [isCreating, setIsCreating] = useState(false);
  const [name, setName] = useState('');
  const [unit, setUnit] = useState('');

  if (!isOpen) return null;

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    onCreateNotebook(name.trim(), unit.trim() || 'pts');
    setName('');
    setUnit('');
    setIsCreating(false);
  };

  return (
    <div className="sidebar-overlay" onClick={onClose}>
      {/* stopPropagation prevents clicks inside the drawer from closing it */}
      <aside className="sidebar-drawer" onClick={(e) => e.stopPropagation()}>
        <div className="sidebar-header">
          <h2 className="sidebar-title">Your Notebooks</h2>
          <button 
            type="button" 
            className="btn-icon close-btn" 
            onClick={onClose}
            aria-label="Close sidebar"
          >
            ✕
          </button>
        </div>

        <div className="notebook-list">
          {notebooks.map((nb) => {
            const isActive = nb.id === activeNotebookId;
            return (
              <div 
                key={nb.id} 
                className={`notebook-item ${isActive ? 'active' : ''}`}
                onClick={() => {
                  onSwitchNotebook(nb.id);
                  onClose();
                }}
              >
                <div className="notebook-meta">
                  <span className="notebook-name">{nb.name}</span>
                  <span className="notebook-unit">Unit: {nb.unit}</span>
                </div>

                {notebooks.length > 1 && (
                  <button
                    type="button"
                    className="btn-icon delete-nb-btn"
                    title="Delete notebook"
                    onClick={(e) => {
                      e.stopPropagation();
                      if (window.confirm(`Delete "${nb.name}" and all its logs?`)) {
                        onDeleteNotebook(nb.id);
                      }
                    }}
                  >
                    🗑
                  </button>
                )}
              </div>
            );
          })}
        </div>

        <div className="sidebar-footer">
          {isCreating ? (
            <form className="create-notebook-form" onSubmit={handleCreate}>
              <input
                type="text"
                placeholder="Notebook Name (e.g. Vegetables)"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="input-field"
                required
              />
              <input
                type="text"
                placeholder="Unit (e.g. ₹, pts, kg)"
                value={unit}
                onChange={(e) => setUnit(e.target.value)}
                className="input-field unit-field"
              />
              <div className="form-actions">
                <button type="submit" className="btn-primary">
                  Create
                </button>
                <button
                  type="button"
                  className="btn-cancel"
                  onClick={() => setIsCreating(false)}
                >
                  Cancel
                </button>
              </div>
            </form>
          ) : (
            <button
              type="button"
              className="btn-new-notebook"
              onClick={() => setIsCreating(true)}
            >
              + New Notebook
            </button>
          )}
        </div>
      </aside>
    </div>
  );
};
