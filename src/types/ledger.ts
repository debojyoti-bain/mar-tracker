// src/types/ledger.ts

/**
 * Core domain entity representing a single MAR activity or certificate log.
 */
export interface LedgerEntry {
  /** RFC 4122 UUID v4 - Immutable identity */
  readonly id: string;
  /** Activity or certificate title */
  title: string;
  /** Points awarded (can be positive integer or float) */
  points: number;
  /** Date format: YYYY-MM-DD for native HTML date picker compatibility */
  date: string;
  /** Creation epoch timestamp (ms) for deterministic tie-breaker sorting */
  readonly createdAt: number;
}

/**
 * Preset button configuration for quick point logging.
 */
export interface QuickActionButton {
  /** RFC 4122 UUID v4 */
  readonly id: string;
  /** Display label (e.g., "NPTEL MOOC", "Blood Donation") */
  label: string;
  /** Point value to assign when clicked */
  points: number;
}

/**
 * Payload used when creating a new ledger entry.
 * 'id' and 'createdAt' are generated at runtime by the storage/state engine.
 */
export type NewLedgerEntryPayload = Omit<LedgerEntry, 'id' | 'createdAt'>;

/**
 * Payload used when updating an existing entry.
 * Only mutable business fields can be updated.
 */
export type UpdateLedgerEntryPayload = Partial<Omit<LedgerEntry, 'id' | 'createdAt'>>;

/**
 * Computed aggregation structure for UI rendering.
 * Never stored directly in localStorage; derived at runtime.
 */
export interface AcademicYearGroup {
  /** Label for the grouping (e.g., "2024–2025" or "2024") */
  academicYear: string;
  /** List of entries belonging to this academic year */
  entries: LedgerEntry[];
  /** Subtotal of all points scored within this academic year */
  subtotal: number;
}
