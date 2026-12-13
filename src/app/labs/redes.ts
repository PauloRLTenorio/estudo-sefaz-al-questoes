import { Component, computed, signal } from '@angular/core';
import { num, pct, sorteador } from '../core/util';
import { Passos } from '../shared/passos';

type Ativ = 'degrau' | 'sinal' | 'sigmoide' | 'tanh' | 'relu' | 'softplus';
function ativar(f: Ativ, x: number, limiar = 0.6) {
  if (f === 'degrau') return x >= limiar ? 1 : 0;
  if (f === 'relu') return Math.max(0, x);
  if (f === 'sinal') return Math.sign(x);
  if (f === 'tanh') return Math.tanh(x);
  if (f === 'softplus') return Math.log(1 + Math.exp(x));
  return 1 / (1 + Math.exp(-x));
}

/* ---------- um neurônio ---------- */
@Component({
  selector: 'lab-neuronio',
  template: `
    <div class="duas">
      <div>
        <label class="faixa">Entrada x₁ (área do imóvel) <output>{{ f(x1()) }}</output>
          <input type="range" min="0" max="2" step="0.1" [value]="x1()" (input)="x1.set(+$any($event.target).value)" />
        </label>
        <label class="faixa">Entrada x₂ (quartos) <output>{{ f(x2()) }}</output>
          <input type="range" min="0" max="2" step="0.1" [value]="x2()" (input)="x2.set(+$any($event.target).value)" />
        </label>
      </div>
      <div>
        <label class="faixa">Peso w₁ <output>{{ f(w1()) }}</output>
          <input type="range" min="-2" max="2" step="0.1" [value]="w1()" (input)="w1.set(+$any($event.target).value)" />
        </label>
        <label class="faixa">Peso w₂ <output>{{ f(w2()) }}</output>
          <input type="range" min="-2" max="2" step="0.1" [value]="w2()" (input)="w2.set(+$any($event.target).value)" />
        </label>
        <label class="faixa">Viés (bias) b <output>{{ f(b()) }}</output>
          <input type="range" min="-3" max="3" step="0.1" [value]="b()" (input)="b.set(+$any($event.target).value)" />
        </label>
      </div>
    </div>
    <div class="controles">
      <span class="mini"><b>Ativação:</b></span>
      <button class="p" [attr.aria-pressed]="at() === 'degrau'" (click)="at.set('degrau')">Degrau (limiar 0,6)</button>
      <button class="p" [attr.aria-pressed]="at() === 'relu'" (click)="at.set('relu')">ReLU</button>
      <button class="p" [attr.aria-pressed]="at() === 'sigmoide'" (click)="at.set('sigmoide')">Sigmoide</button>
    </div>
    <div class="palco">
      <svg viewBox="0 0 360 180" role="img" aria-label="Diagrama de um neurônio">
        <line x1="52" y1="45" x2="168" y2="90" [attr.stroke]="w1() < 0 ? 'var(--g1)' : 'var(--g2)'" [attr.stroke-width]="1 + abs(w1()) * 4" />
        <line x1="52" y1="135" x2="168" y2="90" [attr.stroke]="w2() < 0 ? 'var(--g1)' : 'var(--g2)'" [attr.stroke-width]="1 + abs(w2()) * 4" />
        <line x1="222" y1="90" x2="300" y2="90" stroke="var(--acc)" [attr.stroke-width]="1.5 + min(abs(y()), 3) * 2" />
        <circle cx="34" cy="45" r="24" fill="var(--sup)" stroke="var(--acc)" stroke-width="2.5" />
        <circle cx="34" cy="135" r="24" fill="var(--sup)" stroke="var(--acc)" stroke-width="2.5" />
        <text x="34" y="50" text-anchor="middle" font-size="13" font-weight="700" fill="var(--tinta)">{{ f(x1()) }}</text>
        <text x="34" y="140" text-anchor="middle" font-size="13" font-weight="700" fill="var(--tinta)">{{ f(x2()) }}</text>
        <text x="108" y="52" text-anchor="middle" font-size="12" fill="var(--suave)">× {{ f(w1()) }}</text>
        <text x="108" y="136" text-anchor="middle" font-size="12" fill="var(--suave)">× {{ f(w2()) }}</text>
        <circle cx="196" cy="90" r="30" fill="var(--prim-fraco)" stroke="var(--acc)" stroke-width="2.5" />
        <text x="196" y="86" text-anchor="middle" font-size="11" fill="var(--suave)">soma</text>
        <text x="196" y="103" text-anchor="middle" font-size="15" font-weight="800" fill="var(--tinta)">{{ f(soma()) }}</text>
        <text x="196" y="140" text-anchor="middle" font-size="12" fill="var(--suave)">viés {{ f(b()) }}</text>
        <circle cx="326" cy="90" r="27" [attr.fill]="y() > 0 ? 'var(--ok-bg)' : 'var(--sup)'" stroke="var(--acc)" stroke-width="2.5" />
        <text x="326" y="95" text-anchor="middle" font-size="15" font-weight="800" fill="var(--tinta)">{{ f(y()) }}</text>
        <text x="261" y="78" text-anchor="middle" font-size="11" fill="var(--suave)">ativação</text>
      </svg>
    </div>
    <div class="msg" [class.ok]="y() > 0" role="status">
      <p><code>soma = {{ f(x1()) }}×{{ f(w1()) }} + {{ f(x2()) }}×{{ f(w2()) }} + ({{ f(b()) }}) = {{ f(soma()) }}</code></p>
      <p>Saída = <strong>{{ f(y()) }}</strong>: {{ y() === 0 ? 'neurônio DESLIGADO.' : 'neurônio ativado.' }}</p>
    </div>
  `,
})
export class LabNeuronio {
  readonly x1 = signal(1);
  readonly x2 = signal(0.5);
  readonly w1 = signal(0.4);
  readonly w2 = signal(0.2);
  readonly b = signal(-0.2);
  readonly at = signal<Ativ>('degrau');
  readonly soma = computed(() => this.x1() * this.w1() + this.x2() * this.w2() + this.b());
  readonly y = computed(() => ativar(this.at(), this.soma() + 1e-9));
  readonly abs = Math.abs;
  readonly min = Math.min;
  f(v: number) {
    return num(v);
  }
}

