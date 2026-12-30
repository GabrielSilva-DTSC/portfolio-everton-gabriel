# Desafio dos R$ 5 — conciliação e contrato do gráfico

## Evidência individual disponível

A revisão local consultou a aba **Everton** da planilha fornecida pelo proprietário. Os valores da coluna de lançamentos foram comparados com o resumo e o acumulado em cache dessa mesma aba. As datas foram lidas do cache local das células. A revisão não abriu outras abas, nem copiou metas, observações textuais, transações ou dados de outras pessoas.

A aba contém 21 registros datados entre 10/11 e 01/12/2026, com um dia ausente no intervalo. A soma da coluna de valores coincide com o resumo e o acumulado final disponíveis. Essa checagem comprova consistência aritmética interna, sem determinar atribuição individual, natureza de receita, liquidação ou custos. A diferença de R$ 2,50 mencionada na triagem anterior não se reproduziu nesses três totais e precisa ser localizada caso se refira a um lançamento ou critério diferente.

Foram separados 11 lançamentos sem anotação como **candidatos** à conciliação. Ausência de anotação não prova propriedade individual. Dez lançamentos com anotação ficaram sem valores na folha de revisão, incluindo casos com indício de partilha ou recebimento a confirmar. O dia sem data ficou marcado como ausente. A saída provisória, fora do Git, contém somente data, referência de célula, estado e o valor candidato da própria aba quando passou pelo filtro, sem texto ou identificação de terceiros.

## Critério para liberar a série

- Everton confirma quais lançamentos são dele, quais estão liquidados, quais são compartilhados e a parcela individual verificável. A confirmação pode usar comprovantes próprios ou uma relação individual conciliada, **sem transferir materiais de outros participantes**.
- Registrar separadamente valores lançados e, apenas se houver fonte adequada, faturamento, recebimentos e custos. Prejuízo, lucro e ROI exigem dados com definições compatíveis. A parcela de capital relatada não é automaticamente a base do ROI.
- Produzir uma linha por data `AAAA-MM-DD` com `amountCents` inteiro assinado, em centavos de real. O valor `0` representa zero confirmado. Uma lacuna de cobertura é `null` ou uma data faltante. Em dias com conciliação parcial, marcar a lacuna e explicitar se o acumulado seguinte cobre apenas dias conciliados. Não gerar acumulado de representatividade total quando houver lacunas materiais.
- Usar apenas a versão conciliada e autorizada em `ejaLaunchRecords`. O conjunto da versão atual permanece vazio. A página pode apresentar o texto do case, o método e o motivo da série indisponível.

## Gráfico

Reutilizar `src/components/home/EjaLaunchChart.astro` na página EJA com um `id` único e os dados de `ejaLaunchRecords`. O componente usa controles nativos de modo e data, distingue zero e lacuna visualmente e em texto, exibe o resultado em uma saída e oferece tabela com legenda, cabeçalhos e datas sem depender de JavaScript. Com série vazia, renderiza a mensagem de indisponibilidade. Usar o nome **valores lançados** até existir uma série com outra definição aprovada.
