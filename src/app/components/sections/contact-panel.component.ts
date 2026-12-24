import { Component, input, output, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { GuestMessage, PortfolioProfile } from '../../models/portfolio.models';

@Component({
  selector: 'app-contact-panel',
  standalone: true,
  imports: [FormsModule],
  template: `
    <div class="space-y-6">
      <div class="grid gap-4 sm:grid-cols-2 border-2 border-[#181b22] bg-[#fffdf8] p-4 shadow-[3px_3px_0_rgba(24,27,34,0.14)]">
        <div>
          <p class="text-xs font-semibold text-[#5a6273]">Correo directo</p>
          <div class="mt-1.5 flex items-center gap-2">
            <a
              [href]="'mailto:' + profile().email"
              class="text-sm font-bold text-[#14171f] underline underline-offset-4 hover:text-[#b63c2b] truncate"
            >
              {{ profile().email }}
            </a>
            <button
              type="button"
              (click)="copyEmail()"
              aria-label="Copiar correo"
              class="inline-flex h-8 w-8 shrink-0 items-center justify-center border-2 border-[#181b22] bg-[#f0ece3] hover:bg-[#e3ddd0] text-[#181b22] text-xs font-bold cursor-pointer"
            >
              {{ copied() ? '✓' : '⧉' }}
            </button>
          </div>
          @if (copied()) {
            <p class="mt-1 text-[11px] font-medium text-[#2b8a78]">
              Correo copiado al portapapeles
            </p>
          }
        </div>

        <div>
          <p class="text-xs font-semibold text-[#5a6273]">Perfiles y redes</p>
          <div class="mt-2 flex flex-wrap items-center gap-4 text-sm font-semibold">
            <a
              [href]="profile().github"
              target="_blank"
              rel="noreferrer"
              class="text-[#2b5278] hover:text-[#14171f] underline underline-offset-4"
            >
              GitHub
            </a>
            <a
              [href]="profile().linkedin"
              target="_blank"
              rel="noreferrer"
              class="text-[#2b5278] hover:text-[#14171f] underline underline-offset-4"
            >
              LinkedIn
            </a>
            <a
              [href]="profile().twitter"
              target="_blank"
              rel="noreferrer"
              class="text-[#2b5278] hover:text-[#14171f] underline underline-offset-4"
            >
              X / Twitter
            </a>
          </div>
        </div>
      </div>

      <form (ngSubmit)="submitForm()" class="space-y-3">
        <div class="flex items-baseline justify-between gap-2">
          <h3 class="font-pixel text-lg font-bold text-[#14171f]">
            Deja una nota en la sala
          </h3>
          <span class="text-[11px] text-[#5c6475]">
            Se guarda localmente en tu navegador
          </span>
        </div>

        <div class="grid gap-3 sm:grid-cols-2">
          <div>
            <label for="contact-name" class="block text-xs font-semibold text-[#3c4352] mb-1">
              Tu nombre
            </label>
            <input
              id="contact-name"
              name="author"
              type="text"
              required
              [(ngModel)]="author"
              placeholder="Ej. Ana López"
              class="w-full h-10 border-2 border-[#181b22] bg-white px-3 text-sm text-[#181b22] focus:outline-none focus:border-[#c24c3a]"
            />
          </div>
          <div>
            <label for="contact-email" class="block text-xs font-semibold text-[#3c4352] mb-1">
              Tu correo (opcional)
            </label>
            <input
              id="contact-email"
              name="email"
              type="email"
              [(ngModel)]="email"
              placeholder="ana@ejemplo.com"
              class="w-full h-10 border-2 border-[#181b22] bg-white px-3 text-sm text-[#181b22] focus:outline-none focus:border-[#c24c3a]"
            />
          </div>
        </div>

        <div>
          <label for="contact-msg" class="block text-xs font-semibold text-[#3c4352] mb-1">
            Mensaje
          </label>
          <textarea
            id="contact-msg"
            name="message"
            rows="3"
            required
            [(ngModel)]="message"
            placeholder="Cuéntame sobre tu proyecto o saluda..."
            class="w-full border-2 border-[#181b22] bg-white p-3 text-sm text-[#181b22] focus:outline-none focus:border-[#c24c3a]"
          ></textarea>
        </div>

        <div class="flex flex-wrap items-center justify-between gap-3">
          @if (submitted()) {
            <p class="text-xs font-semibold text-[#2b8a78]">
              ¡Mensaje guardado en el libro de visitas!
            </p>
          } @else {
            <span></span>
          }
          <button
            type="submit"
            [disabled]="!author.trim() || !message.trim()"
            class="border-2 border-[#181b22] bg-[#c24c3a] hover:bg-[#d15b49] disabled:opacity-50 px-4 py-2 text-xs font-semibold text-white habbo-btn-shadow transition-colors cursor-pointer"
          >
            Enviar nota
          </button>
        </div>
      </form>

      @if (messages().length > 0) {
        <div class="border-t border-[#d4cfc3] pt-4 space-y-2.5">
          <p class="text-xs font-semibold text-[#5a6273]">
            Notas recientes ({{ messages().length }})
          </p>
          <div class="space-y-2 max-h-40 overflow-y-auto pr-1">
            @for (m of messages(); track m.id) {
              <div class="border border-[#c9c3b6] bg-[#fffdf8] px-3 py-2 text-xs">
                <div class="flex items-baseline justify-between gap-2">
                  <span class="font-bold text-[#181b22]">{{ m.author }}</span>
                  <span class="font-mono text-[10px] text-[#667085] tabular-nums">
                    {{ m.createdAt }}
                  </span>
                </div>
                <p class="mt-1 text-[#373d4a]">{{ m.message }}</p>
              </div>
            }
          </div>
        </div>
      }
    </div>
  `,
})
export class ContactPanelComponent {
  readonly profile = input.required<PortfolioProfile>();
  readonly messages = input.required<GuestMessage[]>();
  readonly messageSubmitted = output<Omit<GuestMessage, 'id' | 'createdAt'>>();

  readonly copied = signal(false);
  readonly submitted = signal(false);

  author = '';
  email = '';
  message = '';

  async copyEmail(): Promise<void> {
    try {
      await navigator.clipboard.writeText(this.profile().email);
      this.copied.set(true);
      setTimeout(() => this.copied.set(false), 2000);
    } catch {
      this.copied.set(false);
    }
  }

  submitForm(): void {
    if (!this.author.trim() || !this.message.trim()) return;
    this.messageSubmitted.emit({
      author: this.author.trim(),
      email: this.email.trim(),
      message: this.message.trim(),
    });
    this.author = '';
    this.email = '';
    this.message = '';
    this.submitted.set(true);
    setTimeout(() => this.submitted.set(false), 3500);
  }
}
