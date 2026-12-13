import { Component, DestroyRef, inject, input, model, signal } from '@angular/core';

/** controle de passo a passo: voltar, reproduzir e avançar */
@Component({
  selector: 'app-passos',
  template: `
    <div class="controles meio">
      <button (click)="ir(i() - 1)" [disabled]="i() === 0" aria-label="Passo anterior">←</button>
      <button class="prim" (click)="tocar()">{{ tocando() ? '⏸ Pausar' : '▶ Reproduzir' }}</button>
      <button (click)="ir(i() + 1)" [disabled]="i() >= total() - 1" aria-label="Próximo passo">→</button>
      <span class="mini suave">{{ i() + 1 }} de {{ total() }}</span>
    </div>
  `,
  styles: `.meio { justify-content: center; }`,
})
export class Passos {
  readonly i = model.required<number>();
  readonly total = input.required<number>();
  readonly ritmo = input(1200);
  readonly tocando = signal(false);
  private tempo?: ReturnType<typeof setInterval>;

  constructor() {
    inject(DestroyRef).onDestroy(() => clearInterval(this.tempo));
  }

  private parar() {
    clearInterval(this.tempo);
    this.tocando.set(false);
  }

  ir(n: number) {
    this.parar();
    this.i.set(Math.max(0, Math.min(this.total() - 1, n)));
  }

  tocar() {
    if (this.tocando()) return this.parar();
    if (this.i() >= this.total() - 1) this.i.set(0);
    this.tocando.set(true);
    this.tempo = setInterval(() => {
      this.i.set(Math.min(this.total() - 1, this.i() + 1));
      if (this.i() >= this.total() - 1) this.parar();
    }, this.ritmo());
  }
}