/* ---------- funções de ativação ---------- */
@Component({
  selector: 'lab-ativacao',
  template: `
    <div class="controles">
      @for (o of opcoes; track o.id) {
        <button [attr.aria-pressed]="fn() === o.id" (click)="fn.set(o.id)">{{ o.nome }}</button>
      }
    </div>
    <label class="faixa">Entrada do neurônio (soma ponderada) <output>{{ f(x()) }}</output>
      <input type="range" min="-4" max="4" step="0.1" [value]="x()" (input)="x.set(+$any($event.target).value)" />
    </label>
    <div class="palco">
      <svg viewBox="0 0 360 208" role="img" aria-label="Gráfico da função de ativação">
        <line x1="10" x2="350" y1="160" y2="160" stroke="var(--linha)" stroke-width="2" />
        <line x1="180" x2="180" y1="8" y2="192" stroke="var(--linha)" stroke-width="2" />
        <text x="170" y="121" text-anchor="end" font-size="11" fill="var(--suave)">1</text>
        <line x1="176" x2="184" y1="125" y2="125" stroke="var(--suave)" />
        <text x="193" y="199" font-size="11" fill="var(--suave)">−1</text>
        <line x1="176" x2="184" y1="195" y2="195" stroke="var(--suave)" />
        <path [attr.d]="curva()" fill="none" stroke="var(--acc)" stroke-width="3.5" />
        <circle [attr.cx]="px(x())" [attr.cy]="py(y())" r="8" style="fill: var(--g1)" />
        <text x="348" y="176" text-anchor="end" font-size="11" fill="var(--suave)">entrada</text>
        <text x="174" y="18" text-anchor="end" font-size="11" fill="var(--suave)">saída</text>
      </svg>
    </div>
    <div class="msg" role="status">
      <p>Entrada <b>{{ f(x()) }}</b> → saída <strong>{{ f(y()) }}</strong></p>
      <p class="mini">{{ explica() }}</p>
    </div>
  `,
})
export class LabAtivacao {
  readonly opcoes: { id: Ativ; nome: string }[] = [
    { id: 'degrau', nome: 'Degrau' },
    { id: 'sinal', nome: 'Sinal' },
    { id: 'sigmoide', nome: 'Sigmoide' },
    { id: 'tanh', nome: 'TanH' },
    { id: 'relu', nome: 'ReLU' },
    { id: 'softplus', nome: 'Softplus' },
  ];
  readonly fn = signal<Ativ>('degrau');
  readonly x = signal(0);
  readonly y = computed(() => ativar(this.fn(), this.x()));
  readonly curva = computed(() => {
    const f = this.fn();
    return Array.from({ length: 161 }, (_, i) => {
      const x = -4 + i * 0.05;
      return `${i ? 'L' : 'M'}${this.px(x).toFixed(1)} ${this.py(ativar(f, x)).toFixed(1)}`;
    }).join('');
  });
  readonly explica = computed(() =>
    ({
      degrau: 'Tudo ou nada: abaixo do limiar (0,6) a saída é 0; a partir dele é 1, não importa quanto.',
      relu: 'máx(0, x): negativo vira 0 (neurônio desligado); positivo passa exatamente como é.',
      sigmoide: 'Curva em S: qualquer entrada vira um número entre 0 e 1.',
      sinal: 'Só o sinal importa: negativo vira −1, positivo vira 1 e o zero fica 0.',
      tanh: 'Também em S, mas entre −1 e 1, passando pelo zero.',
      softplus: 'Uma ReLU suavizada: nunca chega a zero e não tem quina.',
    })[this.fn()],
  );
  px(x: number) {
    return 180 + x * 42;
  }
  py(y: number) {
    return 160 - y * 35;
  }
  f(v: number) {
    return num(v);
  }
}

