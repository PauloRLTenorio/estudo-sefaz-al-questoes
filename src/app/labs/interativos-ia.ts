import { Component, computed, signal } from '@angular/core';
import { num, pct, sorteador } from '../core/util';
import { capturar, noSvg } from './arrasto';

/* ---------- janela de contexto ---------- */
const CONVERSA = [
  { quem: 'Você', t: 'O CNPJ da empresa é 12.345. Guarde.', n: 14 },
  { quem: 'IA', t: 'Anotado: CNPJ 12.345.', n: 9 },
  { quem: 'Você', t: 'Resuma a regra do ICMS que colei.', n: 26 },
  { quem: 'IA', t: 'Resumo da regra em três pontos…', n: 30 },
  { quem: 'Você', t: 'Agora escreva um e-mail ao contador.', n: 16 },
  { quem: 'IA', t: 'Prezado, segue o que apuramos…', n: 34 },
];

@Component({
  selector: 'lab-contexto',
  template: `
    <label class="faixa">Tamanho da janela <output>{{ janela() }} tokens</output>
      <input type="range" min="40" max="140" step="10" [value]="janela()" (input)="janela.set(+$any($event.target).value)" />
    </label>
    <div class="palco">
      @for (m of mensagens(); track $index) {
        <div class="bolha entra" [class.eu]="m.quem === 'Você'" [class.fora]="m.fora"><small>{{ m.quem }} · {{ m.n }} tokens{{ m.fora ? ' · FORA da janela' : '' }}</small>{{ m.t }}</div>
      }
    </div>
    <div class="barra" aria-label="Janela usada"><i [style.width.%]="uso()"></i></div>
    <div class="controles">
      <button class="prim" (click)="total.set(total() + 1)" [disabled]="total() >= max">Continuar a conversa</button>
      <button class="liso" (click)="total.set(2)">↺</button>
    </div>
    <div class="msg" [class.ok]="!esqueceu()" [class.ruim]="esqueceu()" role="status">
      <p><b>Pergunta:</b> qual era o CNPJ?</p>
      <p>{{ esqueceu() ? 'A primeira mensagem saiu da janela: o modelo não a “enxerga” mais e pode inventar um número.' : '“12.345”. A mensagem ainda está dentro da janela.' }}</p>
    </div>
  `,
  styles: `
    .bolha { max-width: 85%; border: 1px solid var(--linha); border-radius: 12px; padding: 6px 10px; margin: 5px 0; background: var(--sup); font-size: 0.92rem; }
    .bolha.eu { margin-left: auto; background: var(--prim-fraco); }
    .bolha small { display: block; color: var(--suave); font-size: 0.72rem; }
    .bolha.fora { opacity: 0.45; border-style: dashed; }
    .barra { margin-top: 8px; }
  `,
})
export class LabContexto {
  readonly max = CONVERSA.length;
  readonly janela = signal(70);
  readonly total = signal(2);
  readonly mensagens = computed(() => {
    let soma = 0;
    return CONVERSA.slice(0, this.total())
      .reverse()
      .map((m) => ({ ...m, fora: (soma += m.n) > this.janela() }))
      .reverse();
  });
  readonly uso = computed(() => Math.min(100, (this.mensagens().filter((m) => !m.fora).reduce((s, m) => s + m.n, 0) / this.janela()) * 100));
  readonly esqueceu = computed(() => this.mensagens()[0].fora);
}

/* ---------- zero-shot x few-shot ---------- */
const EXEMPLOS = [
  ['"Posto Beira-Mar, 40 litros"', 'TRANSPORTE'],
  ['"Papelaria, 10 resmas"', 'MATERIAL'],
  ['"Hotel em Arapiraca, 2 diárias"', 'HOSPEDAGEM'],
];

@Component({
  selector: 'lab-shot',
  template: `
    <div class="controles">
      @for (o of opcoes; track o.n) {
        <button [attr.aria-pressed]="n() === o.n" (click)="n.set(o.n)">{{ o.nome }}</button>
      }
    </div>
    <div class="palco prompt">
      <small>O QUE VAI NO PROMPT</small>
      <p>Classifique a despesa.</p>
      @for (e of exemplos(); track e[0]) {
        <p class="ex entra">{{ e[0] }} → <b>{{ e[1] }}</b></p>
      }
      <p>"Táxi até o fórum" → ?</p>
    </div>
    <div class="msg" [class.ok]="n() > 0" role="status">
      <p><b>Resposta:</b> {{ saida() }}</p>
      <p class="mini">{{ explica() }}</p>
    </div>
    <p class="mini suave">Respostas ilustrativas.</p>
  `,
  styles: `
    .prompt small { color: var(--suave); font-weight: 800; }
    .prompt p { margin: 4px 0; }
    .ex { border-left: 4px solid var(--acc); padding-left: 8px; }
  `,
})
export class LabShot {
  readonly opcoes = [{ n: 0, nome: 'Zero-shot' }, { n: 1, nome: 'One-shot' }, { n: 3, nome: 'Few-shot' }];
  readonly n = signal(0);
  readonly exemplos = computed(() => EXEMPLOS.slice(0, this.n()));
  readonly saida = computed(() =>
    this.n() === 0 ? '“Essa despesa parece ligada a deslocamento, então pode ser considerada um gasto de transporte, mas depende do órgão…”' : 'TRANSPORTE',
  );
  readonly explica = computed(() =>
    this.n() === 0 ? 'Sem exemplo, o modelo usa só o que aprendeu no treino e escolhe o formato que quiser.' : this.n() === 1 ? 'Um exemplo já mostrou o formato da resposta.' : 'Vários exemplos mostram o formato e as categorias que existem. O modelo não foi retreinado: os exemplos só estão no prompt.',
  );
}

