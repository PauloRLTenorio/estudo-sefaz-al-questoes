import { Component, computed, signal } from '@angular/core';

/* ===== CROSS JOIN ===== */
@Component({
  selector: 'lab-crossjoin',
  template: `
    <div class="controles">
      <label class="faixa">Linhas em A <output>{{ a() }}</output>
        <input type="range" min="0" max="6" [value]="a()" (input)="a.set(+$any($event.target).value)" /></label>
      <label class="faixa">Linhas em B <output>{{ b() }}</output>
        <input type="range" min="0" max="10" [value]="b()" (input)="b.set(+$any($event.target).value)" /></label>
    </div>
    <div class="linha">
      <button class="p" [attr.aria-pressed]="!virgula()" (click)="virgula.set(false)">CROSS JOIN</button>
      <button class="p" [attr.aria-pressed]="virgula()" (click)="virgula.set(true)">com vírgula</button>
    </div>
    <p><code>SELECT A.nome, B.item FROM {{ virgula() ? 'A, B' : 'A CROSS JOIN B' }}</code></p>
    <div class="palco">
      @for (i of la(); track i) {
        <div class="fila"><b>a{{ i }}</b>@for (j of lb(); track j) { <span>a{{ i }}·b{{ j }}</span> }</div>
      }
      @if (!total()) { <p class="centro suave">Nenhuma linha: se uma das tabelas está vazia, o produto é zero.</p> }
    </div>
    <p class="centro" role="status"><span class="numero">{{ a() }} × {{ b() }} = {{ total() }}</span><br /><span class="mini suave">linhas no resultado</span></p>
  `,
  styles: `
    .fila { display: flex; flex-wrap: wrap; gap: 4px; align-items: center; padding: 4px 0; }
    .fila b { width: 26px; }
    .fila span { font: 0.72rem ui-monospace, Menlo, monospace; border: 1px solid var(--linha); background: var(--sup); border-radius: 6px; padding: 2px 5px; }
  `,
})
export class LabCrossJoin {
  readonly a = signal(5);
  readonly b = signal(10);
  readonly virgula = signal(false);
  readonly total = computed(() => this.a() * this.b());
  readonly la = computed(() => Array.from({ length: this.b() ? this.a() : 0 }, (_, i) => i + 1));
  readonly lb = computed(() => Array.from({ length: this.b() }, (_, i) => i + 1));
}

/* ===== CHECK e NULL ===== */
interface Tentativa {
  idade: string;
  resultado: 'TRUE' | 'FALSE' | 'DESCONHECIDO';
  entrou: boolean;
  motivo: string;
}

@Component({
  selector: 'lab-check',
  template: `
    <p><code>idade INTEGER {{ obrigatoria() ? 'NOT NULL ' : '' }}CHECK (idade >= 18)</code></p>
    <div class="linha">
      <button class="p" [attr.aria-pressed]="obrigatoria()" (click)="trocar()">{{ obrigatoria() ? '✓ com NOT NULL' : 'Adicionar NOT NULL' }}</button>
    </div>
    <div class="controles">
      <button (click)="inserir(19)">Inserir 19</button>
      <button (click)="inserir(17)">Inserir 17</button>
      <button (click)="inserir(null)">Inserir NULL</button>
    </div>
    @if (ultima(); as u) {
      <div class="msg entra" [class.ok]="u.entrou" [class.ruim]="!u.entrou" role="status">
        <p><strong>{{ u.entrou ? 'Gravou.' : 'Rejeitou.' }}</strong> {{ u.idade }} >= 18 → <b>{{ u.resultado }}</b>. {{ u.motivo }}</p>
      </div>
    }
    <table>
      <tr><th>idade gravada</th></tr>
      @for (l of gravadas(); track $index) { <tr class="novo"><td>{{ l }}</td></tr> } @empty { <tr><td class="suave">tabela vazia</td></tr> }
    </table>
  `,
})
export class LabCheck {
  readonly obrigatoria = signal(false);
  readonly ultima = signal<Tentativa | null>(null);
  readonly gravadas = signal<string[]>([]);

