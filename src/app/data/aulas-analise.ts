import { Aula } from './types';

export const AULAS_ANALISE: Aula[] = [
  {
    id: 'bigdata',
    num: 5,
    area: 'analise',
    titulo: 'BI, repositórios e Big Data',
    curto: 'BI e Big Data',
    icone: '🏛️',
    minutos: 28,
    em30s: 'Warehouse só estruturado (esquema na escrita). Lake aceita tudo (esquema na leitura, combina com ELT). Mesh descentraliza por domínio. Big Data não é só volume.',
    passos: [
      {
        tipo: 'texto',
        titulo: 'O caminho dos dados',
        html: `<ul class="fluxo"><li><b>Origens</b><br>transacional, ERP, CRM, arquivos</li><li><b>Pipeline</b><br>ETL ou ELT</li><li><b>Repositório</b><br>warehouse, lake, lakehouse, mesh</li><li><b>Análise</b><br>Power BI, scripts, IA</li></ul>
<p><b>Business intelligence</b> é usar esse substrato de dados para decidir melhor: a organização passa a ser <i>data centric</i>, e os dados motivam as decisões.</p>
<div class="caixa reforco"><b>Como a banca cobra BI</b><br>Há poucos itens recentes e a maioria é tranquila. O risco está na redação dúbia.</div>`,
      },
      { tipo: 'questao', id: 'q20' },
      { tipo: 'questao', id: 'q21' },
      {
        tipo: 'texto',
        titulo: 'As gerações do BI',
        html: `<div class="rola"><table><tr><th>Geração</th><th>Característica</th></tr><tr><td>BI 1.0</td><td>painéis estáticos tradicionais</td></tr><tr><td>BI 2.0</td><td>painéis dinâmicos e <b>self-service</b> (criar sem depender de quem programa)</td></tr><tr><td>BI 3.0</td><td>integração com <b>inteligência artificial</b></td></tr></table></div>
<p>Em qualquer geração é preciso <b>data literacy</b>: saber ler e interpretar dados.</p>`,
      },
      {
        tipo: 'texto',
        titulo: 'Os quatro repositórios',
        html: `<div class="grade"><div><b>Data warehouse</b>Só dados estruturados. Esquema definido na escrita. Centralizado.</div><div><b>Data lake</b>Aceita qualquer coisa, no formato de origem. Esquema na leitura.</div><div><b>Data lakehouse</b>Aceita tudo, mas com camadas de esquema, consulta e governança (Apache Hudi e semelhantes). A FCC adora.</div><div><b>Data mesh</b>Abordagem descentralizada por domínio. Plataformas como o Microsoft Fabric dão suporte.</div></div>`,
      },
      { tipo: 'questao', id: 'q23' },
      {
        tipo: 'texto',
        titulo: 'Os quatro pilares do data mesh',
        html: `<ul class="fluxo"><li><b>Domínio</b><br>quem entende do dado responde por ele</li><li><b>Dado como produto</b><br>com dono e qualidade</li><li><b>Autoatendimento</b><br>plataforma self-service</li><li><b>Governança federada</b><br>liga os domínios</li></ul>
<p>Cada pilar visto por três ângulos: o desenho por domínio, as pessoas e a tecnologia.</p>
<div class="rola"><table>
<tr><th colspan="2">Domínio</th></tr><tr><td>Desenho</td><td>contexto delimitado de cada área</td></tr><tr><td>Pessoas</td><td>times de domínio</td></tr><tr><td>Tecnologia</td><td>dados analíticos e operacionais</td></tr>
<tr><th colspan="2">Dado como produto</th></tr><tr><td>Desenho</td><td>pensar como produto</td></tr><tr><td>Pessoas</td><td>um produto de dados por time de domínio</td></tr><tr><td>Tecnologia</td><td>interfaces que permitem interoperar</td></tr>
<tr><th colspan="2">Autoatendimento</th></tr><tr><td>Desenho</td><td>plataforma que serve a qualquer domínio</td></tr><tr><td>Pessoas</td><td>time da plataforma de dados</td></tr><tr><td>Tecnologia</td><td>plataforma self-service</td></tr>
<tr><th colspan="2">Governança federada</th></tr><tr><td>Desenho</td><td>mapa de como os contextos se relacionam</td></tr><tr><td>Pessoas</td><td>guildas (grupos que cruzam os times)</td></tr><tr><td>Tecnologia</td><td>governança e automação</td></tr></table></div>`,
      },
      {
        tipo: 'texto',
        titulo: 'Big Data: os Vs',
        html: `<p>Não é só um monte de dados: é um conjunto grande, de <b>muitas fontes e tipos</b>, usado com um propósito, para apoiar decisões.</p>
<div class="grade"><div><b>Volume</b>quantidade</div><div><b>Velocidade</b>chegada e processamento</div><div><b>Variedade</b>fontes e tipos diferentes</div><div><b>Veracidade</b>confiabilidade e precisão</div><div><b>Valor</b>relevância para decidir</div><div><b>Viscosidade</b>e outros que a doutrina acrescenta</div></div>`,
      },
      { tipo: 'lab', lab: 'vs' },
      { tipo: 'questao', id: 'q22' },
      {
        tipo: 'texto',
        titulo: 'Três tipos de dado (está no edital)',
        html: `<div class="rola"><table><tr><th>Tipo</th><th>Esquema</th><th>Exemplos</th></tr>
<tr><td>Estruturado</td><td>fixo e obrigatório</td><td>tabelas relacionais: cada coluna com seu tipo</td></tr>
<tr><td>Semiestruturado</td><td>padrão flexível</td><td>XML (nota fiscal), JSON (APIs REST), CSV e TXT com marcação</td></tr>
<tr><td>Não estruturado</td><td>sem estrutura definida</td><td>imagem, áudio, e-mail, redes sociais, texto livre</td></tr></table></div>
<p>Num JSON, os objetos de uma mesma lista não precisam ter os mesmos campos. Numa tabela, toda linha tem as mesmas colunas.</p>`,
      },
      { tipo: 'questao', id: 'q24' },
      {
        tipo: 'texto',
        titulo: 'Valor, veracidade e ruído',
        html: `<p>Para ter <b>valor</b>, o dado precisa de qualidade e confiança, mas “precisão” é assunto da <b>veracidade</b>.</p>
<div class="caixa cuidado"><b>Ruído depende do contexto</b><br>Pode nascer de medição errada, ou de um dado correto que <b>deixou de importar</b>. O mesmo dado é ruído num contexto e não em outro.</div>`,
      },
      { tipo: 'questao', id: 'q25' },
      { tipo: 'questao', id: 'q26' },
      {
        tipo: 'texto',
        titulo: 'Escalar para o lado',
        html: `<div class="grade"><div><b>Escalabilidade vertical</b>Aumentar a máquina: mais disco, mais memória.</div><div><b>Escalabilidade horizontal</b>Somar máquinas (nós) em rede, processando em paralelo.</div></div>
<p>Big Data pede <b>sistemas distribuídos</b> e escala <b>horizontal</b>. Por isso anda tanto com bancos NoSQL.</p>`,
      },
      { tipo: 'lab', lab: 'escalar' },
      { tipo: 'questao', id: 'q27' },
      {
        tipo: 'texto',
        titulo: 'ETL x ELT e o esquema',
        html: `<div class="grade"><div><b>ETL</b>Extrai, <b>transforma</b> no meio (staging, ODS) e carrega. Mais latência e custo de pipeline, menos armazenamento. Lotes ou minilotes. Típico de warehouse.</div><div><b>ELT</b>Extrai, carrega e <b>transforma no destino</b>. Rápido e escalável. Facilita streaming. Típico de lake.</div></div>
<p><b>Schema on write</b>: o dado tem de obedecer ao esquema para ser gravado (warehouse). <b>Schema on read</b>: grava como veio e interpreta na leitura (lake); também se fala em <i>schemaless</i>.</p>`,
      },
      { tipo: 'lab', lab: 'pipeline' },
      { tipo: 'questao', id: 'q28' },
      { tipo: 'lab', lab: 'repositorios' },
      { tipo: 'questao', id: 'q29' },
      { tipo: 'questao', id: 'q30' },
      {
        tipo: 'texto',
        titulo: 'Arquitetura medalhão e Parquet',
        html: `<p>É o padrão mais difundido nos data lakes, e por isso cai.</p>
<ul class="fluxo"><li><b>Landing zone</b><br>chega como veio (etapa opcional)</li><li><b>Bronze</b><br>dado bruto, já em Parquet</li><li><b>Prata</b><br>dado limpo e tratado</li><li><b>Ouro</b><br>organizado por área de negócio</li></ul>
<p><b>Apache Parquet</b> é um arquivo <b>colunar</b>: comprime muito, lê só as colunas pedidas e pode ser consultado com SQL (DuckDB). Numa base com centenas de milhões de notas fiscais, um relatório de anos que levaria 15 minutos num banco tradicional pode cair para cerca de 2.</p>`,
      },
      { tipo: 'lab', lab: 'medalhao' },
      {
        tipo: 'teste',
        itens: [
          { texto: 'Um data lake pode receber dados por ETL.', certo: true, porque: 'Pode. A associação mais comum é com ELT, mas não há proibição.' },
          { texto: 'O data warehouse armazena imagens e áudios no formato original.', certo: false, porque: 'Warehouse é para dado estruturado.' },
          { texto: 'No data mesh, uma equipe central é dona de todos os dados.', certo: false, porque: 'A propriedade é distribuída por domínio.' },
          { texto: 'Na arquitetura medalhão, a camada ouro guarda o dado bruto.', certo: false, porque: 'O bruto fica na bronze; a ouro é orientada ao negócio.' },
        ],
      },
      { tipo: 'resumo', itens: ['DW: estruturado, schema on write. Lake: tudo, schema on read.', 'Mesh: domínio, produto, self-service, governança federada.', 'Big Data: vários Vs e escala horizontal.', 'Medalhão: bronze, prata, ouro; Parquet é colunar.'] },
    ],
    pegadinhas: ['Misturar valor (relevância) com veracidade (precisão).', '“Warehouse e lake guardam no formato original.” Só o lake.', '“Dado não estruturado não pode ser indexado.” Pode.', '“Dashboard dispensa data literacy.”'],
    cartoes: [
      ['Schema on write é de qual repositório?', 'Data warehouse.'],
      ['Quatro pilares do data mesh?', 'Domínio, dado como produto, autoatendimento e governança federada.'],
      ['Escalabilidade típica de Big Data?', 'Horizontal (somar nós).'],
      ['V de relevância? V de confiabilidade?', 'Valor. Veracidade.'],
      ['Ordem do ELT?', 'Extrair, carregar, transformar.'],
      ['Camadas medalhão?', 'Bronze (bruto), prata (tratado), ouro (negócio).'],
      ['O que é Apache Parquet?', 'Formato de arquivo colunar, comprimido, ótimo para leitura analítica.'],
    ],
  },

  {
    id: 'mineracao',
    num: 6,
    area: 'analise',
    titulo: 'Mineração de dados e CRISP-DM',
    curto: 'Mineração',
    icone: '⛏️',
    destaque: 'CRISP-DM está no edital',
    minutos: 24,
    em30s: 'Preparar (normalizar, discretizar, limpar) vem antes de modelar. Suporte conta no todo; confiança é condicional. Outlier depende do contexto.',
    passos: [
      {
        tipo: 'texto',
        titulo: 'O que é mineração de dados',
        html: `<p>Aplicar técnicas sobre um conjunto de dados para extrair informação. Neste bloco: <b>preparação</b>, <b>regras de associação</b>, <b>ruído e anomalias</b> e <b>CRISP-DM</b>.</p>
<div class="caixa cuidado"><b>“Normalização” tem três sentidos</b><br>De <b>banco de dados</b> (formas normais), <b>estatística</b> (escalas) e de <b>texto</b> (em processamento de linguagem). Veja de qual o item fala.</div>`,
      },
      { tipo: 'questao', id: 'q31' },
      {
        tipo: 'texto',
        titulo: 'Colocar na mesma escala',
        html: `<div class="rola"><table><tr><th>Técnica</th><th>Como</th><th>Com outliers</th></tr>
<tr><td><b>Min-max</b></td><td>menor vira 0 (às vezes −1), maior vira 1</td><td>muito sensível</td></tr>
<tr><td><b>Z-score</b> (padronização)</td><td>média 0 e desvio padrão 1, a normal padrão da estatística; não precisa de limites</td><td>lida melhor</td></tr>
<tr><td><b>Robusta</b></td><td>usa mediana e quartis</td><td>a melhor</td></tr>
<tr><td><b>Decil, quartil, percentil</b></td><td>posição na distribuição</td><td>quanto mais divisões, melhor</td></tr></table></div>
<p>Para o computador, 20 kg de variação é “20” e 0,2 m de altura é “0,2”. Sem escala comum, ele não compara direito.</p>`,
      },
      { tipo: 'lab', lab: 'escala' },
      { tipo: 'questao', id: 'q32' },
      {
        tipo: 'texto',
        titulo: 'Discretizar: as formas',
        html: `<p>Variável <b>contínua</b> pode assumir qualquer ponto; a <b>discreta</b>, só pontos específicos. Discretizar é passar da primeira para a segunda.</p>
<div class="grade"><div><b>Largura fixa</b>Faixas do mesmo tamanho: 0 a 9, 10 a 19, 20 a 29.</div><div><b>Frequência fixa</b>Cada faixa recebe a mesma quantidade de dados.</div></div>
<p>A faixa pode virar uma <b>classe</b> (A, B, C) ou um <b>valor representativo</b> (0,5; 1,5; 2,5). Daí o nome <i>binning</i>: pôr os dados em caixas. No fundo, é um agrupamento.</p>`,
      },
      { tipo: 'lab', lab: 'discretizacao' },
      { tipo: 'questao', id: 'q33' },
      {
        tipo: 'texto',
        titulo: 'Suporte e confiança',
        html: `<p>Regras de associação procuram o que <b>acontece junto</b>. De 100 compras, 40 têm pão e 30 têm pão e leite.</p>
<div class="grade"><div><b>Suporte (pão e leite)</b>No total: 30 / 100 = <b>30%</b></div><div><b>Confiança (pão → leite)</b>Só nas com pão: 30 / 40 = <b>75%</b></div></div>
<p>Serve para recomendação em sites e para decidir a disposição das prateleiras (juntar os itens, ou separá-los para o cliente atravessar a loja).</p>`,
      },
      { tipo: 'lab', lab: 'associacao' },
      { tipo: 'questao', id: 'q34' },
      {
        tipo: 'texto',
        titulo: 'Ruído',
        html: `<p>Ruído é o que <b>não representa nada útil</b> para o conjunto: medição errada, dado desatualizado ou irrelevante. Na nuvem de pontos, ele espalha pontos que atrapalham a análise.</p>
<p>Um texto no campo idade está fora do domínio; mas um valor perfeitamente possível também pode ser ruído.</p>`,
      },
      {
        tipo: 'texto',
        titulo: 'CRISP-DM: as seis fases',
        html: `<ul class="fluxo"><li>1. Entender o <b>negócio</b></li><li>2. Entender os <b>dados</b></li><li>3. <b>Preparar</b> os dados</li><li>4. <b>Modelar</b></li><li>5. <b>Avaliar</b></li><li>6. <b>Implantar</b></li></ul>
<p>É <b>iterativo</b>: reprovou na avaliação, volta para a etapa que falhou e repete o ciclo.</p>
<div class="rola"><table><tr><th>Fase</th><th>O que se faz</th></tr><tr><td>Negócio</td><td>entender o que se quer resolver</td></tr><tr><td>Dados</td><td>ver o que há e em que estado está</td></tr><tr><td>Preparação</td><td>preencher ou remover ausentes, tratar outliers e inconsistências, normalizar, discretizar</td></tr><tr><td>Modelagem</td><td>construir a solução e já escolher as métricas</td></tr><tr><td>Avaliação</td><td>conferir se o resultado atende</td></tr><tr><td>Implantação</td><td>colocar em produção</td></tr></table></div>
<p>A falha pode estar em entender mal o negócio ou os dados, ou em preparar ou modelar mal.</p>`,
      },
      { tipo: 'lab', lab: 'crispdm' },
      { tipo: 'questao', id: 'q35' },
      { tipo: 'questao', id: 'q36' },
      { tipo: 'questao', id: 'q37' },
      {
        tipo: 'texto',
        titulo: 'Outlier na vida do auditor',
        html: `<p>Notas fiscais de um prestador costumam ficar em torno de R$ 1.000 a R$ 7.000 e um mês aparece muito fora. É outlier? Pode ser. É erro? Não necessariamente: um escritório de advocacia pode passar meses faturando pouco e receber uma causa de R$ 1 milhão.</p>
<div class="caixa analogia"><b>As perguntas certas</b><br>Foi medição errada? Por que surgiu? Se está correto, o que explica o valor? Muitas vezes o outlier é <b>o próprio alvo</b> do trabalho: ausências (muito baixo) ou excessos (muito alto).</div>
<p>Numa nuvem de pontos com uma reta de regressão, os candidatos são os pontos muito longe da reta. Um detector numa malha fiscal só <b>aponta candidatos</b>: uma nota muito fora do padrão do contribuinte pede análise, não é prova de erro.</p>`,
      },
      { tipo: 'lab', lab: 'anomalia' },
      { tipo: 'questao', id: 'q38' },
      {
        tipo: 'teste',
        itens: [
          { texto: 'A normalização min-max é robusta a outliers.', certo: false, porque: 'Um valor extremo espreme todos os outros.' },
          { texto: 'No CRISP-DM, o entendimento do negócio vem antes do entendimento dos dados.', certo: true, porque: 'É a primeira das seis fases.' },
          { texto: 'A confiança de A → B usa como denominador o total de transações.', certo: false, porque: 'Usa as transações que têm A. O total é do suporte.' },
          { texto: 'Binning é uma forma de discretização.', certo: true, porque: 'Agrupa valores contínuos em caixas.' },
        ],
      },
      { tipo: 'resumo', itens: ['CRISP-DM: negócio, dados, preparação, modelagem, avaliação, implantação.', 'Suporte no total; confiança entre os que têm o antecedente.', 'Min-max sofre com outlier; z-score e robusta lidam melhor.', 'Outlier se decide pelo contexto e pela distribuição.'] },
    ],
    pegadinhas: ['“A preparação ocorre estritamente após a modelagem.”', 'Definir confiança como “o dado se comportar como esperado”.', '“Ruído é só valor fora do domínio.”', '“Outlier é sempre um número muito grande, e sempre ruim.”'],
    cartoes: [
      ['As seis fases do CRISP-DM?', 'Entender negócio, entender dados, preparar, modelar, avaliar, implantar.'],
      ['Suporte de {pão, leite}: 30 em 100 compras?', '30%.'],
      ['Confiança pão → leite: 30 de 40 com pão?', '75%.'],
      ['O que é discretizar?', 'Transformar valores contínuos em faixas ou categorias.'],
      ['Z-score deixa os dados como?', 'Média 0 e desvio padrão 1.'],
      ['Um valor moderado pode ser anomalia?', 'Sim, se for improvável na distribuição ou no contexto.'],
    ],
  },
];
