import { Component, computed, signal } from '@angular/core';
import { num } from '../core/util';

/* ---------- três níveis de modelagem ---------- */
@Component({
  selector: 'lab-niveis',
  template: `
    <div class="controles">
      @for (n of nomes; track n) {
        <button [attr.aria-pressed]="nivel() === $index" (click)="nivel.set($index)">{{ $index + 1 }}. {{ n }}</button>
      }
    </div>
    <div class="palco entra">
      @switch (nivel()) {
        @case (0) {
          <svg viewBox="0 0 360 150" role="img" aria-label="Contribuinte emite nota fiscal">
            <path d="M70 75H290" stroke="var(--suave)" stroke-width="2" />
            <path d="M55 55L40 24M75 55L100 24M285 55L262 24M305 55L322 24" stroke="var(--linha)" stroke-width="2" />
            <rect x="12" y="55" width="116" height="42" rx="6" fill="var(--sup)" stroke="var(--acc)" stroke-width="2.5" />
            <rect x="232" y="55" width="116" height="42" rx="6" fill="var(--sup)" stroke="var(--acc)" stroke-width="2.5" />
            <polygon points="180,48 220,75 180,102 140,75" fill="var(--prim-fraco)" stroke="var(--acc)" stroke-width="2" />
            <text x="70" y="81" text-anchor="middle" font-size="13" font-weight="800" fill="var(--tinta)">Contribuinte</text>
            <text x="290" y="81" text-anchor="middle" font-size="13" font-weight="800" fill="var(--tinta)">Nota fiscal</text>
            <text x="180" y="80" text-anchor="middle" font-size="13" fill="var(--tinta)">emite</text>
            @for (a of atributos; track a.t) {
              <ellipse [attr.cx]="a.x" cy="18" rx="30" ry="14" fill="var(--sup)" stroke="var(--suave)" />
              <text [attr.x]="a.x" y="22" text-anchor="middle" font-size="11" fill="var(--tinta)">{{ a.t }}</text>
            }
            <text x="180" y="135" text-anchor="middle" font-size="12" fill="var(--suave)">só o mundo real: entidades, atributos, relações</text>
          </svg>
        }
        @case (1) {
          <div class="duas">
            <table><tr><th colspan="2">contribuinte</th></tr><tr><td>cnpj</td><td><b>PK</b></td></tr><tr><td>nome</td><td></td></tr></table>
            <table><tr><th colspan="2">nota_fiscal</th></tr><tr><td>numero</td><td><b>PK</b></td></tr><tr><td>valor</td><td></td></tr><tr><td>cnpj</td><td><b>FK →</b> contribuinte</td></tr></table>
          </div>
        }
        @default {
          <pre>CREATE TABLE contribuinte (
  cnpj  CHAR(14) PRIMARY KEY,
  nome  VARCHAR(120) NOT NULL
);
CREATE TABLE nota_fiscal (
  numero BIGINT PRIMARY KEY,
  valor  NUMERIC(12,2),
  cnpj   CHAR(14) REFERENCES contribuinte
);
CREATE INDEX idx_nota_cnpj ON nota_fiscal (cnpj);</pre>
        }
      }
    </div>
    <div class="placar">
      <div><small>Já escolheu o paradigma?</small><div class="numero">{{ nivel() > 0 ? 'Sim' : 'Não' }}</div></div>
      <div><small>Já escolheu o SGBD?</small><div class="numero">{{ nivel() > 1 ? 'Sim' : 'Não' }}</div></div>
    </div>
    <div class="msg" role="status"><p>{{ falas[nivel()] }}</p></div>
  `,
  styles: `
    pre { margin: 0; font: 0.8rem/1.5 ui-monospace, Menlo, monospace; overflow-x: auto; }
    table { background: var(--sup); align-self: start; }
  `,
})
export class LabNiveis {
  readonly nomes = ['Conceitual', 'Lógico', 'Físico'];
  readonly atributos = [{ t: 'CNPJ', x: 40 }, { t: 'nome', x: 105 }, { t: 'número', x: 258 }, { t: 'valor', x: 326 }];
  readonly falas = [
    'Conceitual: conversa com o usuário. O desenho (DER) serviria para qualquer banco.',
    'Lógico: agora é relacional. Entidades viram tabelas, a relação vira chave estrangeira. Ainda não importa o produto.',
    'Físico: comandos de um SGBD específico, com tipos de dado e índices.',
  ];
  readonly nivel = signal(0);
}

