import { Component, DestroyRef, computed, inject, signal } from '@angular/core';
import { num, sorteador } from '../core/util';
import { Passos } from '../shared/passos';

/* ---------- um imóvel atravessando a rede ---------- */
@Component({
  selector: 'lab-imovel',
  imports: [Passos],
  template: `
    <label class="faixa">Área <output>{{ area() }} m²</output>
      <input type="range" min="30" max="300" step="10" [value]="area()" (input)="area.set(+$any($event.target).value)" />
    </label>
    <div class="controles">
      <button class="p" (click)="quartos.set((quartos() % 4) + 1)">🛏️ {{ quartos() }} quarto(s)</button>
      <button class="p" [attr.aria-pressed]="elevador()" (click)="elevador.set(!elevador())">🛗 Elevador: {{ elevador() ? 'sim' : 'não' }}</button>
      <span class="mini"><b>Camadas ocultas:</b></span>
      @for (n of [1, 2, 3]; track n) {
        <button class="p" [attr.aria-pressed]="ocultas() === n" (click)="ocultas.set(n); passo.set(0)">{{ n }}</button>
      }
    </div>
    <div class="palco">
      <svg viewBox="0 0 360 200" role="img" aria-label="Rede neural avaliando um imóvel">
        @for (l of ligacoes(); track $index) {
          <line [attr.x1]="l.x1" [attr.y1]="l.y1" [attr.x2]="l.x2" [attr.y2]="l.y2" [attr.stroke]="l.camada <= passo() ? 'var(--acc)' : 'var(--linha)'" [attr.stroke-width]="l.camada <= passo() ? 1.6 : 0.8" />
        }
        @for (c of colunas(); track $index; let k = $index) {
          @for (n of c.nos; track $index) {
            <circle [attr.cx]="c.x" [attr.cy]="n.y" r="15" [attr.fill]="k <= passo() ? 'var(--prim-fraco)' : 'var(--sup)'" stroke="var(--acc)" [attr.stroke-width]="k === passo() ? 3.5 : 1.2" />
            <text [attr.x]="c.x" [attr.y]="n.y + 4" text-anchor="middle" font-size="10" font-weight="700" fill="var(--tinta)">{{ k <= passo() ? n.t : '' }}</text>
          }
        }
      </svg>
    </div>
    <app-passos [(i)]="passo" [total]="ocultas() + 2" />
    <div class="msg" [class.ok]="passo() === ocultas() + 1" role="status"><p>{{ fala() }}</p></div>
    <p class="mini suave">Pesos e preço inventados, só para mostrar o caminho.</p>
  `,
})
export class LabImovel {
  readonly area = signal(80);
  readonly quartos = signal(2);
  readonly elevador = signal(true);
  readonly ocultas = signal(2);
  readonly passo = signal(0);
  private readonly preco = computed(() => Math.round(this.area() * 4.2 + this.quartos() * 25 + (this.elevador() ? 40 : 0)));
  readonly colunas = computed(() => {
    const entradas = [num(this.area(), 0), String(this.quartos()), this.elevador() ? '1' : '0'];
    const n = this.ocultas();
    const x = (k: number) => 30 + (k * 300) / (n + 1);
    const meio = Array.from({ length: n }, (_, k) => ({
      x: x(k + 1),
      nos: [0, 1, 2, 3].map((j) => ({ y: 28 + j * 48, t: num(((this.area() / 300) * (j + 1) * 0.31 + this.quartos() * 0.07 * (k + 1) + (this.elevador() ? 0.1 : 0)) % 1, 1) })),
    }));
    return [
      { x: x(0), nos: entradas.map((t, j) => ({ y: 48 + j * 52, t })) },
      ...meio,
      { x: x(n + 1), nos: [{ y: 100, t: `${this.preco()}k` }] },
    ];
  });
  readonly ligacoes = computed(() => {
    const c = this.colunas();
    return c.slice(1).flatMap((col, k) => col.nos.flatMap((b) => c[k].nos.map((a) => ({ x1: c[k].x, y1: a.y, x2: col.x, y2: b.y, camada: k + 1 }))));
  });
  readonly fala = computed(() => {
    const p = this.passo();
    if (p === 0) return `Entrada: tudo vira número (área ${this.area()}, quartos ${this.quartos()}, elevador ${this.elevador() ? 1 : 0}).`;
    if (p === this.ocultas() + 1) return `Saída: preço estimado de R$ ${num(this.preco(), 0)} mil.`;
    return ['1ª camada oculta: combina os números crus.', '2ª camada: já reconhece padrões, como “apartamento confortável”.', '3ª camada: conceitos ainda mais abstratos, difíceis de um humano nomear.'][p - 1];
  });
}

