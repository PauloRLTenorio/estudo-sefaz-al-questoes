import { Aula } from './types';

export const AULAS_IA: Aula[] = [
  {
    id: 'generativa',
    num: 7,
    area: 'ia',
    titulo: 'IA generativa, LLMs e agentes',
    curto: 'IA generativa',
    icone: '✨',
    destaque: 'foco principal da prova de IA',
    minutos: 28,
    em30s: 'O LLM prevê um token por vez e se realimenta. Coerente não é verdadeiro (alucinação). Agente faz, não só responde. Quem usa a IA responde pelo resultado.',
    passos: [
      {
        tipo: 'texto',
        titulo: 'Onde pôr o esforço',
        html: `<p>Em IA, a aposta é que o grosso da prova venha de <b>sistemas com LLMs e agentes</b>; menos de redes neurais e menos ainda de processamento de linguagem natural.</p>
<p><b>IA generativa</b> gera: texto, imagem, áudio, vídeo e dados. Os <b>LLMs</b> (modelos de linguagem amplos) são “large” porque têm um número enorme de parâmetros ajustados em muitíssimos dados.</p>
<div class="caixa reforco"><b>Por que o auditor precisa disso</b><br>A IA já escreve o código e roda análises complexas, mas quem tem de julgar o resultado é você. Por isso a prova cobra os fundamentos.</div>`,
      },
      { tipo: 'questao', id: 'q39' },
      {
        tipo: 'texto',
        titulo: 'Prompt, token e janela de contexto',
        html: `<div class="grade"><div><b>Prompt</b>As instruções que você envia.</div><div><b>Token</b>A menor unidade que o modelo processa: uma palavra, parte dela ou mais de uma.</div><div><b>Janela de contexto</b>Entrada mais o que já foi gerado, que o modelo “enxerga”.</div></div>
<p>O modelo não sabe o que é um cachorro: trabalha com <b>números</b>. Tudo é convertido antes.</p>`,
      },
      { tipo: 'lab', lab: 'contexto' },
      {
        tipo: 'texto',
        titulo: 'Predição autorregressiva',
        html: `<ul class="fluxo"><li>1. Lê o <b>contexto</b></li><li>2. Calcula <b>probabilidades</b> do próximo token</li><li>3. <b>Escolhe</b> um (nem sempre o mais provável)</li><li>4. <b>Acrescenta</b> à sequência</li><li>5. <b>Repete</b> até o fim ou o limite</li></ul>
<div class="caixa cuidado"><b>Coerência e veracidade são coisas diferentes</b><br>O texto pode fazer todo sentido e ser falso. Sem lastro na realidade, é alucinação.</div>`,
      },
      { tipo: 'lab', lab: 'tokens' },
      { tipo: 'questao', id: 'q40' },
      {
        tipo: 'texto',
        titulo: 'Fechada, pesos abertos, código aberto',
        html: `<div class="rola"><table><tr><th>Tipo</th><th>Código</th><th>Pesos</th><th>Exemplo</th></tr><tr><td>Fechada</td><td>privado</td><td>privados</td><td>GPT, Claude, Gemini</td></tr><tr><td>Open weight</td><td>privado</td><td>liberados</td><td>Qwen</td></tr><tr><td>Open source</td><td>aberto</td><td>liberados</td><td>raro entre os grandes</td></tr></table></div>
<p>Com os pesos em mãos dá para rodar e fazer <b>fine-tuning</b> localmente.</p>
<div class="caixa cuidado"><b>No setor público</b><br>Planos corporativos, ou os mais caros, permitem não usar seus dados em treino (opt-out), mas o dado ainda <b>trafega pela rede</b> e é processado no fornecedor. Para sigilo alto, procura-se rodar localmente.</div>`,
      },
      {
        tipo: 'texto',
        titulo: 'API: o garçom',
        html: `<p>A <b>API</b> é a porta que um sistema expõe para outro. Você pede ao garçom, ele leva à cozinha e traz o prato.</p>
<p>Quando uma plataforma de estudo tem um assistente, a sua mensagem é empacotada e enviada pela API do fornecedor do modelo. Quem usa o chat direto, na tela, não está usando a API. Entre <b>sistemas</b>, é por API.</p>
<p>Há outras formas de ligar sistemas, como o <i>webhook</i>. Por isso o mais preciso é dizer que o acesso <b>pode</b> ser por API.</p>`,
      },
      { tipo: 'lab', lab: 'api' },
      { tipo: 'questao', id: 'q41' },
      {
        tipo: 'texto',
        titulo: 'A arquitetura transformer',
        html: `<p>É a base dos LLMs. No desenho clássico há um <b>codificador</b> (encoder) e um <b>decodificador</b> (decoder); muitos LLMs usam só uma das partes.</p>
<div class="grade"><div><b>Atenção</b>Pesa quais partes do contexto importam para cada palavra, mesmo em textos enormes.</div><div><b>Multi-head</b>Várias cabeças em paralelo, cada uma olhando um tipo de relação. Como especialistas diferentes (a comparação é só didática).</div></div>
<p>O desenho do transformer, de baixo para cima:</p>
<ul class="fluxo"><li>1. <b>Embeddings</b>: cada token vira vetor</li><li>2. <b>Codificação posicional</b>: marca a ordem das palavras</li><li>3. <b>Atenção</b> multi-head</li><li>4. <b>Soma e normalização</b></li><li>5. <b>MLP</b>: rede de camadas densas</li><li>6. No decoder, <b>linear + softmax</b> dão a probabilidade de cada próximo token</li></ul>
<p>No decoder há também a <b>atenção mascarada</b>: ao prever um token, ele não pode olhar os que vêm depois.</p>`,
      },
      { tipo: 'lab', lab: 'atencao' },
      {
        tipo: 'texto',
        titulo: 'Treinamento x inferência',
        html: `<div class="grade"><div><b>Treinamento (desenvolvimento)</b>Os <b>pesos</b> das conexões são ajustados: o modelo erra, o erro volta (retropropagação) guiado por uma função de custo, com regularização, e os pesos mudam.</div><div><b>Inferência (produção)</b>O modelo pronto é usado na vida real.</div></div>
<p>Por combinar o que aprendeu, o modelo cria conteúdo <b>novo</b>, não apenas repete o treino.</p>`,
      },
      { tipo: 'questao', id: 'q42' },
      {
        tipo: 'texto',
        titulo: 'Alucinação: causas e freios',
        html: `<p><b>Causas</b>: prompt ambíguo ou ruim; assunto que o modelo não aprendeu; limites do próprio modelo.</p>
<p><b>Freios</b>: <b>human in the loop</b> (uma pessoa confere antes de valer) e <b>RAG</b> (próximo bloco). Reduzem, não eliminam.</p>`,
      },
      { tipo: 'questao', id: 'q43' },
      {
        tipo: 'texto',
        titulo: 'De quem é a responsabilidade',
        html: `<p>A IA monta a malha fiscal e aponta um contribuinte. Você autua, e ele mostra as notas provando que está errado. <b>A culpa não é da IA</b>: ela não é pessoa.</p>
<p>Já houve processos anulados porque a peça citava leis que não existem ou citava errado. Revisar é obrigatório com qualquer ferramenta.</p>`,
      },
      { tipo: 'questao', id: 'q44' },
      { tipo: 'questao', id: 'q45' },
      {
        tipo: 'texto',
        titulo: 'Modelo fundacional e agente',
        html: `<div class="grade"><div><b>Modelo fundacional</b>Modelo gigante, treinado em muitos dados, que serve de base para outros usos e ajustes.</div><div><b>Agente</b>Usa um modelo para <b>agir</b>: cria arquivo no computador, escreve código, acessa sites, compra passagem.</div></div>
<p>O chat comum é reativo: pede, responde. O objetivo do agente (e da IA, no fim) é <b>automatizar</b>.</p>`,
      },
      { tipo: 'questao', id: 'q46' },
      {
        tipo: 'texto',
        titulo: 'Os vieses',
        html: `<p>Todo desenvolvimento de IA tem viés.</p>
<div class="grade"><div><b>De representação</b>Um grupo ou setor aparece demais ou de menos. Se só a construção civil desenhar a IA do fisco, ela vai mirar a construção civil.</div><div><b>De automação</b>Confiar cegamente na máquina, sem o ceticismo profissional da auditoria. Já cobrado pela FCC.</div></div>`,
      },
      { tipo: 'questao', id: 'q47' },
      {
        tipo: 'texto',
        titulo: 'Como o modelo aprende',
        html: `<p>Há supervisionado (dados rotulados), não supervisionado (sem rótulos), por reforço e o <b>autossupervisionado</b>, em que o próprio modelo tira os rótulos dos dados.</p>
<p>Nos LLMs o autossupervisionado é o principal: o texto já traz a resposta (a próxima palavra).</p>`,
      },
      {
        tipo: 'teste',
        itens: [
          { texto: 'O modelo sempre escolhe o token de maior probabilidade.', certo: false, porque: 'Pode haver amostragem: tokens menos prováveis também são escolhidos.' },
          { texto: 'Um modelo open weight libera os pesos, mas não necessariamente o código.', certo: true, porque: 'É o que o diferencia do open source.' },
          { texto: 'Um plano pago que não treina com os dados elimina o risco de interceptação.', certo: false, porque: 'O dado continua trafegando até o fornecedor.' },
          { texto: 'A responsabilidade por um ato baseado em resposta de IA é do servidor.', certo: true, porque: 'A IA não é pessoa.' },
        ],
      },
      { tipo: 'resumo', itens: ['Token a token, autorregressivo, probabilístico.', 'Transformer = atenção, várias cabeças.', 'Alucinação: parece verdade e não é.', 'Agente age; modelo fundacional é a base; autossupervisão é o motor.'] },
    ],
    pegadinhas: ['“Foundation model se baseia em regras explícitas.” Isso é IA simbólica.', '“Agente só coleta informação para o humano decidir.”', '“IA generativa é primariamente supervisionada.”', 'Confundir coerência com verdade.'],
    cartoes: [
      ['O que é um token?', 'A menor unidade de texto que o modelo processa.'],
      ['Por que “autorregressivo”?', 'Usa o que já gerou para prever o próximo.'],
      ['O que é alucinação?', 'Informação falsa com aparência de verdadeira.'],
      ['Open weight x open source?', 'Open weight libera os pesos; open source, também o código.'],
      ['Agente x chatbot?', 'O agente executa ações; o chat responde.'],
      ['Paradigma principal dos LLMs?', 'Aprendizado autossupervisionado.'],
      ['O que é viés de automação?', 'Confiar cegamente na resposta da IA.'],
    ],
  },

  {
    id: 'rag',
    num: 8,
    area: 'ia',
    titulo: 'Prompt, RAG e tipos de IA',
    curto: 'Prompt e RAG',
    icone: '📚',
    destaque: 'grande aposta: RAG',
    minutos: 20,
    em30s: 'RAG busca trechos numa base e manda junto com a pergunta: precisa de integração, não retreina o modelo e reduz (não elimina) alucinação.',
    passos: [
      { tipo: 'questao', id: 'q48' },
      {
        tipo: 'texto',
        titulo: 'Engenharia de prompt',
        html: `<p><b>Prompt</b> é a instrução; <b>engenharia de prompt</b> é o modo de escrevê-la para obter melhor resultado. Vale conhecer os nomes:</p>
<div class="grade"><div><b>Zero-shot</b>Só a instrução, sem exemplos.</div><div><b>Few-shot</b>Instrução com alguns exemplos.</div><div><b>Prompt chaining</b>A tarefa dividida em prompts em sequência, um usando a resposta do outro.</div></div>`,
      },
      { tipo: 'lab', lab: 'shot' },
      { tipo: 'questao', id: 'q49' },
      { tipo: 'lab', lab: 'chaining' },
      { tipo: 'questao', id: 'q50' },
      { tipo: 'questao', id: 'q51' },
      {
        tipo: 'texto',
        titulo: 'Por que o RAG é tão usado',
        html: `<p><b>RAG</b> = geração aumentada por recuperação: antes de responder, o sistema consulta uma base externa.</p>
<p>No poder público é muito usado porque <b>retreinar ou fazer fine-tuning é difícil e caro</b>: rodar uma IA local pede placas que custam centenas de milhares de reais, e um estado precisaria de várias.</p>
<div class="caixa analogia"><b>Para lembrar</b><br>É uma prova com consulta: o modelo não decorou a lei nova, mas recebe o artigo junto com a pergunta.</div>`,
      },
      {
        tipo: 'texto',
        titulo: 'Embeddings e espaço vetorial',
        html: `<p><b>Embedding</b> transforma o texto em um vetor de números que representa o <b>significado</b>. Cada característica analisada é uma <b>dimensão</b> (centenas delas, por exemplo 250 num assistente de estudo; nós só visualizamos três).</p>
<p>Esse “lugar” onde os significados se organizam é o <b>espaço latente</b>. O que está <b>perto é parecido em sentido</b>, mesmo com palavras diferentes.</p>`,
      },
      { tipo: 'lab', lab: 'embeddings' },
      {
        tipo: 'texto',
        titulo: 'O caminho completo',
        html: `<ul class="fluxo"><li>1. <b>Base</b>: leis, decisões, manuais</li><li>2. <b>Chunking</b>: dividir em trechos (uma lei em grupos de artigos), com sobreposição</li><li>3. <b>Embeddings</b> dos trechos, com modelos que os fornecedores de IA oferecem</li><li>4. <b>Banco vetorial</b></li><li>5. A <b>pergunta</b> vira vetor pelo mesmo modelo</li><li>6. <b>Recupera</b> o que está perto</li><li>7. <b>Prompt ampliado</b>: pergunta + trechos</li><li>8. O LLM <b>responde</b></li></ul>
<p>A <b>busca híbrida</b> junta o banco vetorial (significado) com a busca tradicional em documentos (palavras).</p>
<p>Um assistente que pesquisa na internet para falar de algo que acabou de acontecer faz o mesmo: <b>recupera e junta</b> ao prompt, sem ser retreinado.</p>`,
      },
      { tipo: 'lab', lab: 'rag' },
      { tipo: 'questao', id: 'q52' },
      {
        tipo: 'texto',
        titulo: 'Simbólica x subsimbólica',
        html: `<div class="grade"><div><b>Simbólica</b>Regras e conhecimento <b>explícitos</b>, a “boa e velha IA” (GOFAI). Mais determinística. Ex.: sistemas especialistas.</div><div><b>Subsimbólica</b>Modelos matemáticos que aprendem dos dados. Probabilística e baseada em heurísticas, não explícita. Ex.: redes neurais, LLMs.</div></div>`,
      },
      { tipo: 'questao', id: 'q53' },
      {
        tipo: 'texto',
        titulo: 'Fraca, forte, AGI e super',
        html: `<div class="rola"><table><tr><th>Nível</th><th>Alcance</th></tr><tr><td><b>IA fraca</b> (estreita)</td><td>uma tarefa, um domínio; reage a estímulos específicos</td></tr><tr><td><b>IA forte</b></td><td>lida com contextos para os quais não foi treinada</td></tr><tr><td><b>AGI</b></td><td>inteligência geral, aplicável a muitos contextos; em debate, ainda não alcançada</td></tr><tr><td><b>Superinteligência</b> (super IA)</td><td>iguala ou supera o ser humano e evolui sozinha</td></tr></table></div>
<p>Muita classificação junta os dois níveis do meio e fala em três: <b>fraca</b>, <b>forte (AGI)</b> e <b>super IA</b>.</p>`,
      },
      {
        tipo: 'teste',
        itens: [
          { texto: 'O RAG exige retreinar o modelo sempre que a base muda.', certo: false, porque: 'Basta atualizar a base; o modelo recebe os trechos no prompt.' },
          { texto: 'Chunks costumam ter sobreposição para não perder a ligação entre trechos.', certo: true, porque: 'É o overlap.' },
          { texto: 'Com RAG, a alucinação fica impossível.', certo: false, porque: 'Reduz bastante, mas ainda pode ocorrer.' },
          { texto: 'A pergunta passa por um modelo de embedding diferente do usado nos documentos.', certo: false, porque: 'Tem de ser o mesmo, para os vetores serem comparáveis.' },
        ],
      },
      { tipo: 'resumo', itens: ['RAG = recuperar + juntar ao prompt + gerar.', 'Chunking, embeddings, banco vetorial, busca híbrida.', 'Chaining ajuda a conferir, mas propaga erro.', 'Simbólica = regras; subsimbólica = aprende dos dados.'] },
    ],
    pegadinhas: ['“O LLM sozinho acessa fontes externas, sem integração.”', '“Encadear prompts garante consistência factual.”', '“Zero-shot usa poucos exemplos.” Zero é nenhum.'],
    cartoes: [
      ['O que significa RAG?', 'Geração aumentada por recuperação.'],
      ['O que é chunking?', 'Dividir documentos em trechos, em geral com sobreposição.'],
      ['O que é um embedding?', 'Vetor numérico que representa o significado.'],
      ['Busca híbrida?', 'Vetorial (significado) mais tradicional (palavras).'],
      ['Zero-shot x few-shot?', 'Nenhum exemplo x alguns exemplos.'],
      ['IA fraca?', 'Especializada em uma tarefa ou domínio.'],
    ],
  },

  {
    id: 'ml',
    num: 9,
    area: 'ia',
    titulo: 'Machine learning',
    curto: 'Machine learning',
    icone: '🤖',
    minutos: 26,
    em30s: 'Com rótulo: classifica e prevê. Sem rótulo: agrupa, reduz, associa. Floresta é paralela; boosting é sequencial. Reta não serve para sazonalidade.',
    passos: [
      {
        tipo: 'texto',
        titulo: 'Os três paradigmas clássicos',
        html: `<div class="grade"><div><b>Supervisionado (preditivo)</b>Dados <b>rotulados</b>. Classificação e regressão.</div><div><b>Não supervisionado (descritivo)</b>Sem rótulo. Agrupamento, redução de dimensionalidade, associação, anomalias. Muito usado em análise exploratória.</div><div><b>Por reforço</b>Um agente age num ambiente, segundo uma política; é recompensado, punido ou fica neutro, e maximiza o retorno.</div></div>
<p><b>Rotular</b>: mostrar a foto e dizer “é um cachorro”. O paradigma diz respeito ao <b>treinamento</b>, não à inferência.</p>
<p>Exemplos de classificadores supervisionados: <b>SVM</b> (máquina de vetores de suporte), <b>KNN</b> (os k vizinhos mais próximos), <b>árvore de decisão</b> e <b>floresta aleatória</b>.</p>`,
      },
      { tipo: 'questao', id: 'q54' },
      { tipo: 'lab', lab: 'paradigmas' },
      { tipo: 'questao', id: 'q55' },
      {
        tipo: 'texto',
        titulo: 'Árvore de decisão',
        html: `<p>Supervisionada, faz classificação ou regressão perguntando nó a nó: “0,67 é maior que 0,7? Não. É maior que 0,5? Sim.” e chega a uma folha.</p>
<p>É <b>determinística</b> depois de treinada: a mesma entrada cai sempre na mesma classe. O ponto fraco é o <b>overfitting</b> (sobreajuste), e ela é sensível a pequenas mudanças nos dados. O sobreajuste vem de ela tender a criar uma folha para quase cada exemplo do treino.</p>
<p>Cuidado: nem todo modelo de aprendizado é estocástico. O menos determinístico costuma ser transformar o mundo real em número (uma foto virar 0,67), não a árvore em si.</p>`,
      },
      { tipo: 'lab', lab: 'arvore' },
      {
        tipo: 'texto',
        titulo: 'Floresta aleatória: bagging x boosting',
        html: `<div class="grade"><div><b>Bagging (floresta)</b>Várias árvores <b>em paralelo</b>, cada uma com uma <b>reamostragem</b> (bootstrap): amostra do mesmo tamanho, com repetição. Uma não influencia a outra.</div><div><b>Boosting</b>Modelos <b>em sequência</b>: cada um aprende com o erro do anterior.</div></div>
<p>Resultado: classificação pela <b>maioria</b> (A, C, A → A); regressão pela <b>média</b> (0,7, 0,3 e 0,5 → 0,5).</p>`,
      },
      { tipo: 'lab', lab: 'floresta' },
      { tipo: 'questao', id: 'q56' },
      {
        tipo: 'texto',
        titulo: 'Interpretabilidade',
        html: `<p>É conseguir explicar <b>como o modelo chegou à resposta</b>. Num rating de contribuintes, quem perguntar “por que estou no B?” precisa de uma resposta: a árvore dá.</p>
<p><b>Mais complexo, menos transparente.</b> Os <b>valores SHAP</b> medem quanto cada característica pesou (idade, ganho de capital, horas de trabalho…).</p>`,
      },
      { tipo: 'questao', id: 'q57' },
      {
        tipo: 'texto',
        titulo: 'Naive Bayes',
        html: `<p>Baseado no teorema de Bayes, de probabilidade condicional:</p>
<p><code>P(A|B) = P(B|A) × P(A) / P(B)</code></p>
<p>É <b>naïve</b> (ingênuo) porque supõe as características <b>independentes</b>. Com isso pede <b>poucos dados</b>, ótimo para classificar texto, como e-mail em spam. Com muitos dados, outros modelos (como árvores) também servem.</p>`,
      },
      { tipo: 'questao', id: 'q58' },
      {
        tipo: 'texto',
        titulo: 'Reduzir dimensões: PCA e LDA',
        html: `<p>Dimensão é uma variável analisada. Reduzir deixa o modelo mais simples.</p>
<div class="grade"><div><b>PCA</b> (componentes principais)<br><b>Não supervisionado</b>, o mais comum: acha as direções de maior variabilidade (pela matriz de covariância).</div><div><b>LDA</b> (discriminante linear)<br><b>Supervisionado</b>: busca as direções que melhor separam as classes.</div></div>
<div class="rola"><table><tr><th>Método</th><th>Costuma falhar quando…</th></tr><tr><td>PCA</td><td>a direção de maior variação não é a que separa as classes</td></tr><tr><td>LDA</td><td>a fronteira entre as classes é muito curva (não linear) ou há pouquíssimos rótulos</td></tr></table></div>`,
      },
      { tipo: 'lab', lab: 'pcalda' },
      { tipo: 'questao', id: 'q59' },
      {
        tipo: 'texto',
        titulo: 'K-means',
        html: `<ul class="fluxo"><li>1. Escolher <b>K</b></li><li>2. Posicionar os <b>centros</b></li><li>3. Ligar cada ponto ao <b>mais próximo</b></li><li>4. <b>Recalcular</b> pela média</li><li>5. Repetir até <b>convergir</b></li></ul>
<p>É não supervisionado e <b>particional</b>. Os centros iniciais mudam o resultado, por isso uma análise exploratória ajuda a escolher. Medidas de qualidade: <b>silhueta</b> e <b>WCSS</b>.</p>
<p>Cada <b>centroide</b> é a média do grupo, e o algoritmo tenta diminuir a <b>soma dos quadrados das distâncias</b> até ele.</p>
<div class="caixa cuidado"><b>Pontos fracos</b><br>É sensível à posição inicial, a ruído e a outliers. Um K mal escolhido leva a sobreajuste (grupos demais) ou subajuste (grupos de menos).</div>`,
      },
      { tipo: 'lab', lab: 'kmeans' },
      { tipo: 'questao', id: 'q60' },
      {
        tipo: 'texto',
        titulo: 'Regressão linear',
        html: `<p>Prever uma variável <b>dependente</b> (Y) a partir de uma ou mais <b>independentes</b>. Uma só: regressão simples (<code>y = ax + b</code>, ou <code>+ e</code> quando se escreve o erro). Várias: múltipla.</p>
<p><b>Determinístico</b>: regras explícitas, mesma entrada e mesma saída. <b>Estocástico</b>: inclui aleatoriedade. O erro de cada ponto é a distância até a reta.</p>
<p>Exemplo de regressão múltipla: prever o preço do tomate pela gasolina, pelo clima, pela mão de obra e pelos impostos. O erro aleatório não fica variando a cada vez que a reta é aplicada.</p>`,
      },
      { tipo: 'lab', lab: 'regressao' },
      { tipo: 'questao', id: 'q61' },
      {
        tipo: 'texto',
        titulo: 'Séries temporais',
        html: `<p>Têm <b>ciclos e sazonalidade</b>. Use modelos <b>autorregressivos</b>, de <b>média móvel</b> ou <b>ARIMA</b>. Uma regressão até pode ser adaptada (com penalidades), mas o indicado são esses.</p>
<div class="caixa analogia"><b>No fisco</b><br>Estima-se a receita de uma empresa pelo histórico de consumo de energia. Se o declarado fica abaixo da margem de segurança, surge um alerta para verificar.</div>`,
      },
      { tipo: 'lab', lab: 'sazonal' },
      { tipo: 'questao', id: 'q62' },
      {
        tipo: 'teste',
        itens: [
          { texto: 'No boosting, os modelos são treinados de forma independente e paralela.', certo: false, porque: 'São sequenciais. Paralelo é o bagging.' },
          { texto: 'O LDA usa os rótulos das classes.', certo: true, porque: 'É redução de dimensionalidade supervisionada.' },
          { texto: 'No aprendizado por reforço, o agente busca maximizar o retorno.', certo: true, porque: 'Aprende com recompensas e punições.' },
          { texto: 'Na classificação, os grupos surgem sem significado definido de antemão.', certo: false, porque: 'Isso é agrupamento. Na classificação, as classes já existem.' },
        ],
      },
      { tipo: 'resumo', itens: ['Supervisionado com rótulo; não supervisionado sem.', 'Floresta = bagging (paralelo); boosting é sequencial.', 'Naive Bayes: supervisionado, bom com poucos dados.', 'PCA não supervisionado, LDA supervisionado.'] },
    ],
    pegadinhas: ['“Clusterização depende de rótulos.”', '“Árvore é menos transparente que rede profunda.”', '“Regressão linear serve para qualquer dado.”', '“Naive Bayes é não supervisionado.”'],
    cartoes: [
      ['K-means: com ou sem rótulo?', 'Sem: é não supervisionado.'],
      ['Floresta aleatória usa o quê?', 'Bagging: árvores em paralelo com reamostragem.'],
      ['Boosting?', 'Modelos em sequência, corrigindo os erros anteriores.'],
      ['PCA x LDA?', 'PCA não supervisionado; LDA supervisionado.'],
      ['Por que o Bayes é “ingênuo”?', 'Supõe as características independentes.'],
      ['Série com sazonalidade pede o quê?', 'AR, média móvel ou ARIMA, não uma reta.'],
      ['Mais complexidade, o que acontece com a interpretabilidade?', 'Diminui.'],
    ],
  },

  {
    id: 'redes',
    num: 10,
    area: 'ia',
    titulo: 'Redes neurais',
    curto: 'Redes neurais',
    icone: '🧠',
    minutos: 20,
    em30s: 'Profunda = várias camadas ocultas. CNN convolui e reduz (pooling). GAN são duas redes rivais. Difusão: o treino adiciona ruído e depois aprende a tirar.',
    passos: [
      {
        tipo: 'texto',
        titulo: 'As camadas',
        html: `<ul class="fluxo"><li><b>Entrada</b><br>converte os dados em números (escalares, matrizes, tensores)</li><li><b>Ocultas</b><br>processam; cada uma extrai algo mais abstrato</li><li><b>Saída</b><br>faz a tarefa: classificar, prever um número…</li></ul>
<p>Exemplo: para avaliar um imóvel entram área, quartos, banheiros, vagas, idade e elevador, tudo como número.</p>`,
      },
      { tipo: 'lab', lab: 'imovel' },
      { tipo: 'lab', lab: 'neuronio' },
      { tipo: 'questao', id: 'q63' },
      {
        tipo: 'texto',
        titulo: 'Funções de ativação',
        html: `<p>O neurônio soma as entradas, cada uma com seu <b>peso</b>, mais o viés. A <b>função de ativação</b> decide o que segue adiante: se ele “liga” ou “desliga”.</p>
<div class="rola"><table><tr><th>Função</th><th>Saída</th></tr><tr><td><b>Degrau</b></td><td>0 ou 1, conforme passa ou não de um limiar</td></tr><tr><td><b>Sinal</b></td><td>−1, 0 ou 1</td></tr><tr><td><b>Sigmoide</b></td><td>entre 0 e 1, em forma de S</td></tr><tr><td><b>TanH</b></td><td>entre −1 e 1, também em S</td></tr><tr><td><b>ReLU</b></td><td>zero se negativo; se positivo, o próprio valor</td></tr><tr><td><b>Softplus</b></td><td>parecida com a ReLU, mas sem a quina</td></tr></table></div>`,
      },
      { tipo: 'lab', lab: 'ativacao' },
      {
        tipo: 'texto',
        titulo: 'O que torna uma rede profunda',
        html: `<p>Várias <b>camadas ocultas</b> (não há número fixo; fala-se em mais de duas ou três). O que isso traz é a capacidade de <b>extrair características sozinha</b>, cada vez mais refinadas. O preço: mais dados, mais processamento e mais complexidade.</p>
<p>Numa foto de carro, cada camada vai um passo além:</p>
<ul class="fluxo"><li><b>Pixels</b></li><li><b>Bordas</b></li><li><b>Partes</b> (rodas, vidros)</li><li><b>Objeto</b> inteiro</li><li><b>Resposta</b>: “carro”</li></ul>`,
      },
      { tipo: 'questao', id: 'q64' },
      { tipo: 'questao', id: 'q65' },
      {
        tipo: 'texto',
        titulo: 'Três famílias que geram imagens',
        html: `<div class="grade"><div><b>GAN</b>Duas redes rivais: uma cria, a outra tenta pegar a falsificação.</div><div><b>VAE</b> (autoencoder variacional)<br>O <b>encoder</b> comprime a imagem numa representação no <b>espaço latente</b>; o <b>decoder</b> reconstrói a imagem a partir dela.</div><div><b>Difusão</b>Aprende a limpar o ruído até surgir a imagem.</div></div>`,
      },
      {
        tipo: 'texto',
        titulo: 'GAN: falsário contra perito',
        html: `<div class="grade"><div><b>Gerador</b>Cria dados falsos tentando parecer reais.</div><div><b>Discriminador</b>Recebe falsos e verdadeiros e tenta separar.</div></div>
<p>Cada um tem sua <b>função de perda</b>. À medida que competem, os dois melhoram. A mesma ideia ajuda a <b>detectar imagens geradas</b> por IA.</p>`,
      },
      { tipo: 'lab', lab: 'gan' },
      { tipo: 'questao', id: 'q66' },
      {
        tipo: 'texto',
        titulo: 'Convolução e pooling',
        html: `<p>A CNN trabalha com dados em <b>grade</b> (imagens). Duas camadas centrais:</p>
<div class="grade"><div><b>Convolução</b>Um filtro (<i>kernel</i>) desliza pela imagem, multiplica e soma, e extrai características. O <b>stride</b> é o passo.</div><div><b>Pooling</b>Reduz o tamanho. No max pooling fica o maior valor de cada janela.</div></div>
<p>Passo menor extrai mais informação; passo maior pode perder. A rede repete os pares <b>convolução → pooling</b> e a cada volta extrai traços mais refinados. Ao final, o resultado é <b>achatado</b> numa lista de números (<i>flatten</i>) e camadas totalmente conectadas fazem a classificação.</p>`,
      },
      { tipo: 'lab', lab: 'cnn-etapas' },
      { tipo: 'lab', lab: 'janela' },
      { tipo: 'lab', lab: 'convolucao' },
      { tipo: 'questao', id: 'q67' },
      { tipo: 'questao', id: 'q68' },
      {
        tipo: 'texto',
        titulo: 'Modelos de difusão',
        html: `<div class="rola"><table><tr><th>Momento</th><th>Adiciona ruído (forward)</th><th>Remove ruído (reverse)</th></tr><tr><td>Treinamento</td><td>sim</td><td>sim (aprende a reverter)</td></tr><tr><td>Inferência (gerar)</td><td>não</td><td><b>sim, só isso</b></td></tr></table></div>
<p>No treino, a imagem vira ruído (distribuição gaussiana) e o modelo aprende o caminho de volta. Ao gerar, parte de ruído aleatório e vai limpando. É um tipo de gerador de imagens; os baseados em modelos de linguagem vêm tomando espaço.</p>`,
      },
      { tipo: 'lab', lab: 'difusao' },
      {
        tipo: 'teste',
        itens: [
          { texto: 'Gerador e discriminador de uma GAN minimizam a mesma função de perda cooperando.', certo: false, porque: 'São adversários.' },
          { texto: 'No max pooling, de cada janela sobra o maior valor.', certo: true, porque: 'É a redução de dimensionalidade espacial.' },
          { texto: 'Na inferência de um modelo de difusão há a etapa de adicionar ruído à imagem original.', certo: false, porque: 'Gera-se a partir de ruído aleatório, só removendo.' },
          { texto: 'Deep learning dispensa a limpeza dos dados.', certo: false, porque: 'Lixo entra, lixo sai.' },
        ],
      },
      { tipo: 'resumo', itens: ['Entrada, ocultas, saída.', 'Mais camadas não é sempre melhor.', 'CNN: convolução extrai, pooling reduz.', 'GAN compete; difusão treina adicionando e gera removendo ruído.'] },
    ],
    pegadinhas: ['“Aumentar camadas sempre melhora.”', '“GAN coopera.”', '“Difusão: no treino remove e depois adiciona.” É o contrário.', '“Deep learning resolve dado ruim automaticamente.”'],
    cartoes: [
      ['O que caracteriza uma rede profunda?', 'Múltiplas camadas ocultas.'],
      ['O que faz o pooling?', 'Reduz a dimensão espacial das representações.'],
      ['O que é stride?', 'O passo com que o filtro desliza.'],
      ['As duas redes de uma GAN?', 'Gerador e discriminador, adversários.'],
      ['Ordem no treino da difusão?', 'Adiciona ruído, depois aprende a remover.'],
      ['GIGO?', 'Entrada ruim gera saída ruim.'],
      ['O que a ReLU faz com um valor negativo?', 'Transforma em zero.'],
      ['VAE: o que fazem encoder e decoder?', 'Um comprime no espaço latente; o outro reconstrói.'],
    ],
  },
];
