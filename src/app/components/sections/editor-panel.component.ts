import { Component, OnInit, input, output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { PortfolioProfile } from '../../models/portfolio.models';

@Component({
  selector: 'app-editor-panel',
  standalone: true,
  imports: [FormsModule],
  template: `
    <form (ngSubmit)="save()" class="space-y-4">
      <p class="text-xs text-[#4a5263]">
        Personaliza los datos principales de tu portfolio Habbo. También puedes editar el contenido fijo directamente en
        <code class="font-mono text-[#181b22]">src/app/data/portfolio.data.ts</code>.
      </p>

      <div class="grid gap-3 sm:grid-cols-2">
        <div>
          <label for="ed-name" class="block text-xs font-semibold text-[#313745] mb-1">
            Tu nombre
          </label>
          <input
            id="ed-name"
            name="name"
            type="text"
            [(ngModel)]="form.name"
            class="w-full h-10 border-2 border-[#181b22] bg-white px-3 text-sm focus:outline-none focus:border-[#4a6b8a]"
          />
        </div>

        <div>
          <label for="ed-room" class="block text-xs font-semibold text-[#313745] mb-1">
            Nombre de la sala
          </label>
          <input
            id="ed-room"
            name="roomName"
            type="text"
            [(ngModel)]="form.roomName"
            class="w-full h-10 border-2 border-[#181b22] bg-white px-3 text-sm focus:outline-none focus:border-[#4a6b8a]"
          />
        </div>

        <div>
          <label for="ed-role" class="block text-xs font-semibold text-[#313745] mb-1">
            Profesión / Rol
          </label>
          <input
            id="ed-role"
            name="role"
            type="text"
            [(ngModel)]="form.role"
            class="w-full h-10 border-2 border-[#181b22] bg-white px-3 text-sm focus:outline-none focus:border-[#4a6b8a]"
          />
        </div>

        <div>
          <label for="ed-location" class="block text-xs font-semibold text-[#313745] mb-1">
            Ubicación
          </label>
          <input
            id="ed-location"
            name="location"
            type="text"
            [(ngModel)]="form.location"
            class="w-full h-10 border-2 border-[#181b22] bg-white px-3 text-sm focus:outline-none focus:border-[#4a6b8a]"
          />
        </div>

        <div>
          <label for="ed-email" class="block text-xs font-semibold text-[#313745] mb-1">
            Email de contacto
          </label>
          <input
            id="ed-email"
            name="email"
            type="email"
            [(ngModel)]="form.email"
            class="w-full h-10 border-2 border-[#181b22] bg-white px-3 text-sm focus:outline-none focus:border-[#4a6b8a]"
          />
        </div>

        <div>
          <label for="ed-handle" class="block text-xs font-semibold text-[#313745] mb-1">
            Usuario / Handle
          </label>
          <input
            id="ed-handle"
            name="handle"
            type="text"
            [(ngModel)]="form.handle"
            class="w-full h-10 border-2 border-[#181b22] bg-white px-3 text-sm focus:outline-none focus:border-[#4a6b8a]"
          />
        </div>

        <div>
          <label for="ed-github" class="block text-xs font-semibold text-[#313745] mb-1">
            Enlace GitHub
          </label>
          <input
            id="ed-github"
            name="github"
            type="url"
            [(ngModel)]="form.github"
            class="w-full h-10 border-2 border-[#181b22] bg-white px-3 text-sm focus:outline-none focus:border-[#4a6b8a]"
          />
        </div>

        <div>
          <label for="ed-linkedin" class="block text-xs font-semibold text-[#313745] mb-1">
            Enlace LinkedIn
          </label>
          <input
            id="ed-linkedin"
            name="linkedin"
            type="url"
            [(ngModel)]="form.linkedin"
            class="w-full h-10 border-2 border-[#181b22] bg-white px-3 text-sm focus:outline-none focus:border-[#4a6b8a]"
          />
        </div>
      </div>

      <div>
        <label for="ed-motto" class="block text-xs font-semibold text-[#313745] mb-1">
          Frase corta
        </label>
        <input
          id="ed-motto"
          name="motto"
          type="text"
          [(ngModel)]="form.motto"
          class="w-full h-10 border-2 border-[#181b22] bg-white px-3 text-sm focus:outline-none focus:border-[#4a6b8a]"
        />
      </div>

      <div>
        <label for="ed-bio" class="block text-xs font-semibold text-[#313745] mb-1">
          Biografía (separa párrafos con una línea en blanco)
        </label>
        <textarea
          id="ed-bio"
          name="bio"
          rows="4"
          [(ngModel)]="bioText"
          class="w-full border-2 border-[#181b22] bg-white p-3 text-sm focus:outline-none focus:border-[#4a6b8a]"
        ></textarea>
      </div>

      <div class="flex flex-wrap items-center justify-between gap-3 border-t border-[#d4cfc3] pt-4">
        <button
          type="button"
          (click)="onReset()"
          class="border-2 border-[#181b22] bg-[#e5e0d4] hover:bg-[#d8d2c3] px-3 py-2 text-xs font-semibold text-[#181b22] cursor-pointer"
        >
          Restaurar ejemplo
        </button>

        <div class="flex items-center gap-2">
          <button
            type="button"
            (click)="cancelled.emit()"
            class="border-2 border-[#181b22] bg-white hover:bg-[#f0ece3] px-3.5 py-2 text-xs font-semibold text-[#181b22] cursor-pointer"
          >
            Cancelar
          </button>
          <button
            type="submit"
            class="border-2 border-[#181b22] bg-[#e6a822] hover:bg-[#f0b93e] px-4 py-2 text-xs font-semibold text-[#111318] habbo-btn-shadow cursor-pointer"
          >
            Guardar cambios
          </button>
        </div>
      </div>
    </form>
  `,
})
export class EditorPanelComponent implements OnInit {
  readonly profile = input.required<PortfolioProfile>();
  readonly saved = output<PortfolioProfile>();
  readonly resetRequested = output<void>();
  readonly cancelled = output<void>();

  form!: PortfolioProfile;
  bioText = '';

  ngOnInit(): void {
    const p = this.profile();
    this.form = { ...p, bio: [...p.bio], languages: [...p.languages] };
    this.bioText = p.bio.join('\n\n');
  }

  save(): void {
    const paragraphs = this.bioText
      .split(/\n{2,}/)
      .map((p) => p.trim())
      .filter(Boolean);
    this.saved.emit({
      ...this.form,
      name: this.form.name.trim() || this.profile().name,
      roomName: this.form.roomName.trim() || this.profile().roomName,
      bio: paragraphs.length > 0 ? paragraphs : this.profile().bio,
    });
  }

  onReset(): void {
    this.resetRequested.emit();
  }
}
