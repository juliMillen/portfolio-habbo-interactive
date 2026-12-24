import { Injectable, signal } from '@angular/core';
import { DEFAULT_PROFILE } from '../data/portfolio.data';
import {
  GuestMessage,
  PortfolioProfile,
  RoomSectionId,
} from '../models/portfolio.models';

const STORAGE_PROFILE_KEY = 'habbo_angular_profile_v1';
const STORAGE_MESSAGES_KEY = 'habbo_angular_messages_v1';

@Injectable({ providedIn: 'root' })
export class PortfolioStateService {
  readonly profile = signal<PortfolioProfile>(this.loadProfile());
  readonly messages = signal<GuestMessage[]>(this.loadMessages());
  readonly visitedSections = signal<Set<RoomSectionId>>(new Set());

  updateProfile(next: PortfolioProfile): void {
    this.profile.set(next);
    this.saveProfile(next);
  }

  updateMotto(motto: string): void {
    const updated = { ...this.profile(), motto };
    this.updateProfile(updated);
  }

  resetProfile(): void {
    this.updateProfile({ ...DEFAULT_PROFILE });
  }

  markVisited(sectionId: RoomSectionId): void {
    const current = this.visitedSections();
    if (current.has(sectionId)) return;
    const next = new Set(current);
    next.add(sectionId);
    this.visitedSections.set(next);
  }

  addMessage(msg: Omit<GuestMessage, 'id' | 'createdAt'>): void {
    const now = new Date();
    const stamp = now.toLocaleDateString('es-ES', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    });
    const next: GuestMessage[] = [
      { ...msg, id: `${Date.now()}`, createdAt: stamp },
      ...this.messages(),
    ];
    this.messages.set(next);
    try {
      localStorage.setItem(STORAGE_MESSAGES_KEY, JSON.stringify(next));
    } catch {
      // ignore storage errors
    }
  }

  private loadProfile(): PortfolioProfile {
    try {
      const raw = localStorage.getItem(STORAGE_PROFILE_KEY);
      if (!raw) return { ...DEFAULT_PROFILE };
      return { ...DEFAULT_PROFILE, ...JSON.parse(raw) };
    } catch {
      return { ...DEFAULT_PROFILE };
    }
  }

  private saveProfile(profile: PortfolioProfile): void {
    try {
      localStorage.setItem(STORAGE_PROFILE_KEY, JSON.stringify(profile));
    } catch {
      // ignore storage errors
    }
  }

  private loadMessages(): GuestMessage[] {
    try {
      const raw = localStorage.getItem(STORAGE_MESSAGES_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }
}
