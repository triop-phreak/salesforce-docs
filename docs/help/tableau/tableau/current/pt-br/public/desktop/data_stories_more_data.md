---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d9f63aa18376b48667ad918773e8780a84ee486bce13a3ef138e4e6c6ed8486a
title: Adicionar mais dados à sua história com dados do Tableau
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/public/desktop/data_stories_more_data.md
canonical_url: https://help.tableau.com/current/public/desktop/pt-br/data_stories_more_data.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 58755f6f7e19625663627e09842a1a372fa5ea80676389869f7b3ad96cbdf276
description: Feature retired.
products:
  - Tableau Cloud
  - Tableau Desktop
---
[Pular para o conteúdo principal](#main-content)

# Adicionar mais dados à sua história com dados do Tableau

**Mudanças importantes para Histórias de dados do Tableau**

As Histórias de dados do Tableau serão descontinuadas em Tableau Desktop, Tableau Cloud e Tableau Server em janeiro de 2025 (2025.1). Com os avanços nas tecnologias de linguagem natural, estamos desenvolvendo uma interface aprimorada que tornará mais fácil fazer perguntas sobre seus dados e ficar por dentro das mudanças. Para obter mais informações, veja [Como o Tableau Pulse com tecnologia Tableau AI está reimaginando a experiência de dados](https://www.tableau.com/pt-br/blog/tableau-pulse-and-tableau-ai)

Atualmente, as histórias com dados são compatíveis com histórias com duas dimensões e uma medida, ou uma dimensão e até 10 medidas. Se você quiser escrever sobre dados que não precisa mostrar em seu painel, use uma planilha oculta para simplificar seu painel. Se você quiser adicionar mais de duas dimensões à sua história, concatene as dimensões ou crie várias histórias de dados e empilhe-as.  
  

## Use uma planilha oculta

Se você tiver dados que deseja incluir em uma História com dados do Tableau e não precisar mostrar todos os dados que geraram as informações, poderá usar uma planilha oculta para trazer medidas e dimensões adicionais para sua história sem sobrecarregar o painel.  
  

1. Arraste o objeto História com dados para seu painel para ver em quais planilhas você pode escrever na caixa de diálogo História com dados. Neste exemplo, há duas planilhas disponíveis para escrever.  
      
    ![Caixa de diálogo História com dados mostrando duas planilhas disponíveis: Turismo por país/região e Turismo ao longo do tempo.](/tableau/current/pt-br/public/desktop/pt-br/Img/data_story_configure_view.png)

1. Traga outra fonte de dados, como "População", navegando até o menu à esquerda, selecionando Flutuante e arrastando essa planilha para o painel.  
      
    ![Caixa de diálogo História com dados mostrando três planilhas disponíveis: População, Turismo por país/região e Turismo ao longo do tempo.](/tableau/current/pt-br/public/desktop/pt-br/Img/data_stories_hidden_3.png)

A caixa de diálogo História com dados é atualizada com a nova fonte de dados disponível.  

1. Clique em Layout e ajuste o tamanho para 1 x 1 para ocultar a planilha, mas mantenha os dados subjacentes em sua história.  
      
    ![A guia Painel com Flutuante selecionado.](/tableau/current/pt-br/public/desktop/pt-br/Img/data_stories_hidden_1.1.png)

Agora você pode configurar suas histórias usando esta planilha oculta.  

**Observação:** pode ser necessário desmarcar elementos de legenda adicionais para manter a planilha oculta.  

## Concatenar dimensões

Se seus dados contiverem três dimensões e uma medida e forem uma História discreta , você poderá concatenar (vincular) duas dessas dimensões criando um campo calculado.  
  

1. Na planilha que você deseja usar em sua história, clique em Análise e selecione Criar campo calculado.
2. Dê um nome ao campo calculado e use a fórmula a seguir para criar seu cálculo, usando o sinal + para unir as dimensões.  
    \[Dimensão 1\] + \[Dimensão 2\]  
      
    ![Uma caixa de cálculo que diz "\[População 0-14\]+\[População 15-64\]"](Img/data_stories_concatenate.png)

> [!TIP]
> 
> **Dica:** arraste suas dimensões para a caixa Campo calculado e coloque-as na fórmula.  

1. Clique em OK.
2. Arraste seu novo campo calculado para o painel Detalhe para torná-lo acessível em sua história com dados.

## Empilhe várias histórias com dados

Escreva sobre mais medidas e dimensões criando várias Histórias com dados e empilhando-as verticalmente ou horizontalmente em seu painel.  

Por exemplo, se você quiser criar uma história sobre receita real versus receita de referência, poderá criar duas histórias diferentes - uma com a receita real e a primeira referência e outra com a receita real e a segunda referência - e compará-las.