/* ---------- camada de saída ---------- */
@Component({
  selector: 'lab-saida',
  template: `
    <div class="controles">
      <button [attr.aria-pressed]="modo() === 'sig'" (click)="modo.set('sig')">Sigmoide</button>
      <button [attr.aria-pressed]="modo() === 'soft'" (click)="modo.set('soft')">Softmax</button>
      <button [attr.aria-pressed]="modo() === 'lin'" (click)="modo.set('lin')">Linear</button>
    </div>

    @if (modo() === 'soft') {
      @for (c of classes; track c; let i = $index) {
        <label class="faixa">Pontuação bruta: {{ c }} <output>{{ f(z()[i]) }}</output>
          <input type="range" min="-3" max="3" step="0.1" [value]="z()[i]" (input)="mudar(i, +$any($event.target).value)" />
        </label>
      }
      @for (p of probs(); track $index) {
        <div class="barraP"><span>{{ classes[$index] }}</span><div class="barra"><i [style.width.%]="p * 100"></i></div><b>{{ pc(p) }}</b></div>
      }
      <div class="msg"><p><strong>Softmax → multiclasse.</strong> As probabilidades somam 100%: subir uma derruba as outras. Vence <b>{{ classes[vence()] }}</b>.</p></div>
    } @else {
      <label class="faixa">Valor que chega à saída <output>{{ f(v()) }}</output>
        <input type="range" min="-6" max="6" step="0.1" [value]="v()" (input)="v.set(+$any($event.target).value)" />
      </label>
      @if (modo() === 'sig') {
        <div class="barraP"><span>Classe 1</span><div class="barra"><i [style.width.%]="sig() * 100"></i></div><b>{{ pc(sig()) }}</b></div>
        <div class="msg"><p><strong>Sigmoide → binária.</strong> Um número de 0 a 1. Com limiar 0,5: <b>classe {{ sig() >= 0.5 ? 1 : 0 }}</b>.</p></div>
      } @else {
        <div class="msg"><p><strong>Linear → regressão.</strong> A saída é o próprio número: <span class="numero">{{ f(v()) }}</span> (poderia ser o preço do imóvel).</p></div>
      }
    }
  `,
  styles: `
    .barraP { display: grid; grid-template-columns: 84px 1fr 52px; gap: 8px; align-items: center; margin: 6px 0; font-size: 0.9rem; }
    .barraP .barra { height: 14px; }
    .barraP b { text-align: right; font-variant-numeric: tabular-nums; }
  `,
})
export class LabSaida {
  readonly classes = ['Casa', 'Apartamento', 'Terreno'];
  readonly modo = signal<'sig' | 'soft' | 'lin'>('sig');
  readonly v = signal(-0.4);
  readonly z = signal([0.2, 1, 1]);
  readonly sig = computed(() => 1 / (1 + Math.exp(-this.v())));
  readonly probs = computed(() => {
    const e = this.z().map(Math.exp);
    const s = e.reduce((a, b) => a + b, 0);
    return e.map((x) => x / s);
  });
  readonly vence = computed(() => this.probs().indexOf(Math.max(...this.probs())));
  mudar(i: number, v: number) {
    this.z.update((z) => z.map((x, j) => (j === i ? v : x)));
  }
  f(v: number) {
    return num(v);
  }
  pc(v: number) {
    return pct(v, 1);
  }
}

