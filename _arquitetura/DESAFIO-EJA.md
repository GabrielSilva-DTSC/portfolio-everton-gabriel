# Desafio dos R$ 5

## Fonte e recorte

Everton identificou e autorizou o uso exclusivo da aba **Everton** da planilha de desempenho do desafio. A leitura abriu apenas essa aba. A série usa as datas da coluna A e os valores registrados na coluna C, convertidos para centavos inteiros. A planilha original, as notas e os demais registros permanecem fora do Git.

Entre 10/11 e 01/12/2026 há 22 dias no calendário e 21 linhas datadas na aba. O resumo e o acumulado final da própria aba conferem com a soma da coluna de lançamentos. A diferença de R$ 2,50 mencionada na triagem anterior não aparece entre esses totais. Essa conferência valida a soma dos registros, sem estabelecer liquidação, custos ou parcelas individuais de lançamentos com ressalva.

A série do site soma **R$ 828,59** em **16 dias com valor**, incluindo os zeros explícitos de 15 e 29/11. Em 30/11 não há linha datada. Cinco datas ficam em conciliação:

- **16 e 17/11** apresentam partilha com parcela individual ainda indeterminada.
- **21/11** tem recebimento a confirmar.
- **23/11** tem um valor adicional em anotação cuja relação com o número da coluna de lançamentos não está definida.
- **28/11** tem uma ressalva que impede tratar o registro integral como valor individual inequívoco.

Os valores em conciliação ficam fora da soma exibida. O valor da série descreve lançamentos registrados. Apurar faturamento, recebimentos, custos, lucro ou ROI exige informações adicionais sobre natureza, liquidação e atribuição.

## Contexto relatado por Everton

O capital inicial foi de R$ 5 para seis pessoas. A parte de Everton é a fração exata R$ 5/6, exibida como aproximadamente R$ 0,83. O desafio durou cerca de três semanas. A regra permitia vender produtos e vedava serviços. Everton relata ter trabalhado com doces gourmet, rifas e brindes ligados aos doces. O período documentado para os lançamentos não fixa o início oficial ou o prazo final.

## Gráfico e meta

O gráfico usa `EjaLaunchChart`. O modo Diário exibe os valores lançados em barras. O modo Acumulado usa uma linha com pontos e interrompe o traçado nas lacunas. O acumulado retoma a soma dos valores exibidos a partir do próximo dia com registro. A tabela diferencia zero explícito, dia sem registro e dia em conciliação e funciona sem JavaScript. `ejaLaunchRecords` guarda somente data e valor inteiro em centavos, com `null` reservado para dias em conciliação.

A meta exibida na aba depende de uma referência de equipe. Ainda não há meta individual e datas oficiais confirmadas para a curva de referência. Quando Everton fornecer esses dados, usar a meta individual diretamente, no mesmo eixo temporal do desempenho. Se houver somente meta final, identificar a linha como trajetória linear de referência. Manter metas e números coletivos fora do case.
