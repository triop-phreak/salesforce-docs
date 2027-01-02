---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 596295edf2c34e24f9ebca850ba345ba822c18f0c6f9f9af960d108ae54c3dbd
title: Tarefas em segundo plano para não extrações
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server/adminview_backgrnd_nonextract.md
canonical_url: https://help.tableau.com/current/server/pt-br/adminview_backgrnd_nonextract.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 53e71b3ef6d7f730d4bb649f8ff2227f877d171c5cbf621d45333a9f7190b595
description: Use the Background Tasks for Non-Extracts admin view to monitor server jobs that are not related to standard extract refreshes.
---
[Pular para o conteúdo principal](#main-content)

# Tarefas em segundo plano para não extrações

A exibição Tarefas de segundo plano para não extrações exibe tarefas executadas pelo servidor que não estão relacionadas à atualização de extrações. Por exemplo, conexões de OAuth editadas, notificações de assinatura etc.

![Um gráfico de séries temporais exibe a contagem de tarefas em segundo plano concluídas e abortadas nas últimas 24 horas, enquanto uma tabela abrangente detalha cada tarefa e sua frequência de execução.](/tableau/current/pt-br/server/pt-br/Img/adminview_nonextract.png)

Uma tabela lista as tarefas executadas no intervalo de tempo especificado. Clique em Êxito ou Erro para filtrar a tabela com base no status. Selecione uma tarefa específica na tabela Quantas tarefas foram bem-sucedidas ou falharam neste site para atualizar o gráfico Quais tarefas de segundo plano foram executadas neste site para a tarefa selecionada.

As tarefas podem ter um status de conclusão bem-sucedida ou de erro. Para obter detalhes sobre a tarefa, use o mouse para passar o cursor sobre o ícone de êxito ou de erro.

<table class="table--plain"><thead><tr class="Head-Header1"><th>Ícone</th><th>Descrição</th></tr></thead><tbody><tr class="Body-Body1"><td><img src="https://help.tableau.com/current/server/pt-br/Img/icon_adminview_error.png" alt="Ícone de erro de exibição do administrador."></td><td><b>Erro</b>: o servidor não pôde concluir a tarefa.</td></tr><tr class="Body-Body1"><td><img src="https://help.tableau.com/current/server/pt-br/Img/icon_adminview_success.png" alt="Ícone de sucesso de exibição do administrador."></td><td><b>Êxito</b>: o servidor concluiu a tarefa.</td></tr></tbody></table>

Os detalhes que você pode ver sobre a tarefa são a ID, o status, a prioridade, e quando foi criada, iniciada e concluída. Além disso, você pode ver o tempo de execução: o tempo total de execução do trabalho em segundo plano, que inclui o tempo de execução do trabalho e a sobrecarga do trabalho em segundo plano, como inicialização e limpeza. Veja também em qual processador em segundo plano o trabalho está sendo executado.

## Outros artigos nesta seção