/* ---------- composto x multivalorado ---------- */
@Component({
  selector: 'lab-atributos',
  template: `
    <div class="controles">
      <button [attr.aria-pressed]="composto()" (click)="composto.set(!composto())">✂️ Quebrar o composto</button>
      <button [attr.aria-pressed]="multi()" (click)="multi.set(!multi())">📤 Separar o multivalorado</button>
    </div>
    <div class="rola">
      <table>
        <tr>
          <th>id</th><th>nome</th>
          @if (composto()) { <th>rua</th><th>número</th><th>bairro</th><th>cidade</th> } @else { <th class="c">endereço</th> }
          @if (!multi()) { <th class="m">telefones</th> }
        </tr>
        <tr class="entra">
          <td>1</td><td>Ana</td>
          @if (composto()) { <td>Rua do Sol</td><td>10</td><td>Centro</td><td>Maceió</td> } @else { <td class="c">Rua do Sol, 10, Centro, Maceió</td> }
          @if (!multi()) { <td class="m">9111-0000, 9222-0000, 9333-0000</td> }
        </tr>
      </table>
    </div>
    @if (multi()) {
      <div class="rola entra">
        <table class="tel">
          <tr><th>id_pessoa (FK)</th><th>telefone</th></tr>
          <tr><td>1</td><td>9111-0000</td></tr><tr><td>1</td><td>9222-0000</td></tr><tr><td>1</td><td>9333-0000</td></tr>
        </table>
      </div>
    }
    <div class="msg" [class.ok]="composto() && multi()" role="status"><p>{{ fala() }}</p></div>
  `,
  styles: `
    .c { background: color-mix(in srgb, var(--g1) 16%, transparent); }
    .m { background: color-mix(in srgb, var(--g3) 16%, transparent); }
    .tel { width: auto; }
  `,
})
export class LabAtributos {
  readonly composto = signal(false);
  readonly multi = signal(false);
  readonly fala = computed(() => {
    if (this.composto() && this.multi()) return '1FN atendida: uma informação por célula. Composto virou colunas; multivalorado virou linhas em outra tabela.';
    if (this.composto()) return 'Endereço é COMPOSTO: partes de níveis diferentes. Cada parte ganha a sua coluna.';
    if (this.multi()) return 'Telefones é MULTIVALORADO: vários valores do mesmo tipo. Cada um vira uma linha, ligada por chave estrangeira.';
    return 'Duas células não são atômicas. Toque nos botões e veja que o remédio de cada uma é diferente.';
  });
}

/* ---------- integridade referencial: o que acontece ao apagar ---------- */
type Regra = 'bloquear' | 'cascata' | 'anular';

@Component({
  selector: 'lab-exclusao',
  template: `
    <div class="controles">
      <span class="mini"><b>Regra da chave estrangeira:</b></span>
      @for (r of regras; track r.id) {
        <button class="p" [attr.aria-pressed]="regra() === r.id" (click)="mudar(r.id)">{{ r.nome }}</button>
      }
    </div>
    <div class="duas">
      <table>
        <tr><th colspan="2">CLIENTE</th></tr>
        <tr [class.fora]="apagado()"><td>17</td><td>Ana</td></tr>
        <tr><td>24</td><td>Rui</td></tr>
      </table>
      <table>
        <tr><th>PEDIDO</th><th>cliente</th></tr>
        @for (p of pedidos(); track p.id) {
          <tr [class.fora]="p.fora"><td>{{ p.id }}</td><td [class.nulo]="p.cliente === null">{{ p.cliente ?? 'NULL' }}</td></tr>
        }
      </table>
    </div>
    <div class="controles">
      <button class="prim" (click)="apagar()">🗑️ Apagar o cliente 17</button>
      <button (click)="orfao()">➕ Pedido para o cliente 29</button>
      <button class="liso" (click)="mudar(regra())">↺</button>
    </div>
    <div class="msg" [class.ok]="tom() === 'ok'" [class.ruim]="tom() === 'ruim'" role="status"><p>{{ fala() }}</p></div>
  `,
  styles: `
    table { align-self: start; }
    .fora td { text-decoration: line-through; opacity: 0.4; }
    .nulo { color: var(--aviso); font-weight: 800; background: var(--aviso-bg); }
  `,
})
export class LabExclusao {
  readonly regras: { id: Regra; nome: string }[] = [
    { id: 'bloquear', nome: 'Bloquear' },
    { id: 'cascata', nome: 'Cascata' },
    { id: 'anular', nome: 'Anular' },
  ];
  readonly regra = signal<Regra>('bloquear');
  readonly apagado = signal(false);
  readonly fala = signal('Escolha a regra e tente apagar a Ana, que tem dois pedidos.');
  readonly tom = signal<'' | 'ok' | 'ruim'>('');
  readonly pedidos = computed(() =>
    [{ id: 501, cliente: 17 }, { id: 502, cliente: 17 }, { id: 503, cliente: 24 }].map((p) => {
      const atingido = this.apagado() && p.cliente === 17;
      return { id: p.id, fora: atingido && this.regra() === 'cascata', cliente: atingido && this.regra() === 'anular' ? null : (p.cliente as number | null) };
    }),
  );

