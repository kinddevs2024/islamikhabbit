/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Message {
  role: 'user' | 'model';
  content: string;
}

export interface Habit {
  id?: string;
  _id?: string;
  title: string;
  completedDays: string[]; // ISO Strings
}

export type AppMode = 'chat' | 'focus' | 'wisdom' | 'habits' | 'library';
