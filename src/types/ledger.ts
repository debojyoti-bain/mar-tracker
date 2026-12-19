// src/types/ledger.ts

/**
 * Represents an isolated ledger workspace (e.g. "College MAR", "Vegetables")
 */
export interface Notebook {
  /** RFC 4122 UUID v4 */
  readonly id: string;
  /** Display title of the notebook */
  name: string;
  /** Unit of measurement (e.g., "pts", "₹", "kg", "hrs") */
  unit: string;
  /** Creation epoch timestamp (ms) */
  readonly createdAt: number;
}

/**
 * Core domain entity representing a single logged activity.
 */
export interface LedgerEntry {
  /** RFC 4122 UUID v4 - Immutable identity */
  readonly id: string;
  /** Foreign key linking this entry to a specific Notebook */
  readonly notebookId: string;
  /** Activity or item title */
  title: string;
  /** Points or monetary value */
  points: number;
  /** Date format: YYYY-MM-DD */
  date: string;
  /** Creation epoch timestamp (ms) */
  readonly createdAt: number;
}

/**
 * Preset button configuration for quick point/amount logging.
 */
export interface QuickActionButton {
  /** RFC 4122 UUID v4 */
  readonly id: string;
  /** Foreign key linking this button to a specific Notebook */
  readonly notebookId: string;
  /** Display label (e.g., "NPTEL MOOC", "Tomatoes") */
  label: string;
  /** Point or currency value */
  points: number;
}

/**
 * Payload used when creating a new notebook.
 */
export type NewNotebookPayload = Omit<Notebook, 'id' | 'createdAt'>;

/**
 * Payload used when creating a new ledger entry.
 */
export type NewLedgerEntryPayload = Omit<LedgerEntry, 'id' | 'createdAt'>;

/**
 * Payload used when updating an existing entry.
 */
export type UpdateLedgerEntryPayload = Partial<Omit<LedgerEntry, 'id' | 'createdAt' | 'notebookId'>>;

/**
 * Computed aggregation structure for UI rendering.
 */
export interface AcademicYearGroup {
  academicYear: string;
  entries: LedgerEntry[];
  subtotal: number;
}
