---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: def4b2a4fb1ccc16cdbcacd9dcd586fb796a7d6c928354ff7c26550c500edfff
title: Criar relacionamentos de medidas personalizadas em suas Histórias com dados do Tableau
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/public/desktop/data_stories_relationship_story.md
canonical_url: https://help.tableau.com/current/public/desktop/pt-br/data_stories_relationship_story.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0918784ccc16845e90d94ee77bfb7ad342ec914ffc6d931336871ca0d85eb486
description: Feature retired.
products:
  - Tableau Cloud
  - Tableau Desktop
---
[Pular para o conteúdo principal](#main-content)

# Criar relacionamentos de medidas personalizadas em suas Histórias com dados do Tableau

**Mudanças importantes para Histórias de dados do Tableau**

As Histórias de dados do Tableau serão descontinuadas em Tableau Desktop, Tableau Cloud e Tableau Server em janeiro de 2025 (2025.1). Com os avanços nas tecnologias de linguagem natural, estamos desenvolvendo uma interface aprimorada que tornará mais fácil fazer perguntas sobre seus dados e ficar por dentro das mudanças. Para obter mais informações, veja [Como o Tableau Pulse com tecnologia Tableau AI está reimaginando a experiência de dados](https://www.tableau.com/pt-br/blog/tableau-pulse-and-tableau-ai)

Você pode criar uma história de relacionamento em História com dados do Tableau para ver como os dados se comparam a outro conjunto de dados. Para construir uma história de relacionamento, você deve ter pelo menos duas medidas e uma dimensão. Os dados que você deseja comparar geralmente são agrupados em uma coluna de dados chamada algo como "Ano" ou "Mês", com valores como "2022" ou "Março".

Você pode [Criar um campo calculado simples](https://help.tableau.com/current/pro/desktop/pt-br/calculations_calculatedfields_formulas.htm) para separar "2022" de "2021" (ou março de fevereiro), para poder comparar os dois períodos em uma história de relacionamento.  
  

1. Comece na planilha que você deseja usar em sua História com dados.
2. Clique em Análise e selecione Criar campo calculado.
3. Crie um campo calculado como "Período atual".  
      
    ![Um campo calculado que diz: If DATETRUNC ('year', \[Year\])= {MAX(DATETRUNC('year', \[Year\]))} THEN \[Number of Records\] END](Img/data_stories_calcfield_current.png)

> [!TIP]
> 
> **Dica:** siga a estrutura do campo calculado mostrado aqui, mas substitua seus próprios nomes de dimensão ou medida (texto laranja).  

1. Crie um campo calculado como "Período anterior".  
      
    ![Um campo calculado que diz: If DATETRUNC ('year', \[Year\])= DATEADD('year', -1, {MAX(DATETRUNC('year', \[Year\]))}) THEN \[Number of Records\] END](Img/data_stories_calcfield_previous.png)

1. Arraste as novas medidas para a marca Detalhe.
2. No seu painel, clique na história e adicione as duas novas medidas às suas Histórias com dados.  
      
    ![Caixa de diálogo História com dados aberta na guia Campo com dimensões e medidas disponíveis.](/tableau/current/pt-br/public/desktop/pt-br/Img/data_stories_calcfield_addnew.png)

1. No seu painel, clique no ícone Configurações no canto superior esquerdo do objeto Histórias com dados.
2. Na caixa de diálogo Histórias com dados, clique na guia Campos.
3. Configure uma história de relacionamento com as duas medidas personalizadas.  
      
    ![A caixa de diálogo de configurações de Histórias com dados é aberta na guia Relacionamentos. A caixa Atual/Mais recente vs Período anterior está marcada. As medidas relacionadas são SUM(Período Anterior) e SUM(Período Atual).](/tableau/current/pt-br/public/desktop/pt-br/Img/data_stories_set_relationship.png)

1. Clique em Salvar.

Sua história agora escreve frases que comparam as medidas personalizadas.