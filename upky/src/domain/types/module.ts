/**
 * Module Domain Types
 *
 * A Module is a category of lessons (e.g., "Épargne", "Budget", "Investissement").
 * Modules contain multiple Lessons in a specific order.
 */

export interface Module {
  id: string;
  slug: string; // URL-friendly identifier (e.g., "budget-basics")
  title: string;
  description: string;
  iconName: string; // Icon identifier for display
  color: string; // Theme color for the module
  order: number; // Display order
  totalLessons: number;
  isLocked: boolean; // Requires completing previous module
  createdAt: Date;
}

// TODO: Add module completion tracking per user
