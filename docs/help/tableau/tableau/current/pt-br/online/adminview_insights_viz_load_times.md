---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7fa3d9e0e3d16922101ea9ab8e4866de5a8ba7370af5ffb7f82365935406744d
title: Fonte de dados do tempo de carregamento da visualização
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/online/adminview_insights_viz_load_times.md
canonical_url: https://help.tableau.com/current/online/pt-br/adminview_insights_viz_load_times.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9ddeb916ee904e9df1b30a1d8dcdadf53c85902bbc1e652169830d8d58d9750e
description: Build custom views from the Viz Load Times data source to analyze how long site views take to load.
---
[Pular para o conteúdo principal](#main-content)

# Fonte de dados do tempo de carregamento da visualização

Tempos de carregamento da visualização contém as informações de tempo de carregamento para visualizações em seu site para ajudar os autores de conteúdo a entender melhor a experiência do usuário ao carregar visualizações.

## Criar exibições personalizadas

Se você for um administrador de site ou alguém com acesso ao projeto Informações administrativas, poderá acessar as fontes de dados do Informações administrativas diretamente do Tableau Cloud usando a criação na Web ou por meio do Tableau Desktop. Para obter mais informações sobre a conexão às fontes de dados de Informações administrativas, consulte [Usar as Informações administrativas para criar Exibições personalizadas](https://help.tableau.com/current/online/pt-br/adminview_insights.htm).

### Exemplo: quais visualizações demoram mais para carregar?

Use as etapas a seguir para criar uma exibição que exiba os tempos de carregamento, ajudando a identificar quais exibições demoram mais para carregar.

1. Conecta-se à fonte de dados de tempos de carregamento da visualização.
2. No painel Dados, arraste Nomes do item até a divisória Linhas e Duração até a divisória Colunas.
3. No painel Dados, arraste Tipo de código de status para a divisória Filtros e marque a caixa de seleção Sucesso.
4. Na divisória Colunas, clique com o botão direito do mouse em Dimensões e selecione Medida (Contagem) > Mediana .

## Faça mais com seus dados

Usando o Tableau Prep, você pode unir Tempos de carregamento da visualização com outras fontes de dados de Informações administrativas nos seguintes campos para obter mais visibilidade do seu site. Se estiver analisando dados de vários sites do Tableau Cloud, você também deve ingressar em "Site LUID = Site LUID".

- Junte os tempos de carregamento do Viz aos eventos do TS e ao conteúdo do site em “URL do repositório de itens = URL do repositório de itens”
- Junte os tempos de carregamento da Viz a eventos TS e conteúdo do site em "Tipo de item = Tipo de item"

Para obter mais informações, consulte [Agregar, Unir colunas ou Unir linhas de dados](https://help.tableau.com/current/prep/pt-br/prep_combine.htm) na Ajuda do Prep do Tableau.

## Programação de data

A tabela a seguir lista os campos incluídos na fonte de dados de tempo de carregamento da visualização. Cada linha de dados corresponde a uma solicitação de um item de conteúdo e à duração do carregamento, medida em segundos.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 25%;"><col style="width: 25%;"><col style="width: 15%;"><col></colgroup><tbody><tr><th>Pasta</th><th>Nome de campo</th><th>Tipo</th><th>Descrição</th></tr><tr><td rowspan="6">Item</td><td>Item Hyperlink</td><td>Cadeia de caracteres</td><td>URL completa do item no site</td></tr><tr><td>Item Luid</td><td>Cadeia de caracteres</td><td>LUID do item (fonte de dados ou visualização) que foi solicitado.</td></tr><tr><td>Item Name</td><td>Cadeia de caracteres</td><td>Nome de exibição do item</td></tr><tr><td>Item Owner Email</td><td>Cadeia de caracteres</td><td>Endereço de e-mail do proprietário do item</td></tr><tr><td>Item Repository URL</td><td>Cadeia de caracteres</td><td>Um nome exclusivo para o item (fonte de dados ou visualização) ao qual a solicitação está relacionada, derivado dos caracteres ASCII no nome, que pode ser usado em URLs para fazer referência a ele.</td></tr><tr><td>Item Type</td><td>Cadeia de caracteres</td><td>O tipo de item, seja uma fonte de dados ou uma exibição.</td></tr><tr><td rowspan="2">Project</td><td>Project Name</td><td>Cadeia de caracteres</td><td><p>O nome do projeto que contém o item</p></td></tr><tr><td>Project Owner User Name</td><td>Cadeia de caracteres</td><td>Endereço de e-mail do proprietário do projeto</td></tr><tr><td rowspan="7">Request</td><td>HTTP Request URI</td><td>Cadeia de caracteres</td><td>O URI solicitado</td></tr><tr><td>HTTP User Agent</td><td>Cadeia de caracteres</td><td>A cadeia de caracteres do agente fornecida pelo cliente</td></tr><tr><td>Request ID</td><td>Cadeia de caracteres</td><td>Chave primária para a solicitação</td></tr><tr><td>Request Time</td><td>Data-hora</td><td>A data e a hora em que a solicitação começou, em UTC.</td></tr><tr><td>Request Time (local)</td><td>Data-hora</td><td>Data e hora em que a solicitação começou, ajustadas pelo parâmetro Fuso horário.</td></tr><tr><td>Status Code</td><td>Número</td><td>O status devolvido ao cliente</td></tr><tr><td>Status Code Type</td><td>Cadeia de caracteres</td><td>O tipo de código de status. O valor 1 = Resposta informativa, 2 = Sucesso, 3 = Redirecionamento, 4 = Erro do cliente e 5 = Erro do servidor.</td></tr><tr><td rowspan="2">Workbook</td><td>Workbook Name</td><td>Cadeia de caracteres</td><td>Para exibições, o nome da pasta de trabalho pai que contém o item solicitado.</td></tr><tr><td>Workbook Owner User Name</td><td>Cadeia de caracteres</td><td>Para exibições, o endereço de e-mail do proprietário da pasta de trabalho pai que contém o item solicitado.</td></tr><tr><td rowspan="2">-</td><td>Admin Insights Published At</td><td>Data-hora</td><td>Data e hora em que a fonte de dados de Informações administrativas foi publicada pela última vez, em UTC</td></tr><tr><td>Timezone</td><td>Cadeia de caracteres</td><td>Especifica o fuso horário para exibição de datas. Este campo representa um valor inteiro usado para determinar o número de horas a serem compensadas do UTC. Não leva em conta os ajustes do Horário de Verão.</td></tr></tbody></table>