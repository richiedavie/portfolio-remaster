import { writable } from 'svelte/store';

export interface PopupContent {
  mediaSrc: string;
  isVideo?: boolean;
  badge?: string;
  title?: string;
  desc?: string;
  submeta?: string;
}

export const popupContent = writable<PopupContent | null>(null);

export function openPopup(content: PopupContent) {
  popupContent.set(content);
}

export function closePopup() {
  popupContent.set(null);
}
