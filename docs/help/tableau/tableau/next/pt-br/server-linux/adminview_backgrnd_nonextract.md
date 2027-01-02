---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d2ba63b9cc7efe473d8740225b671f026cde790812ecaf509e4e5c98c1791b47
title: Tarefas em segundo plano para não extrações
collection: tableau
version: next
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/next/pt-br/server-linux/adminview_backgrnd_nonextract.md
canonical_url: https://help.tableau.com/v0.0/server-linux/pt-br/adminview_backgrnd_nonextract.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6b2d23971873dab367e67884255beb9ce7987b98402706577dd3a2d87956fc6e
description: Use the Background Tasks for Non-Extracts admin view to monitor server jobs that are not related to standard extract refreshes.
---
[Pular para o conteúdo principal](#main-content)

# Tarefas em segundo plano para não extrações

A exibição Tarefas de segundo plano para não extrações exibe tarefas executadas pelo servidor que não estão relacionadas à atualização de extrações. Por exemplo, conexões de OAuth editadas, notificações de assinatura etc.

![Um gráfico de séries temporais exibe a contagem de tarefas em segundo plano concluídas e abortadas nas últimas 24 horas, enquanto uma tabela abrangente detalha cada tarefa e sua frequência de execução.](/tableau/next/pt-br/server-linux/pt-br/Img/adminview_nonextract.png)

Uma tabela lista as tarefas executadas no intervalo de tempo especificado. Clique em Êxito ou Erro para filtrar a tabela com base no status. Selecione uma tarefa específica na tabela Quantas tarefas foram bem-sucedidas ou falharam neste site para atualizar o gráfico Quais tarefas de segundo plano foram executadas neste site para a tarefa selecionada.

As tarefas podem ter um status de conclusão bem-sucedida ou de erro. Para obter detalhes sobre a tarefa, use o mouse para passar o cursor sobre o ícone de êxito ou de erro.

<table class="table--plain"><thead><tr class="Head-Header1"><th>Ícone</th><th>Descrição</th></tr></thead><tbody><tr class="Body-Body1"><td><img src="https://help.tableau.com/v0.0/server-linux/pt-br/Img/icon_adminview_error.png" alt="Ícone de erro de exibição do administrador."></td><td><b>Erro</b>: o servidor não pôde concluir a tarefa.</td></tr><tr class="Body-Body1"><td><img src="https://help.tableau.com/v0.0/server-linux/pt-br/Img/icon_adminview_success.png" alt="Ícone de sucesso de exibição do administrador."></td><td><b>Êxito</b>: o servidor concluiu a tarefa.</td></tr></tbody></table>

Os detalhes que você pode ver sobre a tarefa são a ID, o status, a prioridade, e quando foi criada, iniciada e concluída. Além disso, você pode ver o tempo de execução: o tempo total de execução do trabalho em segundo plano, que inclui o tempo de execução do trabalho e a sobrecarga do trabalho em segundo plano, como inicialização e limpeza. Veja também em qual processador em segundo plano o trabalho está sendo executado.

## Outros artigos nesta seção