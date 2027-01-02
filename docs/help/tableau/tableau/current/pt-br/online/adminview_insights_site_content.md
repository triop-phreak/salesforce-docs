---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a3060aba26884dfd18304a05c2b12c26c8031d8fbc0d32af6ea49a695ccdcf5f
title: Fonte de dados de conteúdo do site
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/online/adminview_insights_site_content.md
canonical_url: https://help.tableau.com/current/online/pt-br/adminview_insights_site_content.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e520cbebbbd80d82bc283da523fe12447f7ab0412e59e9fd656aa37b80c3048c
description: Build custom views from the Site Content data source for governance of projects, data sources, and views.
---
[Pular para o conteúdo principal](#main-content)

# Fonte de dados de conteúdo do site

A fonte de dados de Conteúdo do site fornece informações essenciais de governança sobre os projetos, fontes de dados, fluxos, pastas de trabalho e exibições em um site. Os dados fornecidos sobre um item de conteúdo podem ser exclusivos para seu tipo de item. Os tipos de item com campos exclusivos estão em pastas com títulos que correspondem ao seu tipo de item.

A partir de dezembro de 2023, a fonte de dados Conteúdo do site inclui informações do Tableau Pulse para seu site. Você pode encontrar os campos dedicados ao Tableau Pulse na pasta "Métrica" ao criar visualizações.

**Observação:** os usuários que se conectam à fonte de dados de conteúdo do site verão os dados sobre todos os itens de conteúdo do site, independentemente das permissões definidas para cada item. Lembre-se disso se você planeja distribuir para usuários não administrativos.

## Criar exibições personalizadas

Se você for um administrador de site ou alguém com acesso ao projeto Informações administrativas, poderá acessar as fontes de dados do Informações administrativas diretamente do Tableau Cloud usando a criação na Web ou por meio do Tableau Desktop. Para obter mais informações sobre a conexão às fontes de dados de Informações administrativas, consulte [Usar as Informações administrativas para criar Exibições personalizadas](https://help.tableau.com/current/online/pt-br/adminview_insights.htm).

### Exemplo: qual porcentagem das fontes de dados publicadas do site são certificadas?

Use as etapas a seguir para criar uma exibição que exiba a porcentagem de fontes de dados publicadas certificadas no site.

1. Conecte-se à fonte de dados de Conteúdo do site.
2. No painel Dados, arraste Dados migrados (contagem) até a divisória Colunas.
3. No painel Dados, arraste Tipo de conteúdo de fonte de dados para a divisória Filtros, desmarque a seleção perto da caixa de seleção Todos e marque a caixa de seleção Publicado.
4. No painel Dados, arraste “Fontes de dados certificada até Cor no cartão Marcas.
5. Clique com o botão direito do mouse no campo CNT (dados migrados) na divisória Colunas e selecione Cálculo de tabela rápido > Porcentagem do total.

### Exemplo: como posso revisar conteúdo por marca?

Use as etapas a seguir para criar uma exibição que mostre o conteúdo da marca no site.

1. Conecte-se à fonte de dados de Conteúdo do site.
2. Crie um parâmetro que contenha os valores de marca que você está pesquisando. O parâmetro será usado no campo calculado. Para obter mais informações sobre como criar um parâmetro, consulte [Criar parâmetros](https://help.tableau.com/current/pro/desktop/pt-br/parameters_create.htm) em Tableau Desktop e a Ajuda para criação na Web.
3. Na barra de ferramentas, clique em Análise > Criar campo calculado.
    
    1. Use este cálculo para retornar apenas o conteúdo onde o valor do parâmetro corresponde a uma marca inteira.
        
        1. Nome:
            
            Tag Filter (Exact)
        2. Cálculo:
            
            CONTAINS(\[Tags\], "||" + <Your\_Parameter> + "||")
            
            **Observação:** todas as marcas são combinadas em uma única cadeia de caracteres e delimitadas pelo caractere de tubo duplo (||).
    2. Use este cálculo para retornar conteúdo onde o valor do parâmetro aparece em qualquer lugar dentro da cadeia de caracteres \[Tags\].
        
        1. Nome:
            
            Tag Filter (Wildcard)
        2. Cálculo:
            
            CONTAINS(\[Tags\], <Your\_Parameter>)
4. No painel Dados, arraste o cálculo para a divisória Filtros.

## Faça mais com seus dados

Com o Tableau Prep, você pode unir o Conteúdo do site com outras fontes de dados de Informações administrativas nos seguintes campos para obter mais visibilidade do seu site. Se estiver analisando dados de vários sites do Tableau Cloud, você também deve ingressar em "Site LUID = Site LUID".

- Una o conteúdo do site a Eventos do TS em “ID do item = Tipo de ID” e “Tipo de item = Tipo de item”
- Una o conteúdo do site a Usuários do TS em “E-mail do proprietário = E-mail do usuário” ou “E-mail do proprietário = E-mail do proprietário do projeto pai do item"

Para obter mais informações, consulte [Agregar, Unir colunas ou Unir linhas de dados](https://help.tableau.com/current/prep/pt-br/prep_combine.htm) na Ajuda do Prep do Tableau.

## Programação de data

A tabela a seguir lista os campos incluídos na fonte de dados Conteúdo do site. Cada linha de dados corresponde a um item de conteúdo exclusivo, com o Item LUID como o identificador exclusivo para conteúdo em um site do Tableau Cloud.

**Observação:** a fonte de dados Conteúdo do site não inclui informações de conexão virtual.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 25%;"><col style="width: 25%;"><col style="width: 15%;"><col></colgroup><tbody><tr><th>Pasta</th><th>Nome de campo</th><th>Tipo</th><th>Descrição</th></tr><tr><td rowspan="3">Data Source</td><td>Data Source Content Type</td><td>Cadeia de caracteres</td><td>Indica se a fonte de dados é publicada ou inserida. Será NULL para quaisquer Itens que não sejam Fontes de Dados.</td></tr><tr><td>Data Source Database Type</td><td>Cadeia de caracteres</td><td>Tipo de conexão de banco de dados (por exemplo, mysql, postgres, sqlproxy etc.). Será NULL para quaisquer Itens que não sejam Fontes de Dados.</td></tr><tr><td>Data Source Is Certified</td><td>Booleano</td><td>Se a fonte de dados é ou não certificada. Será NULL para quaisquer Itens que não sejam Fontes de Dados.</td></tr><tr><td rowspan="14">Dates</td><td>Created At</td><td>Data-hora</td><td>Data e hora em que o item foi criado, em UTC.</td></tr><tr><td>Created At (Local)</td><td>Data-hora</td><td>Data e hora em que o item foi criado, ajustadas pelo parâmetro Fuso horário.</td></tr><tr><td>Extracts Incremented At</td><td>Data-hora</td><td>Data e hora em que a fonte de dados foi atualizada incrementalmente, em UTC. Somente para atualizações incrementais.</td></tr><tr><td>Extracts Incremented At (Local)</td><td>Data-hora</td><td>Data e hora em que a fonte de dados foi atualizada incrementalmente, ajustadas pelo parâmetro Fuso horário.</td></tr><tr><td>Extracts Refreshed At</td><td>Data-hora</td><td>Data e hora em que a fonte de dados foi atualizada pela última vez, em UTC. Somente para atualizações de extratos completos.</td></tr><tr><td>Extracts Refreshed At (Local)</td><td>Data-hora</td><td>Data e hora em que a fonte de dados foi atualizada pela última vez, ajustadas pelo parâmetro Fuso horário.</td></tr><tr><td>First Published At</td><td>Data-hora</td><td>Data e hora em que o item foi publicado pela primeira vez, em UTC.</td></tr><tr><td>First Published At (Local)</td><td>Data-hora</td><td>Data e hora em que o item foi publicado pela primeira vez, ajustadas pelo parâmetro Fuso horário que você definiu.</td></tr><tr><td>Last Accessed At</td><td>Data-hora</td><td>Data e hora em que o item foi acessado pela última vez, seja acessando uma Exibição ou conectando-se a uma Fonte de Dados, em UTC.</td></tr><tr><td>Last Accessed At (Local)</td><td>Data-hora</td><td>Data e hora em que o item foi acessado pela última vez, seja acessando uma Exibição, seja conectando-se a uma Fonte de Dados, ajustadas pelo parâmetro Fuso Horário que você definiu.</td></tr><tr><td>Last Published At</td><td>Data-hora</td><td>Data e hora em que o item foi publicado pela última vez, em UTC.</td></tr><tr><td>Last Published At (Local)</td><td>Data-hora</td><td>Data e hora em que o item foi publicado pela última vez, ajustadas pelo parâmetro Fuso horário que você definiu.</td></tr><tr><td>Updated At</td><td>Data-hora</td><td>Data e hora em que o item foi atualizado pela última vez, em UTC.</td></tr><tr><td>Updated At (Local)</td><td>Data-hora</td><td>Data e hora da última atualização do item, ajustadas pelo parâmetro Fuso horário que você definiu.</td></tr><tr><td rowspan="2">Hyperlinks</td><td>Item Hyperlink</td><td>Cadeia de caracteres</td><td>URL completa do item no site. (Útil para criar hiperlinks para o item).</td></tr><tr><td>Site Hyperlink</td><td>Cadeia de caracteres</td><td>A URL raiz do site do Tableau Cloud</td></tr><tr><td rowspan="17">Item</td><td>Description</td><td>Cadeia de caracteres</td><td>A descrição textual do item. Será NULL para itens de exibição.</td></tr><tr><td>Has Incremental Extract</td><td>Booleano</td><td>Se é ou não possível realizar uma extração incremental para esta pasta de trabalho ou fonte de dados.</td></tr><tr><td>Has Refresh Scheduled</td><td>Booleano</td><td>Se a pasta de trabalho ou a fonte de dados tem ou não extrações sendo atualizadas de acordo com uma programação.</td></tr><tr><td>Has Refreshable Extract</td><td>Booleano</td><td><p>Se há ou não extrações atualizáveis disponíveis para a pasta de trabalho ou fonte de dados.</p><p>(Por exemplo: arquivos .hyper publicados via API REST não são atualizáveis do Tableau Cloud, então esses extratos seriam rotulados como Falso)</p></td></tr><tr><td>Is Data Extract</td><td>Booleano</td><td>Se a pasta de trabalho ou fonte de dados contém ou não uma extração.</td></tr><tr><td>Item ID</td><td>Número</td><td>A ID do item. O ID é único dentro de cada Tipo de item e Site.</td></tr><tr><td>Item LUID</td><td>Cadeia de caracteres</td><td>A LUID do item. O LUID é único em cada tipo de item e site. Usado principalmente para referenciar conteúdo por meio da API REST.</td></tr><tr><td>Item Name</td><td>Cadeia de caracteres</td><td>Nome de exibição do item</td></tr><tr><td>Item Parent Project ID</td><td>Número</td><td>ID do item do projeto pai que contém o item, como uma pasta de trabalho ou fonte de dados. ID do item do projeto pai deste item. (Exemplo: a ID do item do projeto em que uma pasta de trabalho reside.)</td></tr><tr><td>Item Parent Project Level</td><td>Cadeia de caracteres</td><td>O nível do projeto pai deste item. (Exemplo: o nível do projeto em que uma pasta de trabalho reside.)</td></tr><tr><td>Item Parent Project Name</td><td>Cadeia de caracteres</td><td>O nome do projeto pai do item. Por exemplo, o nome do item do projeto em que uma pasta de trabalho reside.</td></tr><tr><td>Item Parent Project Owner Email</td><td>Cadeia de caracteres</td><td>O endereço de e-mail do proprietário do projeto pai</td></tr><tr><td>Item Revision</td><td>Número</td><td>O número de revisão do item</td></tr><tr><td>Item Type</td><td>Cadeia de caracteres</td><td>O tipo de item que este conteúdo representa. Pode ser uma fonte de dados, fluxo, projeto, exibição ou pasta de trabalho.</td></tr><tr><td>Owner Email</td><td>Cadeia de caracteres</td><td>Endereço de e-mail do proprietário do item</td></tr><tr><td>Marcas</td><td>Cadeia de caracteres</td><td>Lista de marcas aplicadas ao item. Todas as marcas são combinadas em uma única cadeia de caracteres e delimitadas pelo caractere de tubo duplo (||).</td></tr><tr><td>Top Parent Project Name</td><td>Cadeia de caracteres</td><td><p>O nome do projeto pai principal do item. Por exemplo, o nome do item do projeto no Nível 0 da hierarquia do projeto deste item. Será NULL para projetos de alto nível.</p></td></tr><tr><td rowspan="4">-</td><td>Size (bytes)</td><td>Número</td><td>O tamanho do item em bytes (÷1.000.000.000 para GB)</td></tr><tr><td>Size (MB)</td><td>Número</td><td>O tamanho do item em MB (÷1.000 para GB)</td></tr><tr><td>Total Size (bytes)</td><td>Número</td><td>O tamanho total do item em bytes (÷1.000.000.000 para GB)</td></tr><tr><td>Total Size (MB)</td><td>Número</td><td>O tamanho total do item em MB (÷1.000 para GB)</td></tr><tr><td rowspan="7">Metric</td><td>Adjustable Filter Options</td><td>Cadeia de caracteres</td><td>Os campos adicionados como opções de filtro ajustáveis a uma definição de métrica ou as opções de filtro selecionadas em uma métrica.</td></tr><tr><td>Has Definition Filters</td><td>Cadeia de caracteres</td><td>Se há ou não filtros de definição aplicados.</td></tr><tr><td>Metric Definition Aggregation</td><td>Cadeia de caracteres</td><td>A agregação da medida que está sendo rastreada.</td></tr><tr><td>Metric Definition Data Source ID</td><td>Cadeia de caracteres</td><td>A fonte de dados à qual a definição da métrica está conectada</td></tr><tr><td>Metric Definition ID for Related Metric</td><td>Cadeia de caracteres</td><td>A definição à qual a métrica está relacionada</td></tr><tr><td>Metric Definition Number Format</td><td>Cadeia de caracteres</td><td>O formato do valor da métrica</td></tr><tr><td>Metric Time Granularity</td><td>Cadeia de caracteres</td><td>O nível de detalhe em que os dados são agregados</td></tr><tr><td rowspan="5">Project</td><td>Controlled Permissions Enabled</td><td>Booleano</td><td>A configuração de permissões de ativos para projetos. Quando verdadeiro, as permissões do projeto são bloqueadas e os ativos herdam as regras de permissão do projeto.</td></tr><tr><td>Controlling Permissions Project LUID</td><td>Cadeia de caracteres</td><td>O LUID do projeto que controla as permissões para o projeto aninhado</td></tr><tr><td>Controlling Permissions Project Name</td><td>Cadeia de caracteres</td><td>O nome do projeto que controla as permissões do projeto aninhado</td></tr><tr><td>Nested Projects Permissions Enabled</td><td>Booleano</td><td>A configuração de permissões de ativos para projetos aninhados. Quando verdadeiro, as permissões do projeto aninhado são bloqueadas e os ativos herdam as regras de permissão do projeto pai.</td></tr><tr><td>Project Level</td><td>Número</td><td>O nível do projeto dentro de sua hierarquia. O valor é incrementado em 1 para cada nível: 0 = Projeto de nível superior, 1 = Um projeto cujo pai é um projeto de nível superior, 2 = Um projeto cujo pai do pai é um projeto de nível superior e assim por diante. O valor é NULL para todos os itens que não são projetos.</td></tr><tr><td rowspan="2">Site</td><td>Site LUID</td><td>Cadeia de caracteres</td><td>LUID do site associado ao usuário. Usado principalmente para referenciar um site na API REST.</td></tr><tr><td>Site Name</td><td>Cadeia de caracteres</td><td>O nome do site do Tableau Cloud</td></tr><tr><td>-</td><td>Storage Quota (bytes)</td><td>Número</td><td>A capacidade de armazenamento do site do Tableau Cloud em bytes.</td></tr><tr><td rowspan="4">View</td><td>View Title</td><td>Cadeia de caracteres</td><td>O título da exibição. O valor é NULL para itens que não são visualizações.</td></tr><tr><td>View Type</td><td>Cadeia de caracteres</td><td>O tipo da exibição. Uma história, um painel ou uma planilha. O valor é NULL para itens que não são visualizações.</td></tr><tr><td>View Workbook ID</td><td>Número</td><td>ID da pasta de trabalho pai da exibição. Usado principalmente para hiperlinks e a API REST. O valor é NULL para itens que não são visualizações.</td></tr><tr><td>View Workbook Name</td><td>Cadeia de caracteres</td><td>Nome de exibição da pasta de trabalho pai da exibição. O valor é NULL para itens que não são visualizações.</td></tr><tr><td>Workbook</td><td>Workbook Shows Sheets As Tabs</td><td>Booleano</td><td>O tipo de item que este conteúdo representa. O valor é NULL para itens que não são pastas de trabalho.</td></tr><tr><td rowspan="2">-</td><td>Admin Insights Published At</td><td>Data-hora</td><td>Data e hora em que a fonte de dados de Informações administrativas foi publicada pela última vez, em UTC</td></tr><tr><td>Timezone</td><td>Cadeia de caracteres</td><td>Especifica o fuso horário para exibição de datas. Este campo representa um valor inteiro usado para determinar o número de horas a serem compensadas do UTC. Não leva em conta os ajustes do Horário de Verão.</td></tr></tbody></table>