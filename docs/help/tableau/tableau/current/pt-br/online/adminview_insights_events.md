---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: eb8c4eff3e0c182c4627c750b47fda37092855ee3e32abb695bba1521772ad8f
title: Fonte de dados de Eventos do TS
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/online/adminview_insights_events.md
canonical_url: https://help.tableau.com/current/online/pt-br/adminview_insights_events.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 61294692e97aae843a45159c0829c23a843ba41a7a3a42a71bea66311060273b
description: Build custom views from the TS Events audit data source covering sign-in, publishing, and view access.
---
[Pular para o conteúdo principal](#main-content)

# Fonte de dados de Eventos do TS

Os Eventos do TS funcionam como uma fonte primária de dados de auditoria. Contêm dados sobre os vários eventos que acontecem no site, incluindo logons, publicações e exibições acessadas.

## Criar exibições personalizadas

Se você for um administrador de site ou alguém com acesso ao projeto Informações administrativas, poderá acessar as fontes de dados do Informações administrativas diretamente do Tableau Cloud usando a criação na Web ou por meio do Tableau Desktop. Para obter mais informações sobre a conexão às fontes de dados de Informações administrativas, consulte [Usar as Informações administrativas para criar Exibições personalizadas](https://help.tableau.com/current/online/pt-br/adminview_insights.htm).

### Exemplo: quais são as exibições mais populares?

Use as etapas a seguir para criar uma visualização que exiba as visualizações mais populares do site.

1. Conecte-se à fonte de dados dos Eventos TS.
2. No painel Dados, arraste Nomes do item até a divisória Linhas e Número de eventos até a divisória Colunas.
3. No painel Dados, arraste Tipo de item até a divisória Filtros, e selecione a caixa de seleção Exibição.

## Faça mais com seus dados

Com o Tableau Prep, você pode unir o Eventos TS com outras fontes de dados de Informações administrativas nos seguintes campos para obter mais visibilidade do seu site. Se estiver analisando dados de vários sites do Tableau Cloud, você também deve ingressar em "Site LUID = Site LUID".

- Junte-se a eventos de TS para usuários de TS em “ID do usuário ator = ID do usuário"
- Junte-se a Eventos do TS ao conteúdo do site em “ID do item = ID do item" e "Tipo de item = Tipo de item"

Para obter mais informações, consulte [Agregar, Unir colunas ou Unir linhas de dados](https://help.tableau.com/current/prep/pt-br/prep_combine.htm) na Ajuda do Prep do Tableau.

## Programação de data

A tabela a seguir lista os campos incluídos na fonte de dados de Eventos do TS. Cada linha de dados se correlaciona com um único evento que ocorre no site do Tableau Cloud.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 25%;"><col style="width: 25%;"><col style="width: 15%;"><col></colgroup><tbody><tr><th>Pasta</th><th>Nome de campo</th><th>Tipo</th><th>Descrição</th></tr><tr><td rowspan="5">Who Acted</td><td>Actor License Role</td><td>Cadeia de caracteres</td><td>A função de licença do usuário que iniciou o evento; um de Creator, Explorer ou Viewer.</td></tr><tr><td>Actor Site Role</td><td>Cadeia de caracteres</td><td>A função de site do usuário que iniciou o evento</td></tr><tr><td>Actor User Id</td><td>Número</td><td>A ID do usuário que iniciou o evento.</td></tr><tr><td>Actor User Name</td><td>Cadeia de caracteres</td><td>O endereço de e-mail do usuário que iniciou o evento</td></tr><tr><td>Target User Id</td><td>Número</td><td>A ID do usuário que foi o alvo do evento.</td></tr><tr><td rowspan="14">What Was Acted Upon</td><td>Historical Item Name</td><td>Cadeia de caracteres</td><td>O nome da fonte de dados ou pasta de trabalho em que o evento foi executado, no momento em que o evento foi executado.</td></tr><tr><td>Historical Item Repository Url</td><td>Cadeia de caracteres</td><td><p>Um caminho exclusivo, no estilo URL, para a Fonte de Dados, Pasta de Trabalho ou Exibição na qual o evento foi executado.</p><p>Esse valor preserva o caminho histórico de um item durante o tempo em que o evento foi realizado.</p></td></tr><tr><td>Historical Project Name</td><td>Cadeia de caracteres</td><td>O nome do Projeto no qual o evento ocorreu, conforme foi nomeado no momento do evento.</td></tr><tr><td>Item Id</td><td>Número</td><td>A ID da fonte de dados, da pasta de trabalho ou da visualização em que o evento foi executado.</td></tr><tr><td>Item LUID</td><td>Cadeia de caracteres</td><td>O LUID da fonte de dados, pasta de trabalho ou exibição em que os eventos foram executados.</td></tr><tr><td>Item Type</td><td>Cadeia de caracteres</td><td>Se o evento foi executado em relação ao conteúdo, o valor será Fonte de Dados, Pasta de Trabalho ou Exibição. O tipo de item será NULL se o evento não foi executado em relação ao conteúdo.</td></tr><tr><td>Item Name</td><td>Cadeia de caracteres</td><td><p>Nome de exibição do item incluído na assinatura.</p><p>O nome atual da fonte de dados ou pasta de trabalho em que o evento foi executado.</p></td></tr><tr><td>Item Owner Email</td><td>Cadeia de caracteres</td><td><p>Endereço de e-mail do proprietário do item.</p><p>O e-mail do usuário que atualmente é proprietário da exibição, fonte de dados ou pasta de trabalho na qual o evento foi executado.</p></td></tr><tr><td>Item Owner Id</td><td>Número</td><td>A ID do usuário que atualmente possui a exibição, fonte de dados ou pasta de trabalho na qual o evento foi executado.</td></tr><tr><td>Item Repository Url</td><td>Cadeia de caracteres</td><td><p>Um caminho exclusivo, no estilo URL, para a Fonte de Dados, Pasta de Trabalho ou Exibição na qual o evento foi executado.</p><p>Este valor descreve o caminho ATUAL em que um item está disponível. Será NULL se o evento não foi executado em um dos três itens listados acima ou se o item foi excluído desde então.</p></td></tr><tr><td>Project Name</td><td>Cadeia de caracteres</td><td>O nome atual do Projeto em que o evento ocorreu, se ele foi realizado em relação ao conteúdo.</td></tr><tr><td>Site Luid</td><td>Cadeia de caracteres</td><td>A Luid do Site em que o evento ocorreu</td></tr><tr><td>Site Name</td><td>Cadeia de caracteres</td><td>O nome do Site em que o evento ocorreu</td></tr><tr><td>Workbook Name</td><td>Cadeia de caracteres</td><td>O nome da pasta de trabalho na qual o evento foi executado, no momento em que o evento foi executado.</td></tr><tr><td rowspan="5">What Action Was Taken</td><td>Event Date</td><td>Data-hora</td><td>A data e a hora em que o evento em questão ocorreu, em UTC.</td></tr><tr><td>Event Date (local)</td><td>Data-hora</td><td><p>A data e hora em que ocorreu o evento em questão, ajustada pelo parâmetro Fuso horário que você definiu.</p><p><b>Observação:</b> para dados mais antigos, um ajuste simples como este não será preciso se o seu fuso horário usar o horário de verão.</p></td></tr><tr><td>Event Id</td><td>Número</td><td>Identificador exclusivo do evento.</td></tr><tr><td>Event Name</td><td>Cadeia de caracteres</td><td>O nome do evento específico que ocorreu.</td></tr><tr><td>Event Type</td><td>Cadeia de caracteres</td><td>Os eventos são agrupados em tipos de ação, como Criar, Acessar, Atualizar e Excluir.</td></tr><tr><td rowspan="3">-</td><td>Admin Insights Published At</td><td>Data-hora</td><td>Data e hora em que a fonte de dados de Informações administrativas foi publicada pela última vez, em UTC</td></tr><tr><td>Count of Distinct Actors</td><td>Campo calculado</td><td>Medida que representa a contagem de atores únicos (usuários que iniciam os eventos).</td></tr><tr><td>Number of Events</td><td>Campo calculado</td><td>Medida que representa o número total de eventos</td></tr></tbody></table>