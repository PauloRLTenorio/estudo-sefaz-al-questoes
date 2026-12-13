import { Aula } from './types';

export const AULAS_DADOS: Aula[] = [
  {
    id: 'modelagem',
    num: 1,
    area: 'dados',
    titulo: 'Conceitos e modelagem de dados',
    curto: 'Modelagem',
    icone: '🗺️',
    minutos: 12,
    em30s: 'Metadado descreve o dado. Modela-se em três níveis (conceitual, lógico, físico). No modelo entidade-relacionamento: entidade fraca tem borda dupla; atributo composto se divide em partes, multivalorado repete valores.',
    passos: [
      {
        tipo: 'texto',
        titulo: 'O que você vai ver',
        html: `<p>Este material vai <b>direto para as questões</b>: você tenta, vê o porquê e depois aprofunda. São quatro pontos neste bloco:</p>
<ul><li><b>Metadados</b></li><li>Modelos <b>conceitual, lógico e físico</b></li><li><b>Entidade fraca</b></li><li>Atributo <b>composto x multivalorado</b></li></ul>
<div class="caixa reforco"><b>Dica de prova</b><br>Muitos itens vêm com um texto de apoio comprido. Quase sempre dá para resolver lendo só a afirmativa.</div>`,
      },
      { tipo: 'questao', id: 'q01' },
      {
        tipo: 'texto',
        titulo: 'Dado x metadado',
        html: `<div class="grade"><div><b>Dado</b>O valor guardado na célula: <code>17</code>, <code>Ana</code>.</div><div><b>Metadado</b>O que descreve esse valor: coluna <code>id</code>, tipo <code>INTEGER</code>.</div></div>
<p>Juntando os dados de uma mesma linha, você tem a informação de uma mesma entidade: o id da Ana é 17.</p>
<div class="caixa analogia"><b>Para lembrar</b><br>O dado é o remédio dentro do frasco. O metadado é o rótulo.</div>
<p>Há metadados em todos os modelos de dados, e eles são cada vez mais importantes: as IAs usam metadados (sobretudo os administrativos) para entender o que têm nas mãos.</p>`,
      },
      {
        tipo: 'texto',
        titulo: 'Os três níveis de modelagem',
        html: `<ul class="fluxo"><li><b>Conceitual</b><br>Alto nível, perto do usuário.</li><li><b>Lógico</b><br>Mapeia para um paradigma.</li><li><b>Físico</b><br>Implementa num SGBD.</li></ul>
<div class="rola"><table><tr><th>Modelo</th><th>Preocupa-se com o paradigma?</th><th>Com o SGBD?</th></tr>
<tr><td>Conceitual</td><td>não</td><td>não</td></tr><tr><td>Lógico</td><td><b>sim</b></td><td>não</td></tr><tr><td>Físico</td><td><b>sim</b></td><td><b>sim</b> (dados, índices, estruturas)</td></tr></table></div>
<p><b>Paradigmas</b>: relacional, dimensional/multidimensional e NoSQL (colunar, chave-valor, grafos, documentos).</p>
<div class="caixa reforco"><b>Atenção ao edital</b><br>Ele fala em modelo relacional e dimensional, mas não em NoSQL. Mesmo assim, NoSQL tem aparecido em provas.</div>`,
      },
      { tipo: 'lab', lab: 'niveis' },
      { tipo: 'questao', id: 'q02' },
      {
        tipo: 'texto',
        titulo: 'MER e DER',
        html: `<p>O <b>modelo entidade-relacionamento (MER)</b> é conceitual: representa o mundo real com <b>entidades, atributos e relacionamentos</b>. O <b>DER</b> é o desenho dele.</p>
<ul><li><b>Tipo de entidade</b>: Aluno.</li><li><b>Entidade</b> (um acontecimento desse tipo): a aluna Carla.</li></ul>
<p>Planejar assim reduz redundância e inconsistência. Um sistema feito às pressas, “na marra”, costuma nascer cheio delas.</p>`,
      },
      { tipo: 'questao', id: 'q03' },
      {
        tipo: 'texto',
        titulo: 'Entidade forte x fraca',
        html: `<div class="grade"><div><b>Forte</b>Tem identificador próprio e existe sozinha. Retângulo <b>simples</b>.<br>Ex.: Servidor.</div><div><b>Fraca</b>Depende de outra para existir e ser identificada. Retângulo <b>duplo</b>.<br>Ex.: Dependente.</div></div>
<p>Só faz sentido guardar o dependente se o servidor a quem ele se liga estiver registrado.</p>
<div class="caixa cuidado"><b>No modelo lógico</b><br>A entidade fraca costuma virar uma tabela cuja chave carrega a chave da entidade forte.</div>`,
      },
      { tipo: 'questao', id: 'q04' },
      {
        tipo: 'texto',
        titulo: 'Composto x multivalorado',
        html: `<p>Os dois <b>não são atômicos</b>: há mais de um valor numa célula.</p>
<div class="grade"><div><b>Multivalorado</b>Vários valores do <b>mesmo nível</b>. Três telefones: tirando um, os outros continuam completos.</div><div><b>Composto</b>Partes de <b>níveis diferentes</b>. Endereço: logradouro, número, bairro, CEP, cidade, estado.</div></div>
<p>Por que importa: é a <b>1FN</b> que trata os dois, e de jeitos diferentes. Multivalorado vira várias linhas (de preferência em outra tabela, ligada por chave estrangeira). Composto pode simplesmente virar várias colunas.</p>`,
      },
      { tipo: 'lab', lab: 'atributos' },
      {
        tipo: 'teste',
        itens: [
          { texto: 'No modelo conceitual já é preciso escolher o SGBD que será usado.', certo: false, porque: 'Quem depende do SGBD é o modelo físico. O conceitual não se preocupa nem com o paradigma.' },
          { texto: 'O tipo de dado de uma coluna é um metadado.', certo: true, porque: 'Ele descreve o dado, não é o dado.' },
          { texto: 'Três números de telefone na mesma célula caracterizam um atributo composto.', certo: false, porque: 'São valores do mesmo nível: atributo multivalorado.' },
        ],
      },
      { tipo: 'resumo', itens: ['Metadado = dado sobre o dado.', 'Conceitual (nem paradigma nem SGBD) → lógico (paradigma) → físico (os dois).', 'Entidade fraca: borda dupla e depende de outra.', 'Composto = níveis diferentes; multivalorado = mesmo nível repetido.'] },
    ],
    pegadinhas: ['Chamar os registros do dia a dia de metadados.', 'Dizer que o MER é modelo lógico ou físico: é conceitual.', 'Trocar composto por multivalorado.'],
    cartoes: [
      ['O que são metadados?', 'Dados que descrevem os dados: nome da coluna, tipo, formato.'],
      ['Quais são os três níveis de modelagem?', 'Conceitual, lógico e físico.'],
      ['O modelo lógico depende do SGBD?', 'Não. Depende do paradigma; quem depende do SGBD é o físico.'],
      ['Como o DER (Peter Chen) desenha a entidade fraca?', 'Retângulo de borda dupla.'],
      ['Endereço é atributo composto ou multivalorado?', 'Composto: tem partes de níveis diferentes.'],
    ],
  },

  {
    id: 'relacional',
    num: 2,
    area: 'dados',
    titulo: 'Modelo relacional e integridade',
    curto: 'Relacional',
    icone: '🔑',
    destaque: 'a banca está insistindo',
    minutos: 18,
    em30s: 'Chave primária: única e nunca nula. Chave estrangeira: pode repetir e pode ser nula, mas só aponta para valor que existe numa coluna única.',
    passos: [
      {
        tipo: 'texto',
        titulo: 'Onde você está',
        html: `<p>Há dois mundos de banco de dados. Este bloco é sobre o primeiro, e o edital cobra o <b>modelo relacional</b> (além do dimensional).</p>
<div class="grade"><div><b>Transacional (OLTP)</b>As operações do dia a dia: emissão de nota, pagamento, fiscalização. Em geral relacional e cuidado por equipe especializada, pela delicadeza dos dados. É comum uma empresa de tecnologia cuidar deles (na Receita Federal, o Serpro).</div><div><b>Analítico</b>Análise para decidir. É onde o auditor mais trabalha (blocos 5 e 6).</div></div>
<div class="caixa reforco"><b>Aposta para a discursiva</b><br>Pode cair uma questão sobre este bloco de dados: parte analítica (mineração e machine learning) ou transacional.</div>`,
      },
      { tipo: 'questao', id: 'q05' },
      {
        tipo: 'texto',
        titulo: 'Linhas, colunas e os nomes',
        html: `<div class="rola"><table><tr><th>Modelo relacional</th><th>SQL</th><th>É</th></tr><tr><td>relação</td><td>tabela</td><td>o conjunto</td></tr><tr><td>tupla</td><td>linha (registro)</td><td>uma entidade: a Maria</td></tr><tr><td>atributo</td><td>coluna</td><td>uma característica: CPF</td></tr></table></div>
<p>Um id criado só para identificar, sem significado no mundo real, é a <b>chave primária artificial</b> (ou substituta).</p>
<div class="caixa cuidado"><b>Ordem de linhas e colunas</b><br>A ordem das <b>linhas é irrelevante</b>: sem índice ou ORDER BY, a mesma consulta pode voltar em ordens diferentes. A das <b>colunas</b> é irrelevante no modelo lógico puro, mas existe na implementação física, e há item que a tratou como relevante. Leia com atenção de que nível o item fala. No disco, os valores de uma linha ficam gravados na ordem das colunas, quase como um arquivo CSV.</div>`,
      },
      { tipo: 'questao', id: 'q08' },
      {
        tipo: 'texto',
        titulo: 'Chaves e restrições',
        html: `<p>Os três tipos principais: <b>primária (PK)</b>, <b>candidata</b> e <b>estrangeira (FK)</b>. Primária e candidata têm de ser únicas.</p>
<div class="grade"><div><b>Integridade de entidade</b>A PK não pode ser nula.</div><div><b>Restrição de chave</b>Valores não se repetem (unicidade).</div><div><b>Restrição de domínio</b>O valor respeita o tipo e as regras da coluna.</div><div><b>Integridade referencial</b>A FK aponta para algo que existe.</div></div>
<p>A PK precisa identificar cada linha: se o id 1 determina “Maria”, não pode haver outro id 1. Isso é <b>dependência funcional</b>.</p>
<div class="caixa analogia"><b>Imutabilidade</b><br>É característica teórica da chave primária (se cair, marque certo). Não é uma restrição que se declare: na prática dá para alterar o valor, desde que continue único.</div>`,
      },
      { tipo: 'questao', id: 'q06' },
      {
        tipo: 'texto',
        titulo: 'Como a chave estrangeira funciona',
        html: `<p>A FK cria o relacionamento entre tabelas. Na tabela de origem o valor identifica cada linha; na outra, ele só <b>aponta</b>.</p>
<ul><li>Pode <b>repetir</b>: dois pedidos do mesmo cliente. Isso mostra a cardinalidade máxima <b>N</b>.</li>
<li>Pode ser <b>nula</b>: linha sem associação. A participação é opcional (mínimo <b>0</b>).</li>
<li>Nulo não é igual a nulo: representa o <b>desconhecido</b>, o terceiro estado da lógica.</li></ul>
<p>O alvo precisa ter índice único (a PK ou uma coluna <b>UNIQUE</b>) para o apontamento levar a um só lugar.</p>`,
      },
      { tipo: 'questao', id: 'q07' },
      {
        tipo: 'texto',
        titulo: 'Integridade referencial e exclusão',
        html: `<p>Cliente 17 com os pedidos 501 e 502: certo. Pedido 503 para o cliente 29, que não existe: <b>viola</b> a integridade referencial (seria um registro órfão).</p>
<p>E se for preciso apagar o cliente (um pedido de eliminação pela LGPD, por exemplo)? O banco precisa saber o que fazer com os pedidos. A <b>exclusão em cascata</b> apaga junto o que depende dele; há também a opção de bloquear ou de anular a referência.</p>`,
      },
      { tipo: 'lab', lab: 'exclusao' },
      { tipo: 'questao', id: 'q09' },
      {
        tipo: 'texto',
        titulo: 'Na criação da tabela',
        html: `<p>Quem decide se a FK aceita nulo ou repetição são as restrições da criação:</p>
<p><code>CREATE TABLE vendas (</code><br><code>&nbsp;&nbsp;id INTEGER PRIMARY KEY,</code><br><code>&nbsp;&nbsp;id_cliente INTEGER NOT NULL,</code><br><code>&nbsp;&nbsp;FOREIGN KEY (id_cliente) REFERENCES cliente (id_cliente)</code><br><code>);</code></p>
<p><b>NOT NULL</b> obriga toda venda a ter cliente. <b>UNIQUE</b> impediria repetir.</p>
<div class="caixa cuidado"><b>O detalhe do item longo</b><br>Se a coluna é FK <b>e</b> parte da PK, não pode ser nula. Quem proíbe é a integridade de entidade, não a referencial.</div>`,
      },
      { tipo: 'lab', lab: 'integridade' },
      {
        tipo: 'teste',
        itens: [
          { texto: 'Uma chave estrangeira só pode referenciar a chave primária da outra tabela.', certo: false, porque: 'Pode referenciar qualquer atributo chave, com restrição UNIQUE.' },
          { texto: 'A ordem das linhas de uma relação é irrelevante.', certo: true, porque: 'Não há ordenação garantida sem ORDER BY.' },
          { texto: 'Uma chave estrangeira não admite valores repetidos.', certo: false, porque: 'Admite, salvo se houver UNIQUE. É assim que um cliente tem vários pedidos.' },
        ],
      },
      { tipo: 'resumo', itens: ['PK: não nula e única.', 'FK: pode ser nula e repetir; aponta para coluna única.', 'Registro órfão viola a integridade referencial.', 'FK dentro da PK não aceita nulo (integridade de entidade).'] },
    ],
    pegadinhas: ['“A chave primária aceita nulos ou repetidos.”', '“FK nula viola a integridade referencial.”', '“A FK precisa apontar para a chave primária.” Basta uma coluna única.'],
    cartoes: [
      ['A chave primária pode ser nula?', 'Nunca. E é única.'],
      ['A chave estrangeira pode ser nula?', 'Pode (sem associação), a menos que faça parte da PK ou tenha NOT NULL.'],
      ['O que a integridade referencial evita?', 'Registros órfãos: FK apontando para o que não existe.'],
      ['Para onde a FK pode apontar?', 'Para a PK ou outra coluna com índice único.'],
      ['Tupla e atributo, em SQL?', 'Linha e coluna.'],
      ['O que é exclusão em cascata?', 'Apagar a linha referenciada apaga também as que dependem dela.'],
    ],
  },

  {
    id: 'normalizacao',
    num: 3,
    area: 'dados',
    titulo: 'Normalização',
    curto: 'Normalização',
    icone: '🧩',
    minutos: 15,
    em30s: '1FN: tudo atômico. 2FN: nada depende só de parte da chave. 3FN: nada depende da chave por tabela (indireto). Cada uma exige as anteriores.',
    passos: [
      {
        tipo: 'texto',
        titulo: 'Para que normalizar',
        html: `<p>Quebrar a informação em partes menores facilita a <b>manutenção</b>. Se o nome do estado está repetido em cada linha de cidade, mudar o nome exige alterar todas. Em outra tabela, altera-se <b>uma</b>.</p>
<p>E evita <b>anomalias</b>:</p>
<div class="grade"><div><b>Inserção</b>Para guardar um dado, é obrigado a informar outros: você só tem nome e CPF, mas a tabela exige telefone.</div><div><b>Remoção</b>Apagar o telefone acaba apagando o cadastro.</div><div><b>Atualização</b>A mesma mudança precisa ser repetida em vários lugares.</div></div>`,
      },
      {
        tipo: 'texto',
        titulo: 'As formas normais',
        html: `<div class="rola"><table><tr><th>Forma</th><th>Palavra-chave</th></tr>
<tr><td><b>1FN</b></td><td>Atributos <b>atômicos</b>: sem multivalorado, composto, tabela dentro de tabela ou colunas repetidas (telefone1, telefone2).</td></tr>
<tr><td><b>2FN</b></td><td>Está na 1FN e não há <b>dependência parcial</b> (de parte da chave composta).</td></tr>
<tr><td><b>3FN</b></td><td>Está na 2FN e não há <b>dependência transitiva</b> (indireta).</td></tr>
<tr><td><b>FNBC (3,5)</b></td><td>Está na 3FN e todo determinante é chave candidata.</td></tr>
<tr><td><b>4FN</b></td><td>Sem dependências <b>multivaloradas</b>.</td></tr>
<tr><td><b>5FN</b></td><td>Sem dependências de <b>junção</b> que gerem perda de informação.</td></tr></table></div>
<p>Codd concebeu a 1FN, a 2FN e a 3FN; com Boyce, a FNBC. Depois vieram a 4FN, a 5FN e a 6FN (de Date, a decomposição máxima: a chave e mais um atributo; nunca cobrada).</p>
<div class="caixa cuidado"><b>O que mais cai</b><br>Sistemas transacionais costumam parar na 3FN, então as três primeiras dominam. Mas a banca já cobrou 4FN e 5FN em provas específicas de TI: releia as palavras-chave.</div>
<div class="caixa reforco"><b>Como cada banca cobra</b><br>Resolver o problema (separar em tabelas) é mais a cara da FCC. A Cebraspe costuma ficar nos conceitos.</div>`,
      },
      { tipo: 'questao', id: 'q10' },
      {
        tipo: 'texto',
        titulo: 'Dependência funcional, parcial e transitiva',
        html: `<p><b>A → B</b>: sabendo A, o valor de B está determinado.</p>
<div class="grade"><div><b>Parcial</b>Com chave {A, B}, um atributo depende só de A (ou só de B).</div><div><b>Transitiva</b>Chave → C → D. O D depende da chave por intermédio de C.</div></div>
<p>Exemplo fiscal: <code>nº do empenho → CNPJ do favorecido → nome do favorecido</code>. O nome depende do empenho só por tabela.</p>
<p>Outro: <code>nº da autuação → código do auditor → nome do auditor</code>. Resolve-se separando auditor (código, nome) das autuações (autuação, código do auditor).</p>`,
      },
      { tipo: 'questao', id: 'q11' },
      {
        tipo: 'texto',
        titulo: 'O esquema R(A, B, C, D)',
        html: `<ul class="fluxo"><li><b>{A, B}</b><br>chave primária</li><li><b>C</b><br>depende de A e B</li><li><b>D</b><br>depende de C</li></ul>
<p>Como A e B determinam C e C determina D, A e B determinam D <b>por herança</b>. Não há dependência parcial (está na 2FN), mas há a transitiva (não está na 3FN).</p>
<p>Solução: <code>R1(A, B, C)</code> e <code>R2(C, D)</code>.</p>`,
      },
      { tipo: 'questao', id: 'q12' },
      { tipo: 'lab', lab: 'normalizacao' },
      {
        tipo: 'teste',
        itens: [
          { texto: 'Uma tabela pode estar na 3FN sem estar na 2FN.', certo: false, porque: 'As formas são progressivas: a 3FN exige a 2FN, que exige a 1FN.' },
          { texto: 'Colunas telefone1, telefone2 e telefone3 ferem a 1FN.', certo: true, porque: 'São colunas repetitivas para o mesmo atributo.' },
          { texto: 'A dependência parcial só aparece quando a chave é composta.', certo: true, porque: 'Com chave de uma coluna só, não há “parte” da chave.' },
        ],
      },
      { tipo: 'resumo', itens: ['1FN atômico, 2FN sem parcial, 3FN sem transitiva.', 'Cada forma exige as anteriores.', 'Chave composta no enunciado: pense em 2FN e 3FN.', 'Normalização evita anomalias de inserção, remoção e atualização.'] },
    ],
    pegadinhas: ['Dizer que a 2FN “elimina redundâncias”: ela elimina dependências parciais.', '“Todas as colunas dependem da chave”: falta “inteira”.', 'Achar que sem dependência parcial já está na 3FN.'],
    cartoes: [
      ['O que exige a 1FN?', 'Atributos atômicos.'],
      ['O que a 2FN elimina?', 'Dependências parciais.'],
      ['O que a 3FN elimina?', 'Dependências transitivas.'],
      ['AB é chave, AB → C e C → D. Em que forma está?', '2FN. Não está na 3FN.'],
      ['Quais são as três anomalias?', 'Inserção, remoção e atualização.'],
    ],
  },

  {
    id: 'sql',
    num: 4,
    area: 'dados',
    titulo: 'SQL',
    curto: 'SQL',
    icone: '⌨️',
    minutos: 22,
    em30s: 'DDL mexe na estrutura, DML nos dados, DCL no acesso, TCL nas transações. CHECK só rejeita o que dá FALSO. Sem WHERE, o comando atinge a tabela inteira.',
    passos: [
      {
        tipo: 'texto',
        titulo: 'O que é e como cai',
        html: `<p><b>SQL</b> (linguagem de consulta estruturada) opera bancos relacionais: você escreve o comando, o SGBD interpreta, monta um plano de execução e executa.</p>
<p>O edital cita SQL (e planilhas) expressamente. A Cebraspe cobra SQL com menos profundidade que a FGV e a FCC, e os itens recentes não foram difíceis.</p>
<p>Sobre <b>planilhas</b>: o edital não diz qual, e o conceito é básico e amplo. O mais provável é que puxem para o Excel.</p>`,
      },
      {
        tipo: 'texto',
        titulo: 'As cinco sublinguagens',
        html: `<div class="rola"><table><tr><th>Grupo</th><th>Para quê</th><th>Comandos</th></tr>
<tr><td><b>DDL</b></td><td>estrutura e metadados</td><td>CREATE, ALTER, DROP, TRUNCATE</td></tr>
<tr><td><b>DML</b></td><td>dados (CRUD)</td><td>INSERT, UPDATE, DELETE e, para a banca recente, SELECT</td></tr>
<tr><td><b>DQL</b></td><td>consulta</td><td>SELECT (com WHERE, JOIN, GROUP BY…)</td></tr>
<tr><td><b>DCL</b></td><td>controle de acesso</td><td>GRANT, REVOKE</td></tr>
<tr><td><b>TCL / DTL</b></td><td>transações</td><td>COMMIT, ROLLBACK, SAVEPOINT</td></tr></table></div>
<p>Transações seguem o <b>ACID</b>: atomicidade, consistência, isolamento e durabilidade.</p>
<p>Todo comando tem o <b>o que fazer</b> (o comando) e o <b>como e onde</b> (as cláusulas). Cláusulas não são exclusivas da DQL.</p>`,
      },
      { tipo: 'lab', lab: 'sql-grupos' },
      { tipo: 'questao', id: 'q16' },
      { tipo: 'questao', id: 'q13' },
      {
        tipo: 'texto',
        titulo: 'UPDATE com subconsulta',
        html: `<p>O valor novo pode ser calculado na hora, a partir de outra tabela:</p>
<p><code>UPDATE produto p SET preco_medio = (</code><br><code>&nbsp;&nbsp;SELECT AVG(v.preco) FROM venda v</code><br><code>&nbsp;&nbsp;WHERE v.produto_id = p.id</code><br><code>);</code></p>
<p>É “correlacionada” porque a subconsulta usa a linha que está sendo atualizada. É muito comum em tabelas analíticas.</p>`,
      },
      { tipo: 'questao', id: 'q14' },
      { tipo: 'lab', lab: 'crossjoin' },
      { tipo: 'questao', id: 'q15' },
      {
        tipo: 'texto',
        titulo: 'Lógica de três valores',
        html: `<p>Comparar com <b>NULL</b> não dá verdadeiro nem falso: dá <b>desconhecido</b>.</p>
<div class="caixa cuidado"><b>A regra do CHECK</b><br>Ele não procura TRUE para gravar. Ele procura <b>FALSE para não gravar</b>.</div>`,
      },
      { tipo: 'lab', lab: 'check' },
      { tipo: 'questao', id: 'q17' },
      {
        tipo: 'texto',
        titulo: 'DELETE x TRUNCATE',
        html: `<div class="grade"><div><b>DELETE sem WHERE</b>DML. Remove todas as linhas, uma a uma. Mantém a estrutura.</div><div><b>TRUNCATE TABLE</b>DDL. Esvazia de uma vez. Mantém a estrutura.</div></div>
<p>Mesmo resultado final, caminhos diferentes. Já o <b>DROP</b> elimina a própria tabela.</p>`,
      },
      { tipo: 'lab', lab: 'transacao' },
      { tipo: 'questao', id: 'q18' },
      { tipo: 'questao', id: 'q19' },
      {
        tipo: 'texto',
        titulo: 'DDL, esquemas e constraints',
        html: `<p>A DDL cuida dos <b>objetos</b>: o próprio banco, <b>esquemas</b> (subdivisões lógicas, como os do PostgreSQL), tabelas, índices e constraints.</p>
<p>Uma <b>constraint</b> é um objeto com nome próprio: de PK, de FK, UNIQUE ou CHECK (regra de negócio).</p>
<div class="caixa analogia"><b>Exemplo</b><br>Num data warehouse fiscal, cada origem pode ter seu esquema: bronze_iss, bronze_simples, bronze_notas.</div>`,
      },
      {
        tipo: 'teste',
        itens: [
          { texto: 'ALTER é o comando para mudar os valores gravados nas linhas.', certo: false, porque: 'ALTER muda a estrutura (DDL). Valores mudam com UPDATE (DML).' },
          { texto: 'SELECT * FROM A, B produz o mesmo que um CROSS JOIN.', certo: true, porque: 'Sem condição de junção, é o produto cartesiano.' },
          { texto: 'COMMIT desfaz as alterações da transação.', certo: false, porque: 'COMMIT confirma; quem desfaz é o ROLLBACK.' },
          { texto: 'GRANT pertence à DCL.', certo: true, porque: 'Controla permissões.' },
        ],
      },
      { tipo: 'resumo', itens: ['SELECT: DQL na doutrina; aceito como DML pela banca em 2026.', 'CHECK deixa passar o NULL.', 'Sem WHERE: tabela inteira.', 'CROSS JOIN: linhas de A × linhas de B.'] },
    ],
    pegadinhas: ['“CHECK (idade >= 18) rejeita idade nula.”', 'Confundir ALTER (estrutura) com UPDATE (valores).', 'Marcar errado só porque o item pôs SELECT na DML.'],
    cartoes: [
      ['CHECK com valor NULL: aceita ou rejeita?', 'Aceita: o resultado é desconhecido, não falso.'],
      ['CROSS JOIN de 5 com 10 linhas?', '50 linhas.'],
      ['TRUNCATE é de qual sublinguagem?', 'DDL.'],
      ['GRANT e REVOKE?', 'DCL.'],
      ['COMMIT e ROLLBACK?', 'TCL (ou DTL).'],
      ['CRUD em SQL?', 'INSERT, SELECT, UPDATE, DELETE.'],
    ],
  },
];
