/**
 * Central Type Definitions
 * 
 * This file serves as the main type definitions export point for the application.
 * All shared types, interfaces, and type utilities should be defined here or
 * re-exported from their respective modules.
 */

import type { ReactNode } from 'react';

// ============================================================================
// USER & AUTHENTICATION TYPES
// ============================================================================

export interface User {
  id: string;
  email: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface AuthState {
  user: User | null;
  isLoading: boolean;
  isAuthenticated: boolean;
}

// ============================================================================
// API RESPONSE TYPES
// ============================================================================

export interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

export interface ApiError {
  message: string;
  status?: number;
  code?: string;
}

// ============================================================================
// FORM & COMPONENT TYPES
// ============================================================================

export interface LoginFormData {
  email: string;
  password: string;
}

export interface ComponentProps {
  className?: string;
  children?: ReactNode;
}

// ============================================================================
// UTILITY TYPES
// ============================================================================

export type Nullable<T> = T | null;
export type Optional<T> = T | undefined;
export type RequiredKeys<T, K extends keyof T> = T & Required<Pick<T, K>>;

// ============================================================================
// NEXT.JS SPECIFIC TYPES
// ============================================================================

export interface PageProps {
  params: Record<string, string | string[]>;
  searchParams: Record<string, string | string[] | undefined>;
}

export interface LayoutProps {
  children: ReactNode;
  params: Record<string, string | string[]>;
}

// ============================================================================
// DATABASE TYPES (Prisma Integration Ready)
// ============================================================================

// These will be augmented when Prisma types are migrated
export interface DatabaseUser {
  id: string;
  email: string;
  password: string;
  createdAt: Date;
  updatedAt: Date;
}

// ============================================================================
// TYPE GUARDS & UTILITIES
// ============================================================================

export const isUser = (obj: unknown): obj is User => {
  return (
    typeof obj === 'object' &&
    obj !== null &&
    'id' in obj &&
    'email' in obj &&
    typeof (obj as User).id === 'string' &&
    typeof (obj as User).email === 'string'
  );
};

export const isApiResponse = <T>(obj: unknown): obj is ApiResponse<T> => {
  return (
    typeof obj === 'object' &&
    obj !== null &&
    'success' in obj &&
    typeof (obj as ApiResponse).success === 'boolean'
  );
};