  trocar() {
    this.obrigatoria.update((v) => !v);
    this.gravadas.set([]);
    this.ultima.set(null);
  }
  inserir(n: number | null) {
    const idade = n === null ? 'NULL' : String(n);
    const resultado = n === null ? 'DESCONHECIDO' : n >= 18 ? 'TRUE' : 'FALSE';
    const barradoPorNulo = n === null && this.obrigatoria();
    const entrou = !barradoPorNulo && resultado !== 'FALSE';
    const motivo = barradoPorNulo
      ? 'Quem barrou foi o NOT NULL, não o CHECK.'
      : resultado === 'DESCONHECIDO'
        ? 'O CHECK só rejeita FALSE; desconhecido passa.'
        : resultado === 'TRUE'
          ? 'A condição foi atendida.'
          : 'A condição deu falso.';
    this.ultima.set({ idade, resultado, entrou, motivo });
    if (entrou) this.gravadas.update((g) => [...g, idade].slice(-5));
  }
}

/* ===== Arquitetura medalhão ===== */
const CAMADAS = [
  {
    nome: 'Landing', icone: '📥', texto: 'Chega como veio, copiado e colado. Nada foi mudado (etapa opcional).',
    cab: ['arquivo'], linhas: [['notas_marco.csv'], ['notas_marco_reenvio.csv']],
  },
  {
    nome: 'Bronze', icone: '🥉', texto: 'Mesmo conteúdo bruto, agora em Parquet, colunar e comprimido. Erros continuam lá.',
    cab: ['nota', 'cnpj', 'valor', 'data'],
    linhas: [['101', '11.111', '1.200,00', '05/03'], ['101', '11.111', '1.200,00', '05/03'], ['102', ' 22222 ', 'R$ 800', '2026-3-9'], ['103', '11.111', '', '12/03']],
  },
  {
    nome: 'Prata', icone: '🥈', texto: 'Tratado: repetida removida, formatos padronizados e o valor ausente marcado.',
    cab: ['nota', 'cnpj', 'valor', 'data'],
    linhas: [['101', '11.111', '1200.00', '05/03'], ['102', '22.222', '800.00', '09/03'], ['103', '11.111', 'NULL', '12/03']],
  },
  {
    nome: 'Ouro', icone: '🥇', texto: 'Organizado para o negócio: o que a fiscalização quer ver.',
    cab: ['contribuinte', 'notas', 'total de março', 'pendências'],
    linhas: [['11.111', '2', '1200.00', '1 sem valor'], ['22.222', '1', '800.00', '—']],
  },
];

@Component({
  selector: 'lab-medalhao',
  template: `
    <div class="linha">
      @for (c of camadas; track c.nome; let i = $index) {
        <button class="p" [attr.aria-pressed]="i === pos()" (click)="pos.set(i)">{{ c.icone }} {{ c.nome }}</button>
      }
    </div>
    @for (c of [camadas[pos()]]; track c.nome) {
      <div class="msg entra" role="status"><p>{{ c.texto }}</p></div>
      <div class="rola entra">
        <table>
          <tr>@for (h of c.cab; track h) { <th>{{ h }}</th> }</tr>
          @for (l of c.linhas; track $index) { <tr>@for (v of l; track $index) { <td>{{ v || '(vazio)' }}</td> }</tr> }
        </table>
      </div>
    }
    <div class="linha fim"><button class="prim" (click)="pos.set((pos() + 1) % 4)">{{ pos() === 3 ? '↺ Do começo' : 'Próxima camada →' }}</button></div>
  `,
})
export class LabMedalhao {
  readonly camadas = CAMADAS;
  readonly pos = signal(0);
}

