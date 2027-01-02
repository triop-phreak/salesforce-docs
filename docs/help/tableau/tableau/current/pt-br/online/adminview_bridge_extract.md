---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0f5099b18fdfc4216ca0189c7b06aaf0b23ca7eb894047d9920b9dfff41389ea
title: Extrações do Bridge
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/online/adminview_bridge_extract.md
canonical_url: https://help.tableau.com/current/online/pt-br/adminview_bridge_extract.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c152597991a236b1ea398e56456baaa2761a30683421d6d35cac77234de690c3
description: Use the Bridge Extracts view to monitor 30 days of extract refresh activity by Tableau Bridge clients.
products:
  - Tableau Cloud
---
[Pular para o conteúdo principal](#main-content)

# Extrações do Bridge

A exibição administrativa Extrações do Bridge captura atividades de atualizações de 30 dias executadas pelo Tableau Bridge.

![Um gráfico de linhas exibe as atualizações de extração ao longo do tempo, acompanhado por um segundo gráfico que descreve o número de falhas de extração por motivo.](/tableau/current/pt-br/online/pt-br/Img/adminview_bridge_extracts.png)

Essa exibição de administrador pré-criada pode ajudar a responder às seguintes dúvidas que o administrador do site pode ter sobre atualizações executadas por um ou todos os clientes do Bridge registrados no site:

- **Índice de erro:** com que frequência as atualizações são bem-sucedidas ou falham? Se as atualizações estão falhando, qual o motivo?
- **Solicitações feitas:** quantas atualizações estão agendadas?
- **Tempo decorrido:** qual a duração das atualizações?
- **Saturação:** o quão ocupado está cada cliente?

É possível filtrar a exibição pelo nome do cliente, a data de criação da fonte de dados de extração, o nome da fonte de dados de extração e a duração da atualização.

### Observações sobre esta exibição

- Caso não veja nenhum dado na exibição de administrador, verifique se existe um cliente do Bridge associado ao seu site. Como alternativa, altere o valor do filtro "Extração criada" no canto superior direito da exibição.
- Se você não vir os dados baseados em duração esperados na exibição, desmarque a opção "Avg. Duração da atualização (segundos)" clicando no ícone Mostrar todos os valores (![Um ícone de filtro com uma marca X vermelha.](/tableau/current/pt-br/online/pt-br/Img/adminview_show_all_values.png)).
- Na tabela "Falhas comuns de atualização de extração", passe o mouse sobre cada barra para ver o erro e seus detalhes. Se houver mais de uma fonte de dados associada ao erro, será exibido um asterisco (\*).
- Em alguns casos, os dados sobre a exibição _Tarefas do Bridge para extrações_ estão ausentes ou incompletos. Isso ocorre porque a exibição não inclui determinados trabalhos, como trabalhos cancelados ou com falha. Use _Tarefas em segundo plano para extrações_ para visualizar tarefas específicas da extração.