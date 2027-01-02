---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 877e7e5e39b5c54b8168098db6b982d5becb6074452b0329d227eb4b86a8e2f2
title: "Definir as configurações da história com dados do Tableau: exibição"
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server-linux/data_stories_display.md
canonical_url: https://help.tableau.com/current/server-linux/pt-br/data_stories_display.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e7d5ec2b2a9879e0a7a266dcf1af9abede77c06df8fb3694329e796314829a58
description: Feature retired.
products:
  - Tableau Cloud
  - Tableau Desktop
---
[Pular para o conteúdo principal](#main-content)

# Definir as configurações da história com dados do Tableau: exibição

**Mudanças importantes para Histórias de dados do Tableau**

As Histórias de dados do Tableau serão descontinuadas em Tableau Desktop, Tableau Cloud e Tableau Server em janeiro de 2025 (2025.1). Com os avanços nas tecnologias de linguagem natural, estamos desenvolvendo uma interface aprimorada que tornará mais fácil fazer perguntas sobre seus dados e ficar por dentro das mudanças. Para obter mais informações, veja [Como o Tableau Pulse com tecnologia Tableau AI está reimaginando a experiência de dados](https://www.tableau.com/pt-br/blog/tableau-pulse-and-tableau-ai)

Você pode configurar como o texto é exibido em sua História com dados do Tableau, como cor e tamanho da fonte. Você também pode escolher se sua história usa listas com marcadores ou parágrafos.

## Configure a exibição da sua história

1. [Adicionar Histórias com dados do Tableau a um painel](https://help.tableau.com/current/server-linux/pt-br/data_stories_create.htm).
2. No seu painel, clique no ícone Configurações no canto superior esquerdo do objeto Histórias com dados.
3. Na caixa de diálogo Histórias com dados, clique na guia Exibição.
4. Escolha se deseja que a estrutura da sua história seja Tópicos ou Parágrafos.
5. Escolha o Tamanho da fonte.
6. Escolha cores para representar mudanças boas e ruins (disponíveis para histórias contínuas).
7. Escolha se deseja usar o Pedido dinâmico.
8. Escolha se deseja usar uma Exibição condensada.
9. Clique em Salvar.

## Entenda quando usar as configurações de exibição da história

Para usar cores, a história deve ser contínua. Ao usar cores, você pode escolher cores da paleta para representar mudanças boas e mudanças ruins. Para que sua história saiba se uma mudança é boa ou ruim, você deve atribuir significado a valores maiores na guia Características . Para obter mais informações, consulte [Definir as configurações de História com dados do Tableau: características](https://help.tableau.com/current/server-linux/pt-br/data_stories_characteristics.htm). Depois de configurar sua exibição, os estilos e cores são aplicados em sua história com base nos limites da linha de tendência ou análise de segmento.

Se você ativar o Ordenamento dinâmico, as informações para medidas em uma história serão ordenadas dinamicamente do melhor ao pior valor médio. Se você já tem um pedido que deseja manter, desative o Pedido dinâmico.

Se você ativar a Visualização condensada, o espaço adicional será removido da sua história. Isso é útil se você não tiver muito espaço extra em seu painel ou quando tiver vários objetos de História com dados em um painel.