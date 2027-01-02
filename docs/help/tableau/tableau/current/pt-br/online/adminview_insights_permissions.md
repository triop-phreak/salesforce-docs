---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e07dd8b27931b2cfe6caf9db08bbe56ca71a56129112ce370105e5c642593d3c
title: Permissões de fonte de dados
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/online/adminview_insights_permissions.md
canonical_url: https://help.tableau.com/current/online/pt-br/adminview_insights_permissions.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 533004762119002a46acedc818d590649dbd36b1e28b863fb6593c751dc3a87d
description: Build custom views from the Permissions data source to audit user and content access on your site.
---
[Pular para o conteúdo principal](#main-content)

# Permissões de fonte de dados

As permissões contêm as permissões explícitas para todos os usuários e o conteúdo do site. Os administradores podem usar a fonte de dados para identificar lacunas na segurança das permissões e garantir que apenas os usuários apropriados possam acessar os itens de conteúdo.

**Observação:** as funções de site determinam os recursos máximos que o usuário pode ter. Por exemplo, um Viewer não pode editar na Web, mesmo que seja permitido em uma regra de usuário ou grupo. Com base na ordem em que as permissões são avaliadas, os usuários podem ter recursos diferentes dos listados na fonte de dados. Para obter mais informações, consulte [Permissões efetivas](https://help.tableau.com/current/online/pt-br/permission_effective.htm).

## Criar exibições personalizadas

Se você for um administrador de site ou alguém com acesso ao projeto Informações administrativas, poderá acessar as fontes de dados do Informações administrativas diretamente do Tableau Cloud usando a criação na Web ou por meio do Tableau Desktop. Para obter mais informações sobre a conexão às fontes de dados de Informações administrativas, consulte [Usar as Informações administrativas para criar Exibições personalizadas](https://help.tableau.com/current/online/pt-br/adminview_insights.htm).

### Exemplo: quais usuários e grupos têm acesso ao conteúdo?

Siga estas etapas para criar uma exibição que mostre quais usuários e grupos têm acesso ao conteúdo.

1. Conecte-se à fonte de dados Permissões.
2. No painel Dados, arraste Tipo de item, Nome do item, Nome do projeto pai do item e Nome do projeto de permissões de controle para a divisória Linhas. Isso cria uma exibição hierárquica do conteúdo do site e mostra como as permissões são determinadas, por exemplo, se as permissões são definidas no nível do projeto ou em itens individuais do conteúdo.
3. No pinel Dados, arraste Nome do beneficiário até a divisória Linhas. A adição dessas dimensões mostra os usuários e grupos com acesso ao conteúdo.
4. No painel Dados, arraste Nome do grupo até a divisória Linhas. Os recursos para usuários e grupos são exibidos.

## Projetos bloqueados e permissões herdadas

Quando o projeto é um projeto bloqueado, os itens de conteúdo contidos nele herdam as permissões desse projeto. Esses itens incluem pastas de trabalho, fontes de dados e fluxos de preparação. Eles não têm suas próprias regras de permissão explícitas.

Na fonte de dados Permissões, os itens de conteúdo em um projeto bloqueado aparecem como uma única linha em que Nome do beneficiário e Tipo de capacidade são nulos. Os valores nulos significam que o item herda suas permissões do projeto controlador, identificado no campo Nome do projeto controlador de permissões. Elas não indicam uma lacuna nos dados ou que o acesso está ausente.

Para localizar as permissões que se aplicam a um item de conteúdo, siga estas etapas:

1. Conecte-se à fonte de dados Permissões.
2. No painel Dados, arraste Nome do item, Tipo de item, Nome do projeto controlador de permissões, Nome do beneficiário e Tipo de capacidade para a divisória Linhas.
3. No painel Dados, arraste Nome do item para a divisória Filtros e selecione um item de conteúdo de um projeto bloqueado. O item aparece mostrando os campos Nome do beneficiário e Tipo de capacidade com valores nulos.
4. Edite o filtro Nome do item e, em seguida, filtre pelo nome do projeto no campo Nome do projeto controlador de permissões. A exibição mostra os beneficiários e recursos que se aplicam ao item de conteúdo.

## Faça mais com seus dados

Usando o Tableau Prep, você pode unir Permissões com outras fontes de dados de Informações administrativas nos seguintes campos para obter mais visibilidade do seu site. Se estiver analisando dados de vários sites do Tableau Cloud, você também deve ingressar em "Site LUID = Site LUID".

- Junte o conteúdo do site às permissões em "Item LUID = Item LUID" (união de colunas à esquerda)
- Junte Permissões para usuários do TS em "Usuário LUID = Usuário LUID"
- Junte-se a permissões para grupos em "Grantee LUID = Group LUID" (união de colunas à direita)

> [!TIP]
> 
> **Dica:** para simplificar a análise, exclua a regra do grupo Todos os usuários ou edite a regra para remover as permissões.

Para obter mais informações, consulte [Agregar, Unir colunas ou Unir linhas de dados](https://help.tableau.com/current/prep/pt-br/prep_combine.htm) na Ajuda do Prep do Tableau.

## Programação de data

A tabela a seguir lista os campos incluídos na fonte de dados Permissões. Cada linha de dados corresponde a uma combinação de usuário, item de conteúdo e capacidade de permissão.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 25%;"><col style="width: 25%;"><col style="width: 15%;"><col></colgroup><tbody><tr><th>Pasta</th><th>Nome de campo</th><th>Tipo</th><th>Descrição</th></tr><tr><td rowspan="3">Capabilities</td><td>Capability Type</td><td>Cadeia de caracteres</td><td>A capacidade de executar uma determinada ação no item. As opções incluem visualizar, filtrar, baixar ou excluir e são exclusivas para o tipo de item. Este valor é nulo para itens de conteúdo em um projeto bloqueado.</td></tr><tr><td>Permissions Description</td><td>Cadeia de caracteres</td><td>Uma descrição do valor da permissão.</td></tr><tr><td>Permission Value</td><td>Número</td><td>Uma representação numérica das permissões explícitas para um item de conteúdo. Valores mais baixos indicam precedência. Por exemplo, negar uma capacidade a um grupo (8) é anulado ao permitir essa capacidade a um usuário do grupo (7).</td></tr><tr><td rowspan="3">Grantees</td><td>Grantee LUID</td><td>Cadeia de caracteres</td><td>O LUID do beneficiário. O LUID do usuário ou o LUID do grupo. Usado principalmente para referenciar conteúdo por meio da API REST.</td></tr><tr><td>Grantee Name</td><td>Cadeia de caracteres</td><td>O nome do beneficiário. O e-mail do usuário ou o nome do grupo. Este valor é nulo para itens de conteúdo em um projeto bloqueado.</td></tr><tr><td>Grantee Type</td><td>Cadeia de caracteres</td><td>O tipo de beneficiário. Usuário ou grupo.</td></tr><tr><td rowspan="7">Items</td><td>Controlling Permissions Project Name</td><td>Cadeia de caracteres</td><td>O nome do projeto que controla as permissões do projeto aninhado. Para itens de conteúdo em um projeto bloqueado, este campo identifica o projeto do qual o item herda suas permissões. Para obter mais informações, consulte <a href="#locked-projects" class="xref">Projetos bloqueados e permissões herdadas</a>.</td></tr><tr><td>Item Hyperlink</td><td>Cadeia de caracteres</td><td>URL completa do item no site. Útil para criar hiperlinks em um painel.</td></tr><tr><td>Item LUID</td><td>Cadeia de caracteres</td><td>A LUID do item. O LUID é único em cada tipo de item e site. Usado principalmente para referenciar conteúdo por meio da API REST.</td></tr><tr><td>Item Name</td><td>Cadeia de caracteres</td><td>Nome de exibição do item.</td></tr><tr><td>Item Parent Project Name</td><td>Cadeia de caracteres</td><td>O nome do projeto pai do item.</td></tr><tr><td>Item Type</td><td>Cadeia de caracteres</td><td>O tipo de item de conteúdo. Como uma fonte de dados, fluxo de preparação, projeto ou pasta de trabalho.</td></tr><tr><td>Top Parent Project Name</td><td>Cadeia de caracteres</td><td>O nome do projeto de nível superior do item.</td></tr><tr><td rowspan="2">Site</td><td>Site LUID</td><td>Cadeia de caracteres</td><td>O LUID do site do Tableau Cloud. Usado principalmente para referenciar conteúdo por meio da API REST.</td></tr><tr><td>Site Name</td><td>Cadeia de caracteres</td><td>O nome do site do Tableau Cloud.</td></tr><tr><td rowspan="5">-</td><td>Admin Insights Published At</td><td>Data-hora</td><td>Data e hora em que a fonte de dados de Informações administrativas foi publicada pela última vez em UTC.</td></tr><tr><td>User Email</td><td>Cadeia de caracteres</td><td>O endereço de e-mail do usuário com permissão explícita.</td></tr><tr><td>User LUID</td><td>Cadeia de caracteres</td><td>O LUID do usuário com permissão explícita.</td></tr><tr><td>User Site Role</td><td>Cadeia de caracteres</td><td>A função do site do usuário.</td></tr><tr><td>Has Permission?</td><td>Campo calculado</td><td>Indica se o beneficiário tem permissão para acessar um item. Não leva em consideração a capacidade do Administrador de site. Os administradores de site têm mais permissões do que as capturas de cálculo.</td></tr></tbody></table>