/* ===== Encadeamento de prompts ===== */
const ETAPAS = [
  { p: 'Resuma a regra do benefício fiscal.', ok: 'A regra concede redução de 20% a quem cumpre as condições.', ruim: 'A regra concede ISENÇÃO TOTAL a qualquer empresa.' },
  { p: 'Com base no resumo, liste quem tem direito.', ok: 'Têm direito as empresas que cumprem as condições.', ruim: 'Todas as empresas têm direito.' },
  { p: 'Com base na lista, redija a notificação.', ok: 'Notificação: comprove o cumprimento das condições para a redução.', ruim: 'Notificação: sua empresa está isenta, nada a recolher.' },
];

@Component({
  selector: 'lab-chaining',
  template: `
    <div class="linha">
      <button class="p" [attr.aria-pressed]="alucinar()" (click)="mudar(!alucinar(), conferir())">💥 Alucinar na etapa 1</button>
      <button class="p" [attr.aria-pressed]="conferir()" (click)="mudar(alucinar(), !conferir())">🔎 Conferir cada etapa</button>
    </div>
    @for (e of vistas(); track $index; let i = $index) {
      <div class="palco etapa entra" [class.erro]="errada(i)">
        <p class="mini suave">Prompt {{ i + 1 }}: {{ e.p }}</p>
        <p>{{ errada(i) ? '⚠ ' + e.ruim : e.ok }}</p>
        @if (conferir() && alucinar() && i === 0) { <p class="mini">🔎 Conferido na fonte: havia erro, corrigido antes de seguir.</p> }
      </div>
    }
    <div class="linha fim">
      <button class="prim" (click)="n.set(n() >= 3 ? 0 : n() + 1)">{{ n() >= 3 ? '↺ Recomeçar' : 'Rodar etapa ' + (n() + 1) }}</button>
    </div>
    @if (n() === 3) {
      <div class="msg entra" [class.ok]="!errada(2)" [class.ruim]="errada(2)" role="status">
        <p>{{ errada(2) ? 'O erro da etapa 1 desceu até o fim. Encadear não garante verdade.' : alucinar() ? 'A conferência entre etapas segurou o erro. Quem garantiu foi a checagem, não o encadeamento.' : 'Desta vez saiu certo, mas nada no encadeamento garante isso.' }}</p>
      </div>
    }
  `,
  styles: `
    .etapa { margin-top: 10px; }
    .etapa p { margin: 0 0 4px; }
    .etapa.erro { background: var(--ruim-bg); border-color: var(--ruim-linha); }
    .fim { margin-top: 10px; }
  `,
})
export class LabChaining {
  readonly alucinar = signal(true);
  readonly conferir = signal(false);
  readonly n = signal(0);
  readonly vistas = computed(() => ETAPAS.slice(0, this.n()));

  errada(_i: number) {
    return this.alucinar() && !this.conferir();
  }
  mudar(a: boolean, c: boolean) {
    this.alucinar.set(a);
    this.conferir.set(c);
    this.n.set(0);
  }
}

/* ===== Regressão x sazonalidade ===== */
const MESES = 36;
const CONSUMO = Array.from({ length: MESES }, (_, i) => 100 + i * 0.9 + 28 * Math.sin((2 * Math.PI * i) / 12) + [3, -4, 2, -2, 4, -3][i % 6]);