/* ---------- embeddings: perto = parecido ---------- */
const PALAVRAS = [
  { t: 'ICMS', x: 62, y: 52 }, { t: 'IPVA', x: 112, y: 36 }, { t: 'imposto', x: 90, y: 82 }, { t: 'alíquota', x: 46, y: 100 },
  { t: 'cachorro', x: 282, y: 58 }, { t: 'gato', x: 316, y: 88 }, { t: 'ração', x: 264, y: 104 },
  { t: 'servidor', x: 150, y: 214 }, { t: 'backup', x: 204, y: 238 }, { t: 'banco de dados', x: 214, y: 196 },
];
const BUSCAS = [
  { nome: 'tributo sobre mercadoria', x: 80, y: 62 },
  { nome: 'bicho de estimação', x: 296, y: 80 },
  { nome: 'guardar uma cópia', x: 196, y: 222 },
];

@Component({
  selector: 'lab-embeddings',
  template: `
    <div class="controles">
      @for (b of buscas; track b.nome) {
        <button class="p" [attr.aria-pressed]="rotulo() === b.nome" (click)="buscar(b)">“{{ b.nome }}”</button>
      }
    </div>
    <div class="palco">
      <svg viewBox="0 0 360 270" role="img" aria-label="Mapa de significados" style="max-width:460px;margin:0 auto">
        @for (v of vizinhos(); track v.t) {
          <line [attr.x1]="q().x" [attr.y1]="q().y" [attr.x2]="v.x" [attr.y2]="v.y" stroke="var(--g1)" stroke-width="2" />
        }
        @for (p of palavras; track p.t) {
          <circle [attr.cx]="p.x" [attr.cy]="p.y" [attr.r]="perto(p.t) ? 8 : 5" [attr.fill]="perto(p.t) ? 'var(--g1)' : 'var(--cinza)'" />
          <text [attr.x]="p.x" [attr.y]="p.y - 11" text-anchor="middle" font-size="12" [attr.font-weight]="perto(p.t) ? 800 : 400" fill="var(--tinta)">{{ p.t }}</text>
        }
        <g class="q" (pointerdown)="pegar($event)" (pointermove)="arrastar($event)" (pointerup)="preso = false" (pointercancel)="preso = false" (touchstart)="$event.preventDefault()">
          <circle [attr.cx]="q().x" [attr.cy]="q().y" r="24" fill="transparent" />
          <text [attr.x]="q().x" [attr.y]="q().y + 9" text-anchor="middle" font-size="26">⭐</text>
        </g>
      </svg>
    </div>
    <div class="msg" role="status"><p><b>Recuperados:</b> {{ lista() }}.</p><p class="mini">A ⭐ é a pergunta já transformada em vetor (arraste-a). A busca pega o que está mais perto em SIGNIFICADO, mesmo sem nenhuma palavra igual.</p></div>
  `,
  styles: `.q { cursor: grab; }`,
})
export class LabEmbeddings {
  readonly palavras = PALAVRAS;
  readonly buscas = BUSCAS;
  readonly q = signal({ x: 80, y: 62 });
  readonly rotulo = signal(BUSCAS[0].nome);
  preso = false;
  readonly vizinhos = computed(() => {
    const q = this.q();
    return [...PALAVRAS].sort((a, b) => Math.hypot(a.x - q.x, a.y - q.y) - Math.hypot(b.x - q.x, b.y - q.y)).slice(0, 3);
  });
  readonly lista = computed(() => this.vizinhos().map((v) => v.t).join(', '));

