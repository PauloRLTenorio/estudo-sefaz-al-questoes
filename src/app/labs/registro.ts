import { Type } from '@angular/core';
import { LabCrisp, LabAssociacao } from './mineracao';
import { LabPipeline, LabRepositorios, LabVs } from './dados';
import { LabApi, LabParadigmas, LabRag, LabTokens } from './ia';
import { LabIntegridade } from './integridade';
import { LabKmeans } from './kmeans';
import { LabDiscretizacao, LabEscala, LabRegressao } from './metricas';
import { LabNormalizacao } from './normalizacao';
import { LabAtencao, LabAtivacao, LabDifusao, LabNeuronio } from './redes';
import { LabSqlGrupos, LabTransacao } from './sql';
import { LabFloresta } from './supervisionado';
import { LabAnomalia, LabAtributos, LabEscalar, LabExclusao, LabNiveis } from './interativos-dados';
import { LabArvore, LabContexto, LabEmbeddings, LabPcaLda, LabShot } from './interativos-ia';
import { LabCnnEtapas, LabGan, LabImovel, LabJanela } from './interativos-redes';
import { LabChaining, LabCheck, LabConvolucao, LabCrossJoin, LabMedalhao, LabSazonal } from './novos';

export interface Lab {
  id: string;
  aula: string;
  icone: string;
  titulo: string;
  faca: string;
  observe: string;
  comp: Type<unknown>;
  nova?: boolean;
}

