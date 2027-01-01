# Desafio dos R$ 5

## Fonte e recorte

Everton identificou e autorizou os dados da própria aba da planilha de desempenho do desafio. A versão integrada enviada por ele confirma os 21 pares de data e valor da fonte anterior. As colunas A e C da aba **Everton** fornecem as datas e os lançamentos. As colunas D e H fornecem a meta diária individual e o respectivo acumulado. O site usa valores inteiros em centavos.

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

O gráfico usa `EjaLaunchChart`. O modo inicial Acumulado compara duas linhas na mesma escala em reais. O modo Diário exibe os lançamentos em barras. A tabela diferencia zero explícito de dia sem registro e funciona sem JavaScript.

Na aba Everton, `D13:D33` aplica **R$ 50,00 de meta individual** a cada uma das 21 linhas. `C6 = SUM(D13:D33)` registra o total de **R$ 1.050,00**. A coluna H acumula a meta nas linhas com valor numérico na coluna C, inclusive zero. Na primeira linha, a fórmula é `IF(ISNUMBER(C13),SUM($D$13:D13),"")`. O último ponto da meta está em H33.

O período da planilha vai de **10/11 a 01/12/2026**. As duas linhas deixam 30/11 em branco, pois essa data está no calendário sem linha individual. A meta acumula R$ 1.000,00 em 29/11 e R$ 1.050,00 em 01/12. O desempenho registrado nas mesmas datas é de R$ 995,24 e R$ 1.124,24. A documentação usa “período da planilha” para identificar o intervalo.