  perto(t: string) {
    return this.vizinhos().some((v) => v.t === t);
  }
  buscar(b: (typeof BUSCAS)[number]) {
    this.rotulo.set(b.nome);
    this.q.set({ x: b.x, y: b.y });
  }
  pegar(ev: PointerEvent) {
    capturar(ev);
    this.preso = true;
  }
  arrastar(ev: PointerEvent) {
    if (!this.preso) return;
    const p = noSvg(ev);
    this.rotulo.set('');
    this.q.set({ x: Math.max(14, Math.min(346, p.x)), y: Math.max(14, Math.min(256, p.y)) });
  }
}

/* ---------- árvore de decisão: o caminho explica ---------- */
@Component({
  selector: 'lab-arvore',
  template: `
    <div class="controles">
      <button [attr.aria-pressed]="atrasou()" (click)="atrasou.set(!atrasou())">Atrasou pagamento: {{ atrasou() ? 'sim' : 'não' }}</button>
      <button [attr.aria-pressed]="declara()" (click)="declara.set(!declara())">Declara no prazo: {{ declara() ? 'sim' : 'não' }}</button>
    </div>
    <label class="faixa">Dívida <output>R$ {{ divida() }} mil</output>
      <input type="range" min="0" max="100" step="5" [value]="divida()" (input)="divida.set(+$any($event.target).value)" />
    </label>
    <div class="palco">
      <svg viewBox="0 0 360 230" role="img" aria-label="Árvore de decisão" style="max-width:460px;margin:0 auto">
        @for (g of galhos; track g.d) {
          <path [attr.d]="g.d" fill="none" [attr.stroke]="caminho().includes(g.para) ? 'var(--g1)' : 'var(--linha)'" [attr.stroke-width]="caminho().includes(g.para) ? 5 : 2" />
          <text [attr.x]="g.x" [attr.y]="g.y" font-size="11" fill="var(--suave)">{{ g.r }}</text>
        }
        @for (n of nos; track n.id) {
          <rect [attr.x]="n.x - n.w / 2" [attr.y]="n.y - 16" [attr.width]="n.w" height="32" rx="9" [attr.fill]="caminho().includes(n.id) ? 'var(--prim-fraco)' : 'var(--sup)'" stroke="var(--acc)" [attr.stroke-width]="caminho().includes(n.id) ? 3 : 1" />
          <text [attr.x]="n.x" [attr.y]="n.y + 4" text-anchor="middle" font-size="12" font-weight="700" fill="var(--tinta)">{{ n.t }}</text>
        }
      </svg>
    </div>
    <div class="msg" role="status"><p><b>Risco {{ risco() }}.</b> Porque: {{ porque() }}. Essa explicação sai direto do caminho: a árvore é interpretável.</p></div>
  `,
})
export class LabArvore {
  readonly nos = [
    { id: 'raiz', t: 'Atrasou?', x: 180, y: 24, w: 90 },
    { id: 'div', t: 'Dívida > 50 mil?', x: 88, y: 105, w: 124 },
    { id: 'dec', t: 'Declara no prazo?', x: 272, y: 105, w: 130 },
    { id: 'alto', t: '🔴 Alto', x: 46, y: 196, w: 72 },
    { id: 'm1', t: '🟡 Médio', x: 132, y: 196, w: 76 },
    { id: 'baixo', t: '🟢 Baixo', x: 228, y: 196, w: 76 },
    { id: 'm2', t: '🟡 Médio', x: 316, y: 196, w: 76 },
  ];
  readonly galhos = [
    { d: 'M180 40L88 89', para: 'div', r: 'sim', x: 108, y: 62 },
    { d: 'M180 40L272 89', para: 'dec', r: 'não', x: 236, y: 62 },
    { d: 'M88 121L46 180', para: 'alto', r: 'sim', x: 42, y: 150 },
    { d: 'M88 121L132 180', para: 'm1', r: 'não', x: 118, y: 150 },
    { d: 'M272 121L228 180', para: 'baixo', r: 'sim', x: 228, y: 150 },
    { d: 'M272 121L316 180', para: 'm2', r: 'não', x: 302, y: 150 },
  ];
  readonly atrasou = signal(true);
  readonly declara = signal(true);
  readonly divida = signal(70);
  readonly caminho = computed(() => {
    if (this.atrasou()) return ['raiz', 'div', this.divida() > 50 ? 'alto' : 'm1'];
    return ['raiz', 'dec', this.declara() ? 'baixo' : 'm2'];
  });
  readonly risco = computed(() => ({ alto: 'alto', m1: 'médio', m2: 'médio', baixo: 'baixo' })[this.caminho()[2] as 'alto']);
  readonly porque = computed(() =>
    this.atrasou() ? `atrasou o pagamento e a dívida ${this.divida() > 50 ? 'passa' : 'não passa'} de 50 mil` : `não atrasou e ${this.declara() ? 'declara' : 'não declara'} no prazo`,
  );
}