/* ---------- GAN em rodadas ---------- */
const ALVO = ['..####..', '.#....#.', '#.#..#.#', '#......#', '#.#..#.#', '#..##..#', '.#....#.', '..####..'].join('');
const BASE = (() => {
  const r = sorteador(5);
  return Array.from({ length: 64 }, () => ({ v: r(), ordem: r() }));
})();

@Component({
  selector: 'lab-gan',
  imports: [Passos],
  template: `
    <div class="trio">
      <figure><figcaption>Verdadeira</figcaption>
        <svg viewBox="0 0 80 80" shape-rendering="crispEdges">@for (v of real; track $index) { <rect [attr.x]="($index % 8) * 10" [attr.y]="row($index) * 10" width="10.2" height="10.2" [attr.fill]="cinza(v)" /> }</svg>
      </figure>
      <figure><figcaption>Do gerador (falsa)</figcaption>
        <svg viewBox="0 0 80 80" shape-rendering="crispEdges">@for (v of falsa(); track $index) { <rect [attr.x]="($index % 8) * 10" [attr.y]="row($index) * 10" width="10.2" height="10.2" [attr.fill]="cinza(v)" /> }</svg>
      </figure>
    </div>
    <div class="placar">
      <div><small>🕵️ Discriminador acerta</small><div class="numero">{{ acerta() }}%</div><div class="barra"><i [style.width.%]="acerta()"></i></div></div>
      <div><small>🎨 Gerador engana</small><div class="numero">{{ 100 - acerta() }}%</div><div class="barra"><i [style.width.%]="100 - acerta()"></i></div></div>
    </div>
    <app-passos [(i)]="rodada" [total]="9" [ritmo]="800" />
    <div class="msg" [class.ok]="rodada() === 8" role="status"><p><b>Rodada {{ rodada() }}.</b> {{ fala() }}</p></div>
    <p class="mini suave">Números ilustrativos.</p>
  `,
  styles: `
    .trio { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; max-width: 360px; margin: 0 auto; }
    figure { margin: 0; text-align: center; font-weight: 700; font-size: 0.85rem; }
    svg { border: 1px solid var(--linha); border-radius: 6px; }
  `,
})
export class LabGan {
  readonly real = [...ALVO].map((c) => (c === '#' ? 0 : 1));
  readonly rodada = signal(0);
  readonly falsa = computed(() => BASE.map((b, i) => (b.ordem < this.rodada() / 8 ? this.real[i] : b.v)));
  readonly acerta = computed(() => [100, 99, 96, 90, 83, 74, 65, 56, 50][this.rodada()]);
  readonly fala = computed(() => {
    const r = this.rodada();
    if (r === 0) return 'O gerador só faz chuvisco. Pegar a falsificação é fácil demais.';
    if (r < 8) return 'O perito aponta o erro, o falsário ajusta. Cada um tem a sua função de perda e os dois melhoram.';
    return 'O perito só consegue chutar (50%): a falsa ficou indistinguível.';
  });
  row(i: number) {
    return Math.floor(i / 8);
  }
  cinza(v: number) {
    const n = Math.round(40 + v * 200);
    return `rgb(${n},${n},${n})`;
  }
}

/* ---------- o caminho de uma imagem na CNN ---------- */
const ETAPAS = [
  { nome: 'Imagem', dim: '28×28×1', lado: 56, pilha: 1, t: 'A imagem de um número “2” entra como uma grade de pixels.' },
  { nome: 'Convolução 1', dim: '24×24×4', lado: 48, pilha: 4, t: 'Quatro filtros 5×5 passam pela imagem: saem 4 mapas, um por característica (bordas, curvas…).' },
  { nome: 'Pooling 1', dim: '12×12×4', lado: 34, pilha: 4, t: 'Max pooling 2×2: cada mapa cai à metade, guardando o que é forte.' },
  { nome: 'Convolução 2', dim: '8×8×8', lado: 28, pilha: 8, t: 'Mais filtros (8) sobre os mapas: traços mais refinados.' },
  { nome: 'Pooling 2', dim: '4×4×8', lado: 20, pilha: 8, t: 'Encolhe de novo. Restam poucos números, mas com muito significado.' },
  { nome: 'Achatar', dim: '128', lado: 0, pilha: 0, t: 'Flatten: 4 × 4 × 8 = 128 números em fila.' },
  { nome: 'Classificar', dim: '10 classes', lado: 0, pilha: 0, t: 'Camadas totalmente conectadas dão uma nota a cada dígito. Vence o “2”.' },
];

