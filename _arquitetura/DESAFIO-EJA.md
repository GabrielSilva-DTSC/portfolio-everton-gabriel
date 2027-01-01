# Desafio dos R$ 5

## Fonte e recorte

Everton identificou e autorizou o uso exclusivo da aba **Everton** da planilha de desempenho do desafio. A leitura abriu apenas essa aba. A série usa as datas da coluna A e os valores registrados na coluna C, convertidos para centavos inteiros. A planilha original, as notas e os demais registros permanecem fora do Git.

Entre 10/11 e 01/12/2026 há 22 dias no calendário e 21 linhas datadas na aba. A soma da coluna C é **R$ 1.124,24** e coincide com o resumo da aba e seu acumulado final. A diferença de R$ 2,50 mencionada na triagem anterior não aparece entre esses totais. A série preserva os zeros registrados em 15, 21 e 29/11. Em 30/11 não há lançamento.

A revisão anterior exibia R$ 828,59 porque reteve cinco valores da coluna C, que somam **R$ 295,65**, pelos seguintes motivos:

- **16 e 17/11** foram retidos por ressalvas sobre partilha.
- **21/11** foi retido por haver recebimento a confirmar. A coluna C registra zero e o acumulado fica inalterado.
- **23/11** foi retido por mencionar um segundo valor na observação.
- **28/11** foi retido por uma ressalva na observação.

A revisão atual usa todos os lançamentos da coluna C da aba identificada por Everton. A consulta à própria aba não identificou valor dessa coluna inequivocamente registrado como exclusivo de terceiro. Os cinco valores retornaram à série como lançamentos registrados. Valores mencionados apenas em observações, promessas adicionais e nomes não foram incorporados. Partilhas, valores efetivamente recebidos e custos ficam por apurar para qualquer cálculo de receita, lucro ou ROI.

## Contexto relatado por Everton

O capital inicial foi de R$ 5 para seis pessoas. A parte de Everton é a fração exata R$ 5/6, exibida como aproximadamente R$ 0,83. O desafio durou cerca de três semanas. A regra permitia vender produtos e vedava serviços. Everton relata ter trabalhado com doces gourmet, rifas e brindes ligados aos doces. O período documentado para os lançamentos não fixa o início oficial ou o prazo final.

## Gráfico e meta

O gráfico usa `EjaLaunchChart`. O modo Diário exibe os valores registrados em barras. O modo Acumulado usa uma linha com pontos e interrompe o traçado em 30/11, retomando no próximo dia com registro. A tabela diferencia zero explícito de dia sem registro e funciona sem JavaScript. `ejaLaunchRecords` guarda somente data e valor inteiro em centavos.

A meta exibida na aba depende de uma referência de equipe. Ainda não há meta individual e datas oficiais confirmadas para a curva de referência. Quando Everton fornecer esses dados, usar a meta individual diretamente, no mesmo eixo temporal do desempenho. Se houver somente meta final, identificar a linha como trajetória linear de referência. Manter metas e números coletivos fora do case.