  mudar(r: Regra) {
    this.regra.set(r);
    this.apagado.set(false);
    this.tom.set('');
    this.fala.set('Escolha a regra e tente apagar a Ana, que tem dois pedidos.');
  }
  apagar() {
    if (this.regra() === 'bloquear') {
      this.tom.set('ruim');
      this.fala.set('Recusado: existem pedidos apontando para o 17. O banco não deixa órfãos.');
      return;
    }
    this.apagado.set(true);
    this.tom.set('ok');
    this.fala.set(this.regra() === 'cascata' ? 'Cascata: a Ana saiu e levou junto os pedidos 501 e 502.' : 'Anular: a Ana saiu; os pedidos ficaram, sem cliente (NULL). Só funciona se a coluna aceitar nulo.');
  }
  orfao() {
    this.tom.set('ruim');
    this.fala.set('Recusado: não existe cliente 29. Isso vale em qualquer uma das três regras.');
  }
}

/* ---------- escalar para cima x para o lado ---------- */
@Component({
  selector: 'lab-escalar',
  template: `
    <div class="controles">
      <button [attr.aria-pressed]="!lado()" (click)="lado.set(false); queda.set(false)">⬆️ Vertical</button>
      <button [attr.aria-pressed]="lado()" (click)="lado.set(true); queda.set(false)">➡️ Horizontal</button>
    </div>
    <label class="faixa">Volume de dados <output>{{ volume() }} TB</output>
      <input type="range" min="1" max="12" [value]="volume()" (input)="volume.set(+$any($event.target).value)" />
    </label>
    <div class="palco">
      <svg viewBox="0 0 360 170" role="img" aria-label="Servidores">
        @if (lado()) {
          @for (m of maquinas(); track $index) {
            <rect [attr.x]="8 + $index * 58" y="70" width="50" height="80" rx="7" [attr.fill]="queda() && $index === 0 ? 'var(--ruim-bg)' : 'var(--prim-fraco)'" stroke="var(--acc)" stroke-width="2" />
            <text [attr.x]="33 + $index * 58" y="115" text-anchor="middle" font-size="22">{{ queda() && $index === 0 ? '💥' : '🖥️' }}</text>
            <text [attr.x]="33 + $index * 58" y="141" text-anchor="middle" font-size="11" fill="var(--tinta)">{{ parte() }} TB</text>
          }
        } @else {
          <rect x="140" [attr.y]="150 - altura()" width="80" [attr.height]="altura()" rx="8" [attr.fill]="estourou() || queda() ? 'var(--ruim-bg)' : 'var(--prim-fraco)'" stroke="var(--acc)" stroke-width="2.5" />
          <text x="180" [attr.y]="150 - altura() / 2 + 9" text-anchor="middle" font-size="28">{{ queda() ? '💥' : estourou() ? '🥵' : '🖥️' }}</text>
          <line x1="110" x2="250" y1="20" y2="20" stroke="var(--ruim)" stroke-width="2" stroke-dasharray="6 5" />
          <text x="255" y="24" font-size="11" fill="var(--suave)">limite</text>
        }
        <line x1="4" x2="356" y1="151" y2="151" stroke="var(--linha)" stroke-width="3" />
      </svg>
    </div>
    <div class="controles">
      <button (click)="queda.set(!queda())">{{ queda() ? '🔧 Consertar' : '💥 Derrubar uma máquina' }}</button>
    </div>
    <div class="msg" [class.ruim]="!lado() && (estourou() || queda())" [class.ok]="lado() && queda()" role="status"><p>{{ fala() }}</p></div>
  `,
})
export class LabEscalar {
  readonly lado = signal(false);
  readonly volume = signal(3);
  readonly queda = signal(false);
  readonly maquinas = computed(() => Array.from({ length: Math.ceil(this.volume() / 2) }));
  readonly parte = computed(() => num(this.volume() / this.maquinas().length, 1));
  readonly estourou = computed(() => this.volume() > 8);
  readonly altura = computed(() => 30 + Math.min(this.volume(), 8) * 12.5);
  readonly fala = computed(() => {
    if (this.lado()) return this.queda() ? 'Uma caiu e as outras continuam (há cópias dos dados nos outros nós).' : `${this.maquinas().length} máquina(s) dividem o trabalho e processam em paralelo. Precisa de mais? Some outra.`;
    if (this.queda()) return 'Era uma máquina só: parou tudo.';
    return this.estourou() ? 'Bateu no teto: não há disco nem memória maior para pôr.' : 'A mesma máquina fica maior: mais disco, mais memória.';
  });
}