@Component({
  selector: 'lab-sazonal',
  template: `
    <div class="linha">
      <button class="p" [attr.aria-pressed]="!ciclo()" (click)="ciclo.set(false)">Só uma reta</button>
      <button class="p" [attr.aria-pressed]="ciclo()" (click)="ciclo.set(true)">Reta + ciclo anual</button>
    </div>
    <svg viewBox="0 0 360 200" role="img" aria-label="Consumo de energia em 36 meses e a previsão do modelo">
      @for (p of pontos; track p.i) {
        <line [attr.x1]="p.x" [attr.y1]="p.y" [attr.x2]="p.x" [attr.y2]="y(previsto()[p.i])" stroke="var(--ruim)" stroke-width="1.5" opacity="0.55" />
      }
      <polyline [attr.points]="linha()" fill="none" stroke="var(--acc)" stroke-width="3" stroke-linejoin="round" />
      @for (p of pontos; track p.i) { <circle [attr.cx]="p.x" [attr.cy]="p.y" r="3.2" fill="var(--tinta)" /> }
      <text x="6" y="196" font-size="11" fill="var(--suave)">mês 1</text>
      <text x="354" y="196" font-size="11" fill="var(--suave)" text-anchor="end">mês 36</text>
    </svg>
    <div class="msg" [class.ok]="ciclo()" [class.ruim]="!ciclo()" role="status">
      <p><strong>Erro médio: {{ erro() }}</strong> {{ ciclo() ? 'Modelando o ciclo, a previsão acompanha os picos e vales.' : 'A reta pega a tendência, mas erra muito em todo verão e inverno.' }}</p>
    </div>
  `,
})
export class LabSazonal {
  readonly ciclo = signal(false);
  readonly pontos = CONSUMO.map((v, i) => ({ i, x: 10 + (i * 340) / (MESES - 1), y: this.y(v) }));
  private readonly reta = (() => {
    const mx = (MESES - 1) / 2;
    const my = CONSUMO.reduce((s, v) => s + v, 0) / MESES;
    const a = CONSUMO.reduce((s, v, i) => s + (i - mx) * (v - my), 0) / CONSUMO.reduce((s, _v, i) => s + (i - mx) ** 2, 0);
    return { a, b: my - a * mx };
  })();
  readonly previsto = computed(() =>
    CONSUMO.map((_v, i) => (this.ciclo() ? 100 + i * 0.9 + 28 * Math.sin((2 * Math.PI * i) / 12) : this.reta.a * i + this.reta.b)),
  );
  readonly linha = computed(() => this.previsto().map((v, i) => `${this.pontos[i].x},${this.y(v)}`).join(' '));
  readonly erro = computed(() => (this.previsto().reduce((s, v, i) => s + Math.abs(v - CONSUMO[i]), 0) / MESES).toFixed(1).replace('.', ','));

  y(v: number) {
    return 180 - ((v - 70) / 100) * 170;
  }
}

/* ===== Convolução e pooling ===== */
const IMAGEM = [
  [1, 2, 4, 6, 2, 1],
  [0, 3, 6, 4, 2, 1],
  [1, 0, 7, 8, 2, 1],
  [2, 1, 3, 5, 0, 1],
  [0, 2, 6, 7, 1, 2],
  [1, 0, 8, 9, 2, 1],
];
const KERNEL = [
  [-1, 0, 1],
  [-1, 0, 1],
  [-1, 0, 1],
];
const conv = (l: number, c: number) => KERNEL.reduce((s, linha, i) => s + linha.reduce((t, k, j) => t + k * IMAGEM[l + i][c + j], 0), 0);
const SAIDA = Array.from({ length: 4 }, (_, l) => Array.from({ length: 4 }, (_x, c) => conv(l, c)));