/* ---------- difusão ---------- */
/** praia desenhada ponto a ponto; `v` = variação criada na geração */
function praia(v: boolean): number[][] {
  const tronco = v ? 25 : 6;
  const sol = v ? [8, 6] : [23, 5];
  const px: number[][] = [];
  for (let y = 0; y < 24; y++) {
    for (let x = 0; x < 32; x++) {
      let c = y < 13 ? (v ? [120 + y * 10, 90 + y * 6, 190 - y * 4] : [250, 140 + y * 7, 90 + y * 9]) : y < 18 ? [30, 110 + (y % 2) * 25, 165] : [232, 200, 140];
      if ((x - sol[0]) ** 2 + (y - sol[1]) ** 2 < 8) c = [255, 232, 90];
      if (x >= tronco && x <= tronco + 1 && y > 7 && y < 21) c = [110, 72, 40];
      const dx = x - tronco - 0.5;
      const dy = y - 7;
      if (Math.abs(dx) <= 6 && (Math.abs(dy - Math.abs(dx) * 0.45 + 1) < 1.1 || (Math.abs(dx) < 3 && Math.abs(dy) < 1.5))) c = [30, 130, 70];
      px.push(c);
    }
  }
  return px;
}
const ORIGINAL = praia(false);
const NOVA = praia(true);
const RUIDO = (() => {
  const r = sorteador(99);
  return ORIGINAL.map(() => [r() * 255, r() * 255, r() * 255]);
})();

@Component({
  selector: 'lab-difusao',
  imports: [Passos],
  template: `
    <div class="controles">
      <button [attr.aria-pressed]="!volta()" (click)="modo(false)">→ Forward: sujar (treino)</button>
      <button [attr.aria-pressed]="volta()" (click)="modo(true)">← Reverse: limpar (gerar)</button>
    </div>
    <div class="palco" style="max-width:420px;margin:0 auto">
      <svg viewBox="0 0 320 240" role="img" aria-label="Imagem com ruído" shape-rendering="crispEdges">
        @for (f of pixels(); track $index) {
          <rect [attr.x]="($index % 32) * 10" [attr.y]="linha($index) * 10" width="10.3" height="10.3" [attr.fill]="f" />
        }
      </svg>
    </div>
    <app-passos [(i)]="passo" [total]="6" [ritmo]="800" />
    <div class="msg" [class.ok]="volta() && passo() === 5" role="status"><p>{{ fala() }}</p></div>
  `,
})
export class LabDifusao {
  readonly volta = signal(false);
  readonly passo = signal(0);
  readonly pixels = computed(() => {
    const t = this.volta() ? 1 - this.passo() / 5 : this.passo() / 5;
    const base = this.volta() ? NOVA : ORIGINAL;
    return base.map((cor, i) => `rgb(${cor.map((c, k) => Math.round(c * (1 - t) + RUIDO[i][k] * t)).join(',')})`);
  });
  readonly fala = computed(() => {
    const p = this.passo();
    if (!this.volta()) return ['Treino: começa com uma imagem real.', 'Entra um pouco de ruído.', 'Os detalhes somem.', 'Só restam manchas.', 'Quase irreconhecível.', 'Ruído puro. O modelo viu cada passo e aprende a desfazê-lo.'][p];
    return ['Geração: parte de ruído aleatório, sem imagem nenhuma.', 'O modelo estima o ruído e tira um pouco.', 'Surgem as primeiras formas.', 'Céu, mar e areia se separam.', 'Aparecem os detalhes.', 'Imagem NOVA: parecida com as do treino, mas não é cópia daquela.'][p];
  });
  modo(v: boolean) {
    this.volta.set(v);
    this.passo.set(0);
  }
  linha(i: number) {
    return Math.floor(i / 32);
  }
}

