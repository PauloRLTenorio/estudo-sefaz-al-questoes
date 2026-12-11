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
import { LabChaining, LabCheck, LabConvolucao, LabCrossJoin, LabMedalhao, LabSazonal } from './novos';

export interface Lab {
  id: string;
  aula: string;
  icone: string;
  titulo: string;
  faca: string;
  observe: string;
  comp: Type<unknown>;
}

export const LABS: Lab[] = [
  { id: 'integridade', aula: 'relacional', icone: '🔑', titulo: 'O banco aceita ou rejeita?', faca: 'Tente inserir cada contrato.', observe: 'Qual regra barra cada caso, e por que o NULL passa na chave estrangeira.', comp: LabIntegridade },
  { id: 'normalizacao', aula: 'normalizacao', icone: '🧩', titulo: 'Normalize passo a passo', faca: 'Avance da bagunça até a 3FN.', observe: 'Quantas linhas precisam mudar quando um nome muda, em cada forma.', comp: LabNormalizacao },
  { id: 'sql-grupos', aula: 'sql', icone: '🗂️', titulo: 'Em qual gaveta fica o comando?', faca: 'Classifique cada comando.', observe: 'TRUNCATE e SELECT são os que mais confundem.', comp: LabSqlGrupos },
  { id: 'crossjoin', aula: 'sql', icone: '✖️', titulo: 'CROSS JOIN multiplica', faca: 'Mude o tamanho das tabelas.', observe: 'O resultado é sempre linhas de A × linhas de B.', comp: LabCrossJoin },
  { id: 'check', aula: 'sql', icone: '🚧', titulo: 'O CHECK deixa o NULL passar?', faca: 'Insira 19, 17 e NULL; depois adicione NOT NULL.', observe: 'Só o resultado FALSE é barrado pelo CHECK.', comp: LabCheck },
  { id: 'transacao', aula: 'sql', icone: '↩️', titulo: 'Apague sem medo (com ROLLBACK)', faca: 'Dê BEGIN, rode um DELETE sem WHERE e depois ROLLBACK.', observe: 'A diferença entre fazer isso com e sem transação aberta.', comp: LabTransacao },
  { id: 'vs', aula: 'bigdata', icone: '🌊', titulo: 'Qual V é esse?', faca: 'Ligue cada situação a um V.', observe: 'Veracidade, valor e viscosidade.', comp: LabVs },
  { id: 'pipeline', aula: 'bigdata', icone: '🚚', titulo: 'ETL x ELT em movimento', faca: 'Escolha um e rode a carga.', observe: 'Em que momento o CPF é mascarado.', comp: LabPipeline },
  { id: 'repositorios', aula: 'bigdata', icone: '🏛️', titulo: 'Onde esse dado pode morar?', faca: 'Escolha um tipo de dado.', observe: 'Só um dos três repositórios é exigente na entrada.', comp: LabRepositorios },
  { id: 'medalhao', aula: 'bigdata', icone: '🏅', titulo: 'Bronze, prata e ouro', faca: 'Leve as notas camada por camada.', observe: 'Onde a repetida some e onde o dado vira informação de negócio.', comp: LabMedalhao },
  { id: 'escala', aula: 'mineracao', icone: '📏', titulo: 'O que um outlier faz com a escala', faca: 'Puxe o último valor até 400.', observe: 'Qual escala mantém os valores normais separados.', comp: LabEscala },
  { id: 'discretizacao', aula: 'mineracao', icone: '🪣', titulo: 'Discretize as idades', faca: 'Troque o método e o número de faixas.', observe: 'Largura fixa pode deixar faixas quase vazias; frequência fixa não.', comp: LabDiscretizacao },
  { id: 'associacao', aula: 'mineracao', icone: '🛒', titulo: 'Suporte e confiança no supermercado', faca: 'Monte a regra "quem comprou X também levou Y".', observe: 'O denominador muda: 10 no suporte, só as compras com X na confiança.', comp: LabAssociacao },
  { id: 'crispdm', aula: 'mineracao', icone: '🔄', titulo: 'O ciclo CRISP-DM', faca: 'Toque nas etapas e faça a avaliação reprovar.', observe: 'Para onde o projeto volta quando algo falha.', comp: LabCrisp },
  { id: 'tokens', aula: 'generativa', icone: '🔤', titulo: 'Gere a resposta token por token', faca: 'Escolha o próximo token (ou o mais provável).', observe: 'O que acontece se um token pouco provável e errado for escolhido.', comp: LabTokens },
  { id: 'api', aula: 'generativa', icone: '🔌', titulo: 'Como a resposta volta pela API', faca: 'Compare as três formas.', observe: 'Quem toma a iniciativa de entregar o resultado.', comp: LabApi },
  { id: 'atencao', aula: 'generativa', icone: '👀', titulo: 'Para onde a atenção olha', faca: 'Toque numa palavra e troque de cabeça.', observe: 'Cada cabeça liga a palavra a coisas diferentes.', comp: LabAtencao },
  { id: 'chaining', aula: 'rag', icone: '🔗', titulo: 'O erro desce a corrente', faca: 'Rode as três etapas, com e sem conferência.', observe: 'Uma alucinação no começo contamina o resto.', comp: LabChaining },
  { id: 'rag', aula: 'rag', icone: '📚', titulo: 'RAG por dentro', faca: 'Pergunte e avance os passos.', observe: 'Os trechos escolhidos são os mais próximos da pergunta no espaço.', comp: LabRag },
  { id: 'paradigmas', aula: 'ml', icone: '🎓', titulo: 'Qual é o paradigma?', faca: 'Classifique cada situação.', observe: 'Procure a pista: há rótulo? há recompensa? há modelo reaproveitado?', comp: LabParadigmas },
  { id: 'floresta', aula: 'ml', icone: '🌳', titulo: 'Floresta que vota x árvores em fila', faca: 'Compare bagging e boosting.', observe: 'Paralelo de um lado, sequência do outro.', comp: LabFloresta },
  { id: 'kmeans', aula: 'ml', icone: '🎯', titulo: 'K-means: centroides em movimento', faca: 'Avance passo a passo, troque os centros iniciais, mude o K.', observe: 'Os grupos finais e o erro total podem mudar conforme o começo.', comp: LabKmeans },
  { id: 'regressao', aula: 'ml', icone: '📉', titulo: 'A reta e seus erros', faca: 'Ajuste a reta e crie um ponto fora da curva.', observe: 'MSE e RMSE reagem muito mais ao erro grande que o MAE.', comp: LabRegressao },
  { id: 'sazonal', aula: 'ml', icone: '🌤️', titulo: 'Uma reta contra a sazonalidade', faca: 'Compare a reta com o modelo que tem ciclo.', observe: 'O tamanho das barras de erro.', comp: LabSazonal },
  { id: 'neuronio', aula: 'redes', icone: '🧮', titulo: 'Monte um neurônio', faca: 'Mexa em entradas, pesos e viés.', observe: 'Quando o neurônio liga e quando fica desligado.', comp: LabNeuronio },
  { id: 'ativacao', aula: 'redes', icone: '📈', titulo: 'Ligar ou desligar o neurônio', faca: 'Troque a função e arraste a entrada.', observe: 'Até onde vai a saída de cada uma.', comp: LabAtivacao },
  { id: 'convolucao', aula: 'redes', icone: '🔲', titulo: 'Convolução e pooling na mão', faca: 'Avance a janela e depois faça o pooling.', observe: 'A conta de cada posição e como a imagem encolhe.', comp: LabConvolucao },
  { id: 'difusao', aula: 'redes', icone: '🌫️', titulo: 'Difusão: tirar o ruído', faca: 'Adicione ruído e depois gere.', observe: 'Gerar é o caminho inverso do treino.', comp: LabDifusao },
];

export const LAB = new Map(LABS.map((l) => [l.id, l]));
