---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c8560e112ec3795ae9b59059421f473aa2f5fac584712eb4d0ec897811fdc03e
title: Usar um cálculo de tabela em uma história com dados do Tableau
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/public/desktop/data_stories_table_calculation.md
canonical_url: https://help.tableau.com/current/public/desktop/pt-br/data_stories_table_calculation.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9550128ca5bd540db88781e7566e71b8955cd3510f0ba032f705a43e694f9feb
description: Feature retired.
products:
  - Tableau Cloud
  - Tableau Desktop
---
[Pular para o conteúdo principal](#main-content)

# Usar um cálculo de tabela em uma história com dados do Tableau

**Mudanças importantes para Histórias de dados do Tableau**

As Histórias de dados do Tableau serão descontinuadas em Tableau Desktop, Tableau Cloud e Tableau Server em janeiro de 2025 (2025.1). Com os avanços nas tecnologias de linguagem natural, estamos desenvolvendo uma interface aprimorada que tornará mais fácil fazer perguntas sobre seus dados e ficar por dentro das mudanças. Para obter mais informações, veja [Como o Tableau Pulse com tecnologia Tableau AI está reimaginando a experiência de dados](https://www.tableau.com/pt-br/blog/tableau-pulse-and-tableau-ai)

Você pode usar um Cálculo de tabela como uma medida em uma História com dados do Tableau, além da medida usada para criar o cálculo de tabela.

1. No cartão Marcas, clique no lado direito do seu campo para abrir um menu e clique em Cálculo rápido de tabela.  
      
    ![O menu que é aberto quando você clica com o botão direito do mouse em um campo no cartão Marcas. Cálculo de tabela rápido é selecionado.](/tableau/current/pt-br/public/desktop/pt-br/Img/data_stories_quick_tablecalc.png)

1. Depois de criar seu cálculo de tabela, arraste-o para Medidas no painel Dados e renomeie-o.  
      
    ![Uma animação de arrastar o cálculo da divisória para o painel Dados.](/tableau/current/pt-br/public/desktop/pt-br/Img/data_stories_tablecalc_1.gif)

1. Arraste sua medida original (por exemplo, Vendas) de volta para a divisória Linhas e arraste seu novo cálculo (por exemplo, Soma de vendas) para a Dica de ferramenta. Sua visualização pode permanecer a mesma, mas agora você tem acesso à nova medida.  
      
    ![Uma animação de arrastar a medida para a divisória.](/tableau/current/pt-br/public/desktop/pt-br/Img/data_stories_tablecalc_2.gif)

1. Vá para o seu painel e arraste o objeto História com dados para o painel. Ambas as medidas aparecem ao criar sua história.