export const LABS: Lab[] = [
  { id: 'niveis', aula: 'modelagem', icone: '🪜', titulo: 'O mesmo dado em três níveis', faca: 'Passe do conceitual ao físico.', observe: 'Quando aparecem o paradigma e o SGBD.', comp: LabNiveis, nova: true },
  { id: 'atributos', aula: 'modelagem', icone: '✂️', titulo: 'Composto ou multivalorado?', faca: 'Toque nos dois botões.', observe: 'Um vira colunas; o outro vira linhas.', comp: LabAtributos, nova: true },
  { id: 'integridade', aula: 'relacional', icone: '🔑', titulo: 'O banco aceita ou rejeita?', faca: 'Tente inserir cada contrato.', observe: 'Qual regra barra cada caso, e por que o NULL passa na chave estrangeira.', comp: LabIntegridade },
  { id: 'normalizacao', aula: 'normalizacao', icone: '🧩', titulo: 'Normalize passo a passo', faca: 'Avance da bagunça até a 3FN.', observe: 'Quantas linhas precisam mudar quando um nome muda, em cada forma.', comp: LabNormalizacao },
  { id: 'sql-grupos', aula: 'sql', icone: '🗂️', titulo: 'Em qual gaveta fica o comando?', faca: 'Classifique cada comando.', observe: 'TRUNCATE e SELECT são os que mais confundem.', comp: LabSqlGrupos },
  { id: 'crossjoin', aula: 'sql', icone: '✖️', titulo: 'CROSS JOIN multiplica', faca: 'Mude o tamanho das tabelas.', observe: 'O resultado é sempre linhas de A × linhas de B.', comp: LabCrossJoin },
  { id: 'check', aula: 'sql', icone: '🚧', titulo: 'O CHECK deixa o NULL passar?', faca: 'Insira 19, 17 e NULL; depois adicione NOT NULL.', observe: 'Só o resultado FALSE é barrado pelo CHECK.', comp: LabCheck },
  { id: 'transacao', aula: 'sql', icone: '↩️', titulo: 'Apague sem medo (com ROLLBACK)', faca: 'Dê BEGIN, rode um DELETE sem WHERE e depois ROLLBACK.', observe: 'A diferença entre fazer isso com e sem transação aberta.', comp: LabTransacao },
  { id: 'exclusao', aula: 'relacional', icone: '🧨', titulo: 'Apagar quem tem filhos', faca: 'Troque a regra e apague a cliente.', observe: 'O destino dos pedidos em cada regra.', comp: LabExclusao, nova: true },
  { id: 'vs', aula: 'bigdata', icone: '🌊', titulo: 'Qual V é esse?', faca: 'Ligue cada situação a um V.', observe: 'Veracidade, valor e viscosidade.', comp: LabVs },
  { id: 'escalar', aula: 'bigdata', icone: '🖥️', titulo: 'Crescer para cima ou para o lado', faca: 'Aumente o volume e derrube uma máquina.', observe: 'O teto da vertical e o que sobra em cada uma.', comp: LabEscalar, nova: true },
  { id: 'pipeline', aula: 'bigdata', icone: '🚚', titulo: 'ETL x ELT em movimento', faca: 'Escolha um e rode a carga.', observe: 'Em que momento o CPF é mascarado.', comp: LabPipeline },
  { id: 'repositorios', aula: 'bigdata', icone: '🏛️', titulo: 'Onde esse dado pode morar?', faca: 'Escolha um tipo de dado.', observe: 'Só um dos três repositórios é exigente na entrada.', comp: LabRepositorios },
  { id: 'medalhao', aula: 'bigdata', icone: '🏅', titulo: 'Bronze, prata e ouro', faca: 'Leve as notas camada por camada.', observe: 'Onde a repetida some e onde o dado vira informação de negócio.', comp: LabMedalhao },
  { id: 'escala', aula: 'mineracao', icone: '📏', titulo: 'O que um outlier faz com a escala', faca: 'Puxe o último valor até 400.', observe: 'Qual escala mantém os valores normais separados.', comp: LabEscala },
  { id: 'discretizacao', aula: 'mineracao', icone: '🪣', titulo: 'Discretize as idades', faca: 'Troque o método e o número de faixas.', observe: 'Largura fixa pode deixar faixas quase vazias; frequência fixa não.', comp: LabDiscretizacao },
  { id: 'associacao', aula: 'mineracao', icone: '🛒', titulo: 'Suporte e confiança no supermercado', faca: 'Monte a regra "quem comprou X também levou Y".', observe: 'O denominador muda: 10 no suporte, só as compras com X na confiança.', comp: LabAssociacao },
  { id: 'anomalia', aula: 'mineracao', icone: '🚨', titulo: 'Fora do normal de quê?', faca: 'Mude o valor de um mês.', observe: 'O mesmo número pode ser normal num mês e estranho em outro.', comp: LabAnomalia, nova: true },
  { id: 'crispdm', aula: 'mineracao', icone: '🔄', titulo: 'O ciclo CRISP-DM', faca: 'Toque nas etapas e faça a avaliação reprovar.', observe: 'Para onde o projeto volta quando algo falha.', comp: LabCrisp },
  { id: 'contexto', aula: 'generativa', icone: '🪟', titulo: 'O que cabe na janela de contexto', faca: 'Continue a conversa e mude o tamanho da janela.', observe: 'Quando o modelo deixa de ver o começo.', comp: LabContexto, nova: true },
  { id: 'tokens', aula: 'generativa', icone: '🔤', titulo: 'Gere a resposta token por token', faca: 'Escolha o próximo token (ou o mais provável).', observe: 'O que acontece se um token pouco provável e errado for escolhido.', comp: LabTokens },
  { id: 'api', aula: 'generativa', icone: '🔌', titulo: 'Como a resposta volta pela API', faca: 'Compare as três formas.', observe: 'Quem toma a iniciativa de entregar o resultado.', comp: LabApi },
  { id: 'atencao', aula: 'generativa', icone: '👀', titulo: 'Para onde a atenção olha', faca: 'Toque numa palavra e troque de cabeça.', observe: 'Cada cabeça liga a palavra a coisas diferentes.', comp: LabAtencao },
  { id: 'chaining', aula: 'rag', icone: '🔗', titulo: 'O erro desce a corrente', faca: 'Rode as três etapas, com e sem conferência.', observe: 'Uma alucinação no começo contamina o resto.', comp: LabChaining },
  { id: 'shot', aula: 'rag', icone: '🎯', titulo: 'Zero-shot x few-shot', faca: 'Troque o número de exemplos.', observe: 'O formato da resposta.', comp: LabShot, nova: true },
  { id: 'embeddings', aula: 'rag', icone: '🗺️', titulo: 'Perto é parecido', faca: 'Arraste a estrela pelo mapa.', observe: 'Quais trechos são recuperados.', comp: LabEmbeddings, nova: true },
  { id: 'rag', aula: 'rag', icone: '📚', titulo: 'RAG por dentro', faca: 'Pergunte e avance os passos.', observe: 'Os trechos escolhidos são os mais próximos da pergunta no espaço.', comp: LabRag },
  { id: 'paradigmas', aula: 'ml', icone: '🎓', titulo: 'Qual é o paradigma?', faca: 'Classifique cada situação.', observe: 'Procure a pista: há rótulo? há recompensa? há modelo reaproveitado?', comp: LabParadigmas },
  { id: 'arvore', aula: 'ml', icone: '🌿', titulo: 'Siga o caminho da árvore', faca: 'Mude os dados do contribuinte.', observe: 'O caminho é a própria explicação.', comp: LabArvore, nova: true },
  { id: 'floresta', aula: 'ml', icone: '🌳', titulo: 'Floresta que vota x árvores em fila', faca: 'Compare bagging e boosting.', observe: 'Paralelo de um lado, sequência do outro.', comp: LabFloresta },
  { id: 'pcalda', aula: 'ml', icone: '🔭', titulo: 'PCA x LDA: girando o eixo', faca: 'Gire e compare os dois botões.', observe: 'A sombra das cores no eixo.', comp: LabPcaLda, nova: true },
  { id: 'kmeans', aula: 'ml', icone: '🎯', titulo: 'K-means: centroides em movimento', faca: 'Avance passo a passo, troque os centros iniciais, mude o K.', observe: 'Os grupos finais e o erro total podem mudar conforme o começo.', comp: LabKmeans },
  { id: 'regressao', aula: 'ml', icone: '📉', titulo: 'A reta e seus erros', faca: 'Ajuste a reta e crie um ponto fora da curva.', observe: 'MSE e RMSE reagem muito mais ao erro grande que o MAE.', comp: LabRegressao },
  { id: 'sazonal', aula: 'ml', icone: '🌤️', titulo: 'Uma reta contra a sazonalidade', faca: 'Compare a reta com o modelo que tem ciclo.', observe: 'O tamanho das barras de erro.', comp: LabSazonal },
  { id: 'imovel', aula: 'redes', icone: '🏠', titulo: 'Um imóvel atravessando a rede', faca: 'Aperte reproduzir e mude a casa.', observe: 'O que cada camada acrescenta.', comp: LabImovel, nova: true },
  { id: 'neuronio', aula: 'redes', icone: '🧮', titulo: 'Monte um neurônio', faca: 'Mexa em entradas, pesos e viés.', observe: 'Quando o neurônio liga e quando fica desligado.', comp: LabNeuronio },
  { id: 'ativacao', aula: 'redes', icone: '📈', titulo: 'Ligar ou desligar o neurônio', faca: 'Troque a função e arraste a entrada.', observe: 'Até onde vai a saída de cada uma.', comp: LabAtivacao },
  { id: 'gan', aula: 'redes', icone: '🕵️', titulo: 'Falsário contra perito', faca: 'Avance as rodadas.', observe: 'O acerto do perito caindo até 50%.', comp: LabGan, nova: true },
  { id: 'cnn-etapas', aula: 'redes', icone: '🧱', titulo: 'A imagem dentro da CNN', faca: 'Reproduza etapa por etapa.', observe: 'O tamanho encolhe e o número de mapas cresce.', comp: LabCnnEtapas, nova: true },
  { id: 'janela', aula: 'redes', icone: '🔍', titulo: 'A janela que desliza', faca: 'Troque kernel e passo e aperte deslizar.', observe: 'O tamanho do mapa de saída.', comp: LabJanela, nova: true },
  { id: 'convolucao', aula: 'redes', icone: '🔲', titulo: 'Convolução e pooling na mão', faca: 'Avance a janela e depois faça o pooling.', observe: 'A conta de cada posição e como a imagem encolhe.', comp: LabConvolucao },
  { id: 'difusao', aula: 'redes', icone: '🌫️', titulo: 'Difusão: tirar o ruído', faca: 'Suje a imagem, depois troque para gerar.', observe: 'Gerar é o caminho inverso do treino.', comp: LabDifusao },
];

export const LAB = new Map(LABS.map((l) => [l.id, l]));
