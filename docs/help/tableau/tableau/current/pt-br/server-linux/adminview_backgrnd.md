---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a6573f786066b2b617ee93133168538b59e05ae5c61d0729c5436295e6ac3d06
title: Tarefas em segundo plano para extrações
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server-linux/adminview_backgrnd.md
canonical_url: https://help.tableau.com/current/server-linux/pt-br/adminview_backgrnd.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5ae2dfbe50ff0fd46f8d13cfa322ab5adbc5c82b4eb8b989dfd2832b8c32497f
description: Use the Background Tasks for Extracts admin view to monitor extract refresh task status and errors.
---
[Pular para o conteúdo principal](#main-content)

# Tarefas em segundo plano para extrações

A exibição Tarefas em segundo plano para extrações mostra as tarefas específicas à extração que são executadas no servidor.

![O gráfico de séries temporais exibe o número de extrações executadas no servidor nos últimos sete dias, enquanto o gráfico de barras ilustra a contagem diária de extrações bem-sucedidas e com falha.](/tableau/current/pt-br/server-linux/pt-br/Img/adminview_extract.png)

## Compreensão da exibição

Para entender melhor essa exibição administrativa pré-criada, observe o seguinte:

- A tabela “Quais extrações são executadas neste servidor” lista as extrações executadas no intervalo de tempo especificado na Linha do tempo.
- É possível clicar em Êxito ou Erro para filtrar a tabela com base no status.
- É possível clicar em uma tarefa específica para atualizar o gráfico “Quanto tempo as extrações demoraram” para a tarefa selecionada.
- A tabela “Quantas extrações foram bem-sucedidas ou falharam” é atualizada para o status (sucesso ou falha) da tarefa, mas a contagem de extrações que foram bem-sucedidas ou falharam não é alterada.

### Status

As tarefas podem ter um status de conclusão bem-sucedida ou de erro.

<table class="table--plain"><thead><tr class="Head-Header1"><th>Ícone</th><th>Descrição</th></tr></thead><tbody><tr class="Body-Body1"><td><img src="https://help.tableau.com/current/server-linux/pt-br/Img/icon_adminview_error.png" alt="Ícone de erro de exibição do administrador."></td><td><b>Erro</b>: o servidor não pôde concluir a tarefa.</td></tr><tr class="Body-Body1"><td><img src="https://help.tableau.com/current/server-linux/pt-br/Img/icon_adminview_success.png" alt="Ícone de sucesso de exibição do administrador."></td><td><b>Êxito</b>: o servidor concluiu a tarefa.</td></tr></tbody></table>

### Consultar detalhes de uma tarefa

Para obter detalhes sobre a tarefa, use o mouse para passar o cursor sobre o ícone de êxito ou de erro.

![Informações sobre o status da extração de dados.](/tableau/current/pt-br/server-linux/pt-br/Img/adminview_extract_details.png)