import { Component } from '@angular/core';
import { BADGE_ITEMS } from '../../data/portfolio.data';

@Component({
  selector: 'app-badges-panel',
  standalone: true,
  template: `
    <div class="space-y-4">
      <p class="text-sm text-[#434957]">
        Premios, reconocimientos y certificaciones que acompañan mi recorrido profesional.
      </p>

      <div class="grid gap-3 sm:grid-cols-2">
        @for (badge of badges; track badge.id) {
          <div class="flex items-start gap-3.5 border-2 border-[#181b22] bg-[#fffdf8] p-3.5 shadow-[3px_3px_0_rgba(24,27,34,0.14)]">
            <div
              [style.backgroundColor]="badge.bg"
              class="flex h-14 w-14 shrink-0 items-center justify-center border-2 border-[#181b22] shadow-[inset_0_2px_0_rgba(255,255,255,0.22)]"
            >
              @switch (badge.kind) {
                @case ('star') {
                  <svg viewBox="0 0 16 16" class="h-7 w-7 pixel-art" aria-hidden="true">
                    <path [attr.fill]="badge.accent" d="M7 1h2v3h3v2h2v2h-2v2H9v3H7v-3H4V8H2V6h2V4h3V1z" />
                    <rect x="7" y="5" width="2" height="2" fill="#fffdf8" />
                  </svg>
                }
                @case ('code') {
                  <svg viewBox="0 0 16 16" class="h-7 w-7 pixel-art" aria-hidden="true">
                    <path [attr.fill]="badge.accent" d="M5 4H3v2H1v4h2v2h2v-2H3V6h2V4zm6 0h2v2h2v4h-2v2h-2v-2h2V6h-2V4zM7 12h2V4H7v8z" />
                  </svg>
                }
                @case ('heart') {
                  <svg viewBox="0 0 16 16" class="h-7 w-7 pixel-art" aria-hidden="true">
                    <path [attr.fill]="badge.accent" d="M3 3h3v1h1v1h2V4h1V3h3v1h1v4h-1v2h-2v2H9v2H7v-2H5v-2H3V8H2V4h1V3z" />
                  </svg>
                }
                @case ('bolt') {
                  <svg viewBox="0 0 16 16" class="h-7 w-7 pixel-art" aria-hidden="true">
                    <path [attr.fill]="badge.accent" d="M8 1h4v2h-2v3h3v2h-2v2H9v3H7v2H5v-3h2V9H4V7h2V4h2V1z" />
                  </svg>
                }
                @case ('trophy') {
                  <svg viewBox="0 0 16 16" class="h-7 w-7 pixel-art" aria-hidden="true">
                    <path [attr.fill]="badge.accent" d="M3 2h10v2h2v4h-2v1h-2v2H9v2h2v2H5v-2h2v-2H5V9H3V8H1V4h2V2zm0 4v1h1V6H3zm9 0v1h1V6h-1z" />
                  </svg>
                }
                @default {
                  <svg viewBox="0 0 16 16" class="h-7 w-7 pixel-art" aria-hidden="true">
                    <path [attr.fill]="badge.accent" d="M5 1h6v2h2v2h2v6h-2v2h-2v2H5v-2H3v-2H1V5h2V3h2V1zm3 3L6 8l2 4 2-4-2-4z" />
                  </svg>
                }
              }
            </div>
            <div class="min-w-0">
              <div class="flex items-baseline justify-between gap-2">
                <h3 class="font-pixel text-base font-bold leading-tight text-[#14171f]">
                  {{ badge.title }}
                </h3>
                <span class="font-mono text-[11px] text-[#5e6678] tabular-nums shrink-0">
                  {{ badge.year }}
                </span>
              </div>
              <p class="mt-0.5 text-[11px] font-semibold text-[#6e5210]">
                {{ badge.issuer }}
              </p>
              <p class="mt-1 text-xs leading-relaxed text-[#3f4656]">
                {{ badge.description }}
              </p>
            </div>
          </div>
        }
      </div>
    </div>
  `,
})
export class BadgesPanelComponent {
  readonly badges = BADGE_ITEMS;
}
