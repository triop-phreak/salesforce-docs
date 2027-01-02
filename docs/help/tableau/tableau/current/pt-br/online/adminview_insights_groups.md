---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1637c9fb5943915685525fcc15d1b6d2d9e4f76391e53436cc2f17d3f7bd9ec9
title: Fonte de dados de Grupos
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/online/adminview_insights_groups.md
canonical_url: https://help.tableau.com/current/online/pt-br/adminview_insights_groups.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8e23e65a83daaf98590f1bd35a9fa305953c18b460f09aeddc44d6c0c2843c80
description: Build custom views from the Groups data source to analyze group membership on your site.
---
[Pular para o conteúdo principal](#main-content)

# Fonte de dados de Grupos

A fonte de dados Grupos identifica a associação de grupos de usuários no site. Há uma linha de dados para cada combinação exclusiva de par de grupos e usuários. Grupos sem membros e usuários fora de um grupo são incluídos como uma linha de dados com valores nulos representados como “NULL”.

## Criar exibições personalizadas

Se você for um administrador de site ou alguém com acesso ao projeto Informações administrativas, poderá acessar as fontes de dados do Informações administrativas diretamente do Tableau Cloud usando a criação na Web ou por meio do Tableau Desktop. Para obter mais informações sobre a conexão às fontes de dados de Informações administrativas, consulte [Usar as Informações administrativas para criar Exibições personalizadas](https://help.tableau.com/current/online/pt-br/adminview_insights.htm).

### Exemplo: quais usuários estão em um determinado grupo?

Use as etapas a seguir para criar uma exibição que exiba os usuários em um grupo.

1. Conecte-se à fonte de dados Grupos.
2. No painel Dados, arraste Nome do grupo até a divisória Linhas.
3. (Opcional) Na exibição, selecione os grupos que deseja explorar e selecione Manter apenas.
4. No painel Dados, arraste E-mail de usuário até a divisória Linhas, coloque-o à direita do primeiro campo Nome do grupo.

## Faça mais com seus dados

Com o Tableau Prep, você pode unir o Grupos com outras fontes de dados de Informações administrativas nos seguintes campos para obter mais visibilidade do seu site. Se estiver analisando dados de vários sites do Tableau Cloud, você também deve ingressar em "Site LUID = Site LUID".

- Junte-se a grupos para usuários do TS em "Usuário LUID = Usuário LUID"

Para obter mais informações, consulte [Agregar, Unir colunas ou Unir linhas de dados](https://help.tableau.com/current/prep/pt-br/prep_combine.htm) na Ajuda do Prep do Tableau.

## Programação de data

A tabela a seguir lista os campos incluídos na fonte de dados Grupos. Cada linha de dados corresponde a uma combinação única de pareamento de grupo e usuário.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 25%;"><col style="width: 25%;"><col style="width: 15%;"><col></colgroup><tbody><tr><th>Pasta</th><th>Nome de campo</th><th>Tipo</th><th>Descrição</th></tr><tr><td rowspan="4">Group</td><td>Group Is Licensed On Site</td><td>Booleano</td><td>Se a concessão de licença ao entrar está habilitada ou não</td></tr><tr><td>Group LUID</td><td>Cadeia de caracteres</td><td>LUID do grupo associado ao usuário. Principalmente útil para referenciar um grupo na API REST.</td></tr><tr><td>Group Minimum Site Role</td><td>Cadeia de caracteres</td><td>Função mínima de site associada ao grupo. Será nulo se Conceder licença ao fazer login não estiver habilitado.</td></tr><tr><td>Group Name</td><td>Cadeia de caracteres</td><td>Nome do grupo</td></tr><tr><td rowspan="2">Site</td><td>Site LUID</td><td>Cadeia de caracteres</td><td>LUID do site associado ao usuário. Usado principalmente para referenciar um site na API REST.</td></tr><tr><td>Site Name</td><td>Cadeia de caracteres</td><td>Nome do site associado ao usuário</td></tr><tr><td rowspan="2">User</td><td>User Email</td><td>Cadeia de caracteres</td><td><p>Endereço de e-mail associado à conta do usuário</p></td></tr><tr><td>User LUID</td><td>Cadeia de caracteres</td><td>LUID do usuário. Principalmente útil para referenciar usuários na API REST</td></tr><tr><td rowspan="3">-</td><td>Admin Insights Published At</td><td>Data-hora</td><td>Data e hora em que a fonte de dados de Informações administrativas foi publicada pela última vez, em UTC</td></tr><tr><td>Count of Distinct Groups</td><td>Número</td><td>Contagem distinta de grupos no site</td></tr><tr><td>Count of Distinct Users</td><td>Número</td><td>Contagem distinta de usuários no site</td></tr></tbody></table>