@Component({
  selector: 'lab-cnn-etapas',
  imports: [Passos],
  template: `
    <div class="palco">
      <svg viewBox="0 0 360 110" role="img" aria-label="Etapas de uma rede convolucional">
        @for (e of etapas; track e.nome; let k = $index) {
          <g [attr.opacity]="k <= passo() ? 1 : 0.18">
            @if (e.pilha) {
              @for (n of camadas(e.pilha); track n) {
                <rect [attr.x]="8 + k * 50 + n * 2" [attr.y]="55 - e.lado / 2 - n * 2" [attr.width]="e.lado * 0.7" [attr.height]="e.lado" rx="3" fill="var(--prim-fraco)" stroke="var(--acc)" [attr.stroke-width]="k === passo() ? 2 : 0.8" />
              }
              @if (k === 0) { <text x="28" y="68" text-anchor="middle" font-size="36" font-weight="800" fill="var(--tinta)">2</text> }
            } @else if (k === 5) {
              <rect [attr.x]="12 + k * 50" y="10" width="10" height="90" rx="3" fill="var(--prim-fraco)" stroke="var(--acc)" [attr.stroke-width]="k === passo() ? 2.5 : 0.8" />
            } @else {
              <text [attr.x]="24 + k * 50" y="68" text-anchor="middle" font-size="36" font-weight="800" fill="var(--g1)">2</text>
            }
          </g>
        }
      </svg>
    </div>
    <app-passos [(i)]="passo" [total]="etapas.length" [ritmo]="1700" />
    <div class="msg" role="status"><p><b>{{ etapas[passo()].nome }} · {{ etapas[passo()].dim }}.</b> {{ etapas[passo()].t }}</p></div>
  `,
})
export class LabCnnEtapas {
  readonly etapas = ETAPAS;
  readonly passo = signal(0);
  camadas(n: number) {
    return Array.from({ length: n }, (_, i) => i);
  }
}

/* ---------- a janela que desliza sobre a imagem ---------- */
const JANGADA = [
  '................',
  '.......#.....ss.',
  '.......#w....ss.',
  '.......#ww......',
  '.......#www.....',
  '.......#wwww....',
  '.......#wwwww...',
  '.......#wwwwww..',
  '.......#wwwwwww.',
  '.......#........',
  '..mmmmmmmmmmmm..',
  '...mmmmmmmmmm...',
  '~~~~~~~~~~~~~~~~',
  '~~~~~~~~~~~~~~~~',
  '~~~~~~~~~~~~~~~~',
  '~~~~~~~~~~~~~~~~',
];
const TINTA: Record<string, [number, number, number]> = { '.': [176, 220, 248], '#': [86, 60, 40], w: [250, 250, 245], s: [250, 196, 40], m: [160, 96, 48], '~': [30, 122, 170] };
const IMG = JANGADA.map((l) => [...l].map((c) => TINTA[c]));
const rgb = (c: number[]) => `rgb(${c.map(Math.round).join(',')})`;