/* ---------- atenção ---------- */
const FRASE = ['O', 'auditor', 'multou', 'a', 'empresa', 'porque', 'ela', 'atrasou', 'o', 'imposto'];
type Mapa = Record<number, Record<number, number>>;
const CABECAS: { nome: string; mapa: Mapa }[] = [
  { nome: 'Cabeça 1', mapa: { 6: { 4: 0.78, 1: 0.08 }, 2: { 1: 0.55, 4: 0.35 }, 7: { 6: 0.5, 4: 0.34 }, 9: { 8: 0.4, 7: 0.45 }, 1: { 0: 0.5, 2: 0.4 }, 4: { 3: 0.45, 2: 0.3, 6: 0.2 } } },
  { nome: 'Cabeça 2', mapa: { 6: { 7: 0.7, 5: 0.18 }, 2: { 5: 0.5, 7: 0.34 }, 7: { 9: 0.72, 5: 0.14 }, 9: { 7: 0.66, 2: 0.18 }, 1: { 2: 0.74 }, 4: { 7: 0.5, 2: 0.3 } } },
  { nome: 'Cabeça 3', mapa: { 6: { 5: 0.6, 4: 0.25 }, 2: { 9: 0.4, 5: 0.35 }, 7: { 5: 0.55, 2: 0.3 }, 9: { 2: 0.5, 8: 0.3 }, 1: { 4: 0.6 }, 4: { 1: 0.5, 9: 0.3 } } },
];

@Component({
  selector: 'lab-atencao',
  template: `
    <div class="controles">
      @for (c of cabecas; track c.nome) {
        <button class="p" [attr.aria-pressed]="h() === $index" (click)="h.set($index)">{{ c.nome }}</button>
      }
    </div>
    <div class="palco frase">
      @for (w of frase; track $index; let i = $index) {
        <button class="p w" [class.alvo]="sel() === i" [style.--f]="peso(i)" [disabled]="false" (click)="escolher(i)">
          {{ w }}@if (peso(i) > 0) { <small>{{ pc(peso(i)) }}</small> }
        </button>
      }
    </div>
    <div class="msg" role="status">
      <p>Ao processar <strong>"{{ frase[sel()] }}"</strong>, {{ forte() }}</p>
      <p class="mini suave">Pesos inventados para ilustrar. Toque em "ela", "multou", "atrasou", "auditor", "empresa" ou "imposto".</p>
    </div>
  `,
  styles: `
    .frase { display: flex; flex-wrap: wrap; gap: 6px; justify-content: center; }
    .w { flex-direction: column; gap: 0; min-width: 44px; background: color-mix(in srgb, var(--acc) calc(var(--f) * 75%), var(--sup)); }
    .w.alvo { border: 3px solid var(--g1); }
    .w small { font-size: 0.68rem; opacity: 0.85; }
  `,
})
export class LabAtencao {
  readonly frase = FRASE;
  readonly cabecas = CABECAS;
  readonly h = signal(0);
  readonly sel = signal(6);
  readonly forte = computed(() => {
    const m = CABECAS[this.h()].mapa[this.sel()];
    if (!m) return 'esta cabeça não destaca ninguém no exemplo.';
    const [i] = Object.entries(m).sort((a, b) => b[1] - a[1])[0];
    return `a ${CABECAS[this.h()].nome.toLowerCase()} presta mais atenção em "${FRASE[+i]}".`;
  });
  peso(i: number) {
    return CABECAS[this.h()].mapa[this.sel()]?.[i] ?? 0;
  }
  pc(v: number) {
    return pct(v);
  }
  escolher(i: number) {
    this.sel.set(i);
  }
}