/* ---------- anomalia: fora do normal de quê? ---------- */
const MESES = ['J', 'F', 'M', 'A', 'M', 'J', 'J', 'A', 'S', 'O', 'N', 'D'];
const ESPERADO = [70, 45, 30, 25, 22, 24, 28, 26, 30, 40, 55, 90];

@Component({
  selector: 'lab-anomalia',
  template: `
    <p class="mini suave">Faturamento (R$ mil) de uma sorveteria. Toque num mês e mude o valor.</p>
    <div class="palco">
      <svg viewBox="0 0 360 200" role="group" aria-label="Faturamento por mês">
        @for (v of valores(); track $index; let i = $index) {
          <g class="mes" (click)="sel.set(i)">
            <rect [attr.x]="6 + i * 29.3" y="0" width="28" height="190" fill="transparent" />
            <rect [attr.x]="9 + i * 29.3" [attr.y]="178 - v * 0.7" width="22" [attr.height]="v * 0.7" rx="3" [attr.fill]="cor(i)" [attr.stroke]="sel() === i ? 'var(--tinta)' : 'none'" stroke-width="2" />
            <line [attr.x1]="6 + i * 29.3" [attr.x2]="34 + i * 29.3" [attr.y1]="178 - esperado[i] * 0.7" [attr.y2]="178 - esperado[i] * 0.7" stroke="var(--suave)" stroke-width="2" stroke-dasharray="4 3" />
            <text [attr.x]="20 + i * 29.3" y="194" text-anchor="middle" font-size="11" fill="var(--suave)">{{ meses[i] }}</text>
          </g>
        }
      </svg>
    </div>
    <label class="faixa">Mês {{ sel() + 1 }} <output>{{ valores()[sel()] }} mil</output>
      <input type="range" min="5" max="250" step="5" [value]="valores()[sel()]" (input)="mudar(+$any($event.target).value)" />
    </label>
    <div class="controles">
      <button class="p" (click)="exemplo(2, 90)">Março igual a dezembro</button>
      <button class="p" (click)="exemplo(6, 240)">Julho gigante</button>
      <button class="p liso" (click)="exemplo(-1, 0)">↺</button>
    </div>
    <div class="msg" [class.aviso]="tipo(sel()) === 'contexto'" [class.ruim]="tipo(sel()) === 'global'" role="status"><p>{{ fala() }}</p></div>
  `,
  styles: `.mes { cursor: pointer; }`,
})
export class LabAnomalia {
  readonly meses = MESES;
  readonly esperado = ESPERADO;
  readonly valores = signal([...ESPERADO]);
  readonly sel = signal(2);

  tipo(i: number): 'normal' | 'contexto' | 'global' {
    const v = this.valores()[i];
    if (v > 130) return 'global';
    return Math.abs(v - ESPERADO[i]) > 25 ? 'contexto' : 'normal';
  }
  cor(i: number) {
    return { normal: 'var(--acc)', contexto: 'var(--g4)', global: 'var(--g1)' }[this.tipo(i)];
  }
  readonly fala = computed(() => {
    const t = this.tipo(this.sel());
    if (t === 'global') return 'Fora de tudo: nenhum mês do ano chega perto. É candidato a análise, não prova de erro nem de fraude.';
    if (t === 'contexto') return 'O número existe em outros meses, mas NÃO combina com este. É anomalia pelo contexto (o tracejado é o esperado do mês).';
    return 'Dentro do esperado para este mês. Note que dezembro é alto e isso é normal.';
  });

  mudar(v: number) {
    this.valores.update((l) => l.map((x, i) => (i === this.sel() ? v : x)));
  }
  exemplo(mes: number, v: number) {
    this.valores.set(ESPERADO.map((x, i) => (i === mes ? v : x)));
    if (mes >= 0) this.sel.set(mes);
  }
}