@Component({
  selector: 'lab-janela',
  template: `
    <div class="controles">
      <span class="mini"><b>Kernel:</b></span>
      @for (n of [2, 4, 6]; track n) { <button class="p" [attr.aria-pressed]="k() === n" (click)="ajustar(n, s())">{{ n }}×{{ n }}</button> }
      <span class="mini"><b>Passo (stride):</b></span>
      @for (n of [1, 2, 4]; track n) { <button class="p" [attr.aria-pressed]="s() === n" (click)="ajustar(k(), n)">{{ n }}</button> }
    </div>
    <div class="palco par">
      <svg viewBox="0 0 160 160" shape-rendering="crispEdges" role="img" aria-label="Imagem com a janela do filtro">
        @for (p of pixels; track $index) {
          <rect [attr.x]="p.x * 10" [attr.y]="p.y * 10" width="10.2" height="10.2" [attr.fill]="p.fill" (click)="ir(p.x, p.y)" />
        }
        <rect [attr.x]="janela().c * 10" [attr.y]="janela().l * 10" [attr.width]="k() * 10" [attr.height]="k() * 10" fill="none" stroke="#d6006e" stroke-width="3" />
      </svg>
      <svg viewBox="0 0 160 160" shape-rendering="crispEdges" role="img" aria-label="Mapa resultante">
        @for (q of saida(); track $index) {
          <rect [attr.x]="q.x" [attr.y]="q.y" [attr.width]="q.t" [attr.height]="q.t" [attr.fill]="q.fill" [attr.stroke]="q.atual ? '#d6006e' : 'var(--linha)'" [attr.stroke-width]="q.atual ? 3 : 0.6" />
        }
      </svg>
    </div>
    <div class="controles meio">
      <button (click)="mover(-1)" [disabled]="pos() === 0">← Voltar</button>
      <button class="prim" (click)="tocar()">{{ tocando() ? '⏸ Pausar' : '▶ Deslizar' }}</button>
      <button (click)="mover(1)" [disabled]="pos() === n() * n() - 1">Avançar →</button>
    </div>
    <div class="msg" role="status">
      <p><b>Mapa de saída: {{ n() }}×{{ n() }}.</b> Conta: (16 − {{ k() }}) ÷ {{ s() }} + 1. Kernel maior ou passo maior → mapa menor, menos detalhe.</p>
      <p class="mini">Aqui o filtro só faz a média das cores. Numa rede de verdade, os pesos do kernel são aprendidos. Toque na imagem para levar a janela.</p>
    </div>
  `,
  styles: `
    .par { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; align-items: center; }
    .meio { justify-content: center; }
  `,
})
export class LabJanela {
  readonly pixels = IMG.flatMap((l, y) => l.map((c, x) => ({ x, y, fill: rgb(c) })));
  readonly k = signal(4);
  readonly s = signal(2);
  readonly pos = signal(0);
  readonly visto = signal(0);
  readonly tocando = signal(false);
  private tempo?: ReturnType<typeof setInterval>;
  readonly n = computed(() => Math.floor((16 - this.k()) / this.s()) + 1);
  readonly janela = computed(() => ({ l: Math.floor(this.pos() / this.n()) * this.s(), c: (this.pos() % this.n()) * this.s() }));
  readonly saida = computed(() => {
    const n = this.n();
    const k = this.k();
    const s = this.s();
    const t = 160 / n;
    return Array.from({ length: n * n }, (_, i) => {
      const l0 = Math.floor(i / n) * s;
      const c0 = (i % n) * s;
      const soma = [0, 0, 0];
      for (let l = l0; l < l0 + k; l++) for (let c = c0; c < c0 + k; c++) IMG[l][c].forEach((v, j) => (soma[j] += v));
      return { x: (i % n) * t, y: Math.floor(i / n) * t, t, atual: i === this.pos(), fill: i <= this.visto() ? rgb(soma.map((v) => v / (k * k))) : 'var(--sup)' };
    });
  });

  constructor() {
    inject(DestroyRef).onDestroy(() => clearInterval(this.tempo));
  }
  private parar() {
    clearInterval(this.tempo);
    this.tocando.set(false);
  }
  private por(p: number) {
    this.pos.set(p);
    this.visto.set(Math.max(this.visto(), p));
  }
  ajustar(k: number, s: number) {
    this.parar();
    this.k.set(k);
    this.s.set(s);
    this.pos.set(0);
    this.visto.set(0);
  }
  mover(d: number) {
    this.parar();
    this.por(Math.max(0, Math.min(this.n() ** 2 - 1, this.pos() + d)));
  }
  ir(x: number, y: number) {
    this.parar();
    const lim = this.n() - 1;
    const c = Math.min(lim, Math.round(Math.max(0, x - this.k() / 2) / this.s()));
    const l = Math.min(lim, Math.round(Math.max(0, y - this.k() / 2) / this.s()));
    this.por(l * this.n() + c);
  }
  tocar() {
    if (this.tocando()) return this.parar();
    if (this.pos() === this.n() ** 2 - 1) this.ajustar(this.k(), this.s());
    this.tocando.set(true);
    this.tempo = setInterval(() => {
      this.por(Math.min(this.n() ** 2 - 1, this.pos() + 1));
      if (this.pos() === this.n() ** 2 - 1) this.parar();
    }, Math.max(60, 4500 / this.n() ** 2));
  }
}