/* ---------- cebola ---------- */
const CAMADAS = [
  { sigla: 'IA', nome: 'Inteligência artificial', d: 'Tudo que busca comportamento inteligente, inclusive regras escritas à mão (sistemas especialistas).' },
  { sigla: 'ML', nome: 'Machine learning', d: 'A parte da IA que aprende com dados: árvores, k-means, SVM, regressões…' },
  { sigla: 'RNA', nome: 'Redes neurais artificiais', d: 'A parte do ML feita de neurônios, pesos e camadas.' },
  { sigla: 'DL', nome: 'Deep learning', d: 'Redes com várias camadas ocultas: CNN, LSTM, Transformer. Extraem sozinhas as características.' },
];
const ITENS = [
  { t: 'Sistema especialista de regras fiscais', n: 0 },
  { t: 'Árvore de decisão treinada com dados', n: 1 },
  { t: 'Rede com uma única camada oculta', n: 2 },
  { t: 'Transformer de um LLM', n: 3 },
];

@Component({
  selector: 'lab-cebola',
  template: `
    <div class="palco">
      <svg viewBox="0 0 320 300" role="group" aria-label="Camadas: IA, machine learning, redes neurais, deep learning" style="max-width:420px;margin:0 auto">
        @for (c of camadas; track c.sigla; let i = $index) {
          <g class="c" tabindex="0" role="button" [attr.aria-label]="c.nome" (click)="sel.set(i)" (keydown.enter)="sel.set(i)">
            <circle cx="160" [attr.cy]="150 + i * 22" [attr.r]="146 - i * 34" [attr.fill]="sel() === i ? 'var(--acc)' : 'var(--sup)'" stroke="var(--acc)" stroke-width="2.5" />
            <text x="160" [attr.y]="i === 3 ? 222 : 26 + i * 56" text-anchor="middle" font-size="17" font-weight="800" [attr.fill]="sel() === i ? 'var(--prim-ink)' : 'var(--tinta)'">{{ c.sigla }}</text>
          </g>
        }
      </svg>
    </div>
    <div class="msg entra" role="status"><p><strong>{{ camadas[sel()].nome }}.</strong> {{ camadas[sel()].d }}</p></div>
    <p style="margin:12px 0 4px"><b>Qual é a camada MAIS INTERNA de cada exemplo?</b></p>
    @for (it of itens; track it.t; let i = $index) {
      <div class="item">
        <span>{{ it.t }}</span>
        <div class="linha">
          @for (c of camadas; track c.sigla; let n = $index) {
            <button class="p" [class.certo]="resp()[i] === n && it.n === n" [class.errado]="resp()[i] === n && it.n !== n" (click)="marcar(i, n)">{{ c.sigla }}{{ resp()[i] === n ? (it.n === n ? ' ✔' : ' ✖') : '' }}</button>
          }
        </div>
      </div>
    }
  `,
  styles: `
    .c { cursor: pointer; }
    .c:focus-visible circle { stroke: #f0a81c; stroke-width: 5; }
    .item { border-top: 1px solid var(--linha); padding: 8px 0; display: grid; gap: 5px; }
    .certo { background: var(--ok-bg); border-color: var(--ok-linha); }
    .errado { background: var(--ruim-bg); border-color: var(--ruim-linha); }
  `,
})
export class LabCebola {
  readonly camadas = CAMADAS;
  readonly itens = ITENS;
  readonly sel = signal(0);
  readonly resp = signal<Record<number, number>>({});
  marcar(i: number, n: number) {
    this.resp.update((r) => ({ ...r, [i]: n }));
  }
}
