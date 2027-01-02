---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ae5928e5c835a59b0f2b89ebfa42ecb19afde0c9800d3c0b38fbb0c858909ec4
title: Página Fonte de dados
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/pro/desktop/environment_datasource_page.md
canonical_url: https://help.tableau.com/current/pro/desktop/pt-br/environment_datasource_page.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8355d4383a503f5ce952a0f6e6e226d4003962244521de22b9fd04af9e6cb978
description: "Understand the Data Source page areas: left pane, canvas, data grid, and metadata grid."
products:
  - Tableau Desktop
---
[Pular para o conteúdo principal](#main-content)

# Página Fonte de dados

Durante a análise no Tableau, você tem flexibilidade para modificar a fonte de dados. Isso pode ser feito na página da fonte de dados, para a qual o Tableau direciona você depois de estabelecer a conexão inicial com seus dados. Além disso, é possível acessar a página da fonte de dados selecionando a guia **Fonte de dados** de qualquer local na pasta de trabalho.

A página da fonte de dados geralmente é composta por quatro áreas principais: tela, grade de dados e grade de metadados e semântica.

![A página da fonte de dados que identifica as quatro áreas principais: painel esquerdo, tela, grade de dados e grade de metadados.](/tableau/current/pt-br/pro/desktop/pt-br/Img/environ_workspace_datasource_page.png)

**A.** [Painel esquerdo](#Left): exibe a fonte de dados conectada e outros detalhes sobre seus dados.

**B.** [Canvas](#Canvas): camada lógica - A tela abre com a camada lógica, onde você pode criar relacionamentos entre tabelas lógicas.

**C.** [Canvas](#Canvas): camada física - Clique duas vezes em uma tabela na camada lógica acessar a camada física, onde você adiciona uniões de colunas e linhas entre tabelas.

**D.** [Grade de dados](#Data): exibe as primeiras 1.000 linhas dos dados contidos na fonte de dados do Tableau.

**E.** [Grade de metadados](#Metadata): exibe os campos na sua fonte de dados como linhas.

[Voltar ao início](#top)

* * *

## Painel esquerdo

O painel esquerdo da página da fonte de dados exibe detalhes sobre seus dados. Os dados aos quais o Tableau Desktop está conectado. Você também pode usar o painel esquerdo para adicionar mais conexões à fonte de dados para criar uniões cruzadas de banco de dados.

- Para dados baseados em arquivo, o painel esquerdo exibe o nome do arquivo e as pastas de trabalho nele existentes.
- Para dados relacionais, o painel esquerdo exibe o servidor, o banco de dados ou esquema e as tabelas no banco de dados.
- Para dados de cubo (multidimensionais), o painel esquerdo não aparece.

## Canvas

Ao se conectar a fontes de dados relacionais e baseadas em arquivo no Tableau, você pode arrastar tabelas para a área da tela para começar a configurar sua fonte de dados. A tela é dividida em duas camadas conceituais: uma camada lógica e uma camada física. Por padrão, a camada lógica é exibida, mostrando os relacionamentos entre tabelas lógicas. Para alternar para uma camada física, clique duas vezes em uma tabela lógica para começar a criar uniões de colunas e linhas entre tabelas na camada física.

As tabelas lógicas podem ter descrições que aparecem em suas dicas de ferramentas. Essas dicas de ferramentas só aparecem na guia Fonte de dados.

Para adicionar uma descrição, selecione uma tabela na tela e clique no ícone de edição (lápis) ao lado da descrição no painel inferior.

![dica de ferramenta de uma tabela com uma descrição do campo e um destaque ao redor da seção de descrição do painel inferior](/tableau/current/pt-br/pro/desktop/pt-br/Img/environ_workspace_datasource_tabledescriptions.png)

Para criação na Web, todos os links em uma descrição estão ativos e podem ser clicados para abrir diretamente.

**Cubos**

Ao trabalhar com fontes de dados de cubo, a seção superior da página da fonte de dados mostrará os catálogos, consultas e cubos disponíveis que você pode usar. Isso permite conectar e analisar dados de fontes de cubo no Tableau.

### Atualizar a fonte de dados

É possível atualizar seus dados quando eles forem alterados, dependendo do tipo de dados aos quais você está conectado. Por exemplo, se você estiver conectado a uma extração de dados, poderá atualizá-la usando o botão **Atualizar** próximo à área Conexão no lado esquerdo do painel.

Para obter mais informações sobre como atualizar as opções, consulte [Atualizar fontes de dados](https://help.tableau.com/current/pro/desktop/pt-br/refreshing_data.htm).

Para obter mais informações sobre a atualização das extrações de dados, consulte [Atualizar extrações](https://help.tableau.com/current/pro/desktop/pt-br/extracting_refresh.htm).

## Grade de dados

Para analisar os campos e as primeiras linhas de dados na fonte de dados do Tableau, use a grade de dados. A grade de dados permite modificações semânticas na fonte de dados do Tableau, como classificar ou ocultar campos, renomear campos, criar cálculos e adicionar aliases. Ao trabalhar na camada lógica, você pode exibir os dados específicos da tabela selecionada.

A camada física exibe dados mesclados resultantes de uniões de colunas e linhas. Para fontes de dados baseadas em arquivos e relacionais do Conector de dados da Web no modo de extração, a grade fornece acesso para extrair dados, incluindo cálculos somente de extração.

- Na camada lógica, você vê os dados da tabela selecionada.
- Na camada física, você vê os dados mesclados com base nas uniões de colunas e linhas.

Selecionar os campos

Para selecionar vários campos na grade, selecione uma coluna e, em seguida, arraste o mouse para selecionar mais colunas.

Para selecionar todos os campos, clique na área no canto superior esquerdo da grade, como neste exemplo.

![Um diagrama que mostra onde clicar no canto superior esquerdo da grade para selecionar todos os campos.](/tableau/current/pt-br/pro/desktop/pt-br/Img/environ_workspace_datasource_preview_click.png)

**Observação:** a grade não aparece para dados de cubo (multidimensionais).

## Grade de metadados

A grade de metadados mostrará os campos da sua fonte de dados como linhas, permitindo analisar a semântica e realizar tarefas, como renomear campos ou ocultar vários campos. Quando estiver conectado a dados de cubo ou de somente uma extração, a grade de metadados será exibida por padrão.