/* ---------- PCA x LDA: em que direção projetar ---------- */
const PONTOS = (() => {
  const r = sorteador(21);
  return [0, 1].flatMap((c) =>
    Array.from({ length: 22 }, () => {
      const x = (r() - 0.5) * 220;
      return { c, x, y: (c ? 30 : -30) + (r() - 0.5) * 34 };
    }),
  );
})();

function medir(graus: number) {
  const a = (graus * Math.PI) / 180;
  const v = PONTOS.map((p) => p.x * Math.cos(a) + p.y * Math.sin(a));
  const media = (l: number[]) => l.reduce((s, x) => s + x, 0) / l.length;
  const vari = (l: number[]) => {
    const m = media(l);
    return media(l.map((x) => (x - m) ** 2));
  };
  const a0 = v.filter((_, i) => PONTOS[i].c === 0);
  const a1 = v.filter((_, i) => PONTOS[i].c === 1);
  return { v, variancia: vari(v), separa: (media(a0) - media(a1)) ** 2 / (vari(a0) + vari(a1)) };
}
const GRAUS = Array.from({ length: 180 }, (_, i) => i);
const PCA = GRAUS.reduce((m, g) => (medir(g).variancia > medir(m).variancia ? g : m), 0);
const LDA = GRAUS.reduce((m, g) => (medir(g).separa > medir(m).separa ? g : m), 0);

@Component({
  selector: 'lab-pcalda',
  template: `
    <label class="faixa">Gire o eixo <output>{{ angulo() }}°</output>
      <input type="range" min="0" max="179" [value]="angulo()" (input)="angulo.set(+$any($event.target).value)" />
    </label>
    <div class="controles">
      <button [attr.aria-pressed]="angulo() === pca" (click)="angulo.set(pca)">Onde o PCA vai</button>
      <button [attr.aria-pressed]="angulo() === lda" (click)="angulo.set(lda)">Onde o LDA vai</button>
    </div>
    <div class="palco">
      <svg viewBox="-140 -100 280 248" role="img" aria-label="Pontos de duas classes e o eixo de projeção" style="max-width:460px;margin:0 auto">
        <line [attr.x1]="-eixo().x" [attr.y1]="-eixo().y" [attr.x2]="eixo().x" [attr.y2]="eixo().y" stroke="var(--tinta)" stroke-width="1.5" />
        @for (p of pontos; track $index) {
          <circle [attr.cx]="p.x" [attr.cy]="p.y" r="3.5" [attr.fill]="p.c ? 'var(--g1)' : 'var(--g5)'" />
        }
        <text x="-136" y="112" font-size="11" fill="var(--suave)">A sombra no eixo (1 dimensão):</text>
        <line x1="-135" x2="135" y1="132" y2="132" stroke="var(--linha)" stroke-width="2" />
        @for (p of pontos; track $index; let i = $index) {
          <rect [attr.x]="medida().v[i] - 1.5" [attr.y]="p.c ? 133 : 118" width="3" height="13" [attr.fill]="p.c ? 'var(--g1)' : 'var(--g5)'" />
        }
      </svg>
    </div>
    <div class="placar">
      <div><small>Variação mantida (o que o PCA quer)</small><div class="numero">{{ mantida() }}</div><div class="barra"><i [style.width]="mantida()"></i></div></div>
      <div><small>Separação das classes (o que o LDA quer)</small><div class="numero">{{ separacao() }}</div><div class="barra"><i [style.width]="separacao()"></i></div></div>
    </div>
    <div class="msg" role="status"><p>{{ fala() }}</p></div>
  `,
})
export class LabPcaLda {
  readonly pontos = PONTOS;
  readonly pca = PCA;
  readonly lda = LDA;
  readonly angulo = signal(PCA);
  readonly medida = computed(() => medir(this.angulo()));
  readonly eixo = computed(() => {
    const a = (this.angulo() * Math.PI) / 180;
    const t = Math.min(132 / Math.abs(Math.cos(a) || 1e-6), 92 / Math.abs(Math.sin(a) || 1e-6));
    return { x: t * Math.cos(a), y: t * Math.sin(a) };
  });
  readonly mantida = computed(() => pct(this.medida().variancia / medir(PCA).variancia));
  readonly separacao = computed(() => pct(this.medida().separa / medir(LDA).separa));
  readonly fala = computed(() => {
    const longe = (g: number) => Math.min(Math.abs(this.angulo() - g), 180 - Math.abs(this.angulo() - g));
    if (longe(PCA) < 8) return 'PCA: maior espalhamento, sem olhar a cor. Na sombra, azul e laranja ficam misturados.';
    if (longe(LDA) < 8) return 'LDA: usa as cores (rótulos). Perde espalhamento, mas as duas classes se separam.';
    return `Separação atual: ${num(this.medida().separa, 1)}. Gire e tente desmisturar as cores da sombra.`;
  });
}
