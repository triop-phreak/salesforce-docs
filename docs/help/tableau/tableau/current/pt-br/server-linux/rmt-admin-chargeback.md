---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 441db4bc0cb0124ae04a7a183e2dae400805b8337b9c715831c1a4c65eb39fd6
title: Relatórios de chargeback
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server-linux/rmt-admin-chargeback.md
canonical_url: https://help.tableau.com/current/server-linux/pt-br/rmt-admin-chargeback.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 474fbab98a6a8f18d5a58bcb7776725e856422858db9973e2937b5af9cf079fc
description: Use chargeback reports to show Tableau usage per project or site in RMT.
products:
  - Tableau Advanced Management
---
[Pular para o conteúdo principal](#main-content)

# Relatórios de chargeback

Os relatórios de chargeback mostram o uso de por projeto ou site e estão disponíveis para usuários permitidos pelo menu _Admin_. O relatório é gerado como uma pasta de trabalho do Tableau usando uma extração gerada, o que permite modificar o relatório ou reutilizar a extração conforme necessário.

A planilha de _Visão geral de chargeback_ mostra uma análise de várias métricas baseadas no site e/ou projeto:

![Visão geral](/tableau/current/pt-br/server-linux/pt-br/Img/rmt-rpts-chgback_overview.png)

Visão geral

Os valores de dólar podem ser personalizados usando o campo de custo total e ajustando os pesos de custo de cada métrica.

Clicar em um projeto ou site navega até um relatório de detalhes personalizado estilo fatura para esse projeto/site:

![Detalhe](/tableau/current/pt-br/server-linux/pt-br/Img/rmt-rpts-chgback_detail.png)

Detalhe

## Segurança

O acesso ao usuário é controlado por meio da função _Gerar relatórios de chargeback_.

## Geração de dados

Os dados do relatório de chargeback são agregados no nível diário, com as seguintes métricas incluídas no conjunto de dados:

| Métrica | Descrição |
| --- | --- |
| Utilização de arquivo extra | O tamanho, em Kilobytes, dos arquivos de extração é coletado uma vez por dia. Para o relatório padrão, isso é simplesmente totalizado no período de tempo para fins de taxa/comparação entre projetos/locais. |
| Duração da consulta de extração | O tempo, em milissegundos, que consulta em relação a arquivos de extração executados, totalizado por dia. |
| Duração da tarefa de atualização de extração | O tempo, em milissegundos, que as tarefas em segundo plano da atualização de extração foram executadas, totalizado por dia. |
| Duração da consulta | O tempo, em milissegundos, de execução das consultas, totalizado por dia. Isso inclui consultas de extração e não extração. |
| Visualizar duração da solicitação | O tempo, em milissegundos, que solicita a renderização de exibições executadas, totalizado por dia. Isso inclui a duração de quaisquer consultas de dados que bloquearam a renderização da exibição. |

### Quem pode fazer isso

O administrador do Resource Monitoring Tool ou um usuário do Resource Monitoring Tool com função **Gerente de servidor/ambiente**.