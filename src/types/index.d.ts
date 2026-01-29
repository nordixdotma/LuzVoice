/**
 * Global Type Definitions
 * 
 * Shared TypeScript types and interfaces for the app.
 * 
 * TODO: Add more types as features are implemented:
 * - Recording types
 * - Schedule types
 * - API response types
 */

/**
 * User type
 */
export interface User {
  id: string;
  email: string;
  name: string;
  avatarUrl?: string;
  createdAt: string;
  updatedAt: string;
}

/**
 * Voice recording type
 */
export interface VoiceRecording {
  id: string;
  userId: string;
  title: string;
  duration: number; // in seconds
  fileUri: string;
  fileSize: number; // in bytes
  createdAt: string;
  updatedAt: string;
}

/**
 * Scheduled message type
 */
export interface ScheduledMessage {
  id: string;
  recordingId: string;
  recipientId?: string;
  recipientPhone?: string;
  scheduledAt: string;
  status: 'pending' | 'sent' | 'failed' | 'cancelled';
  createdAt: string;
  updatedAt: string;
}

/**
 * API response wrapper
 */
export interface ApiResponse<T> {
  data: T;
  success: boolean;
  message?: string;
  errors?: Record<string, string[]>;
}

/**
 * Pagination params
 */
export interface PaginationParams {
  page: number;
  limit: number;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
}

/**
 * Paginated response
 */
export interface PaginatedResponse<T> {
  items: T[];
  total: number;
  page: number;
  limit: number;
  hasMore: boolean;
}

/**
 * Navigation prop types - extend as needed
 */
export type NavigationProps = {
  navigation: unknown;
  route: unknown;
};