@Component({
  selector: 'lab-convolucao',
  template: `
    <div class="linha">
      <button class="p" [attr.aria-pressed]="modo() === 'conv'" (click)="trocar('conv')">1. Convolução</button>
      <button class="p" [attr.aria-pressed]="modo() === 'pool'" (click)="trocar('pool')">2. Max pooling</button>
    </div>
    <div class="quadros">
      <div>
        <p class="mini suave">{{ modo() === 'conv' ? 'Imagem (6×6)' : 'Mapa da convolução (4×4)' }}</p>
        <div class="matriz" [style.--n]="entrada().length">
          @for (l of entrada(); track $index; let i = $index) {
            @for (v of l; track $index; let j = $index) { <span [class.on]="naJanela(i, j)">{{ v }}</span> }
          }
        </div>
      </div>
      @if (modo() === 'conv') {
        <div>
          <p class="mini suave">Kernel 3×3</p>
          <div class="matriz kernel" style="--n: 3">
            @for (l of kernel; track $index) { @for (v of l; track $index) { <span>{{ v }}</span> } }
          </div>
        </div>
      }
      <div>
        <p class="mini suave">Saída ({{ lado() }}×{{ lado() }})</p>
        <div class="matriz saida" [style.--n]="lado()">
          @for (v of saida(); track $index; let i = $index) {
            <button [class.on]="i === pos()" (click)="pos.set(i)" [attr.aria-label]="'Posição ' + (i + 1)">{{ i <= visto() ? v : '·' }}</button>
          }
        </div>
      </div>
    </div>
    <div class="msg" role="status"><p>{{ conta() }}</p></div>
    <div class="linha fim"><button class="prim" (click)="avancar()">{{ pos() === saida().length - 1 ? '↺ Do começo' : 'Próxima janela →' }}</button></div>
  `,
  styles: `
    .quadros { display: flex; flex-wrap: wrap; gap: 14px; align-items: flex-start; margin: 10px 0; }
    .quadros p { margin-bottom: 4px; }
    .matriz { display: grid; grid-template-columns: repeat(var(--n), 34px); gap: 3px; }
    .matriz span, .matriz button { width: 34px; height: 34px; min-height: 0; padding: 0; display: grid; place-items: center; border: 1px solid var(--linha); background: var(--sup); border-radius: 7px; font-size: 0.85rem; font-variant-numeric: tabular-nums; }
    .matriz .on { background: var(--acc); border-color: var(--acc); color: var(--prim-ink); }
    .kernel span { background: var(--aviso-bg); border-color: var(--aviso-linha); }
  `,
})
export class LabConvolucao {
  readonly kernel = KERNEL;
  readonly modo = signal<'conv' | 'pool'>('conv');
  readonly pos = signal(0);
  readonly visto = signal(0);
  readonly entrada = computed(() => (this.modo() === 'conv' ? IMAGEM : SAIDA));
  readonly lado = computed(() => (this.modo() === 'conv' ? 4 : 2));
  private readonly tamanho = computed(() => (this.modo() === 'conv' ? 3 : 2));
  private readonly passo = computed(() => (this.modo() === 'conv' ? 1 : 2));
  private readonly canto = computed(() => [Math.floor(this.pos() / this.lado()) * this.passo(), (this.pos() % this.lado()) * this.passo()]);
  readonly saida = computed(() => {
    if (this.modo() === 'conv') return SAIDA.flat();
    return [0, 2].flatMap((l) => [0, 2].map((c) => Math.max(SAIDA[l][c], SAIDA[l][c + 1], SAIDA[l + 1][c], SAIDA[l + 1][c + 1])));
  });
  readonly conta = computed(() => {
    const [l, c] = this.canto();
    if (this.modo() === 'pool') {
      const j = [SAIDA[l][c], SAIDA[l][c + 1], SAIDA[l + 1][c], SAIDA[l + 1][c + 1]];
      return `Maior de ${j.join(', ')} = ${Math.max(...j)}. A janela 2×2 anda de 2 em 2 (stride 2).`;
    }
    const linhas = KERNEL.map((k, i) => k.reduce((s, v, j) => s + v * IMAGEM[l + i][c + j], 0));
    return `Cada número da janela × o do kernel, e soma tudo. Por linha: ${linhas.map((x) => (x < 0 ? `(${x})` : x)).join(' + ')} = ${conv(l, c)}.`;
  });

  naJanela(i: number, j: number) {
    const [l, c] = this.canto();
    return i >= l && i < l + this.tamanho() && j >= c && j < c + this.tamanho();
  }
  trocar(m: 'conv' | 'pool') {
    this.modo.set(m);
    this.pos.set(0);
    this.visto.set(0);
  }
  avancar() {
    const n = (this.pos() + 1) % this.saida().length;
    this.pos.set(n);
    this.visto.set(n === 0 ? 0 : Math.max(this.visto(), n));
  }
}
