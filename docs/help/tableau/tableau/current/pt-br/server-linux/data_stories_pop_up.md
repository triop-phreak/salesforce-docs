---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 81ee7504756a4393b1b4df169c5eb93ade77e50db5db220ff64ca9b4c761e5f9
title: Adicionar um pop-up de Histórias com dados do Tableau ao painel
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server-linux/data_stories_pop_up.md
canonical_url: https://help.tableau.com/current/server-linux/pt-br/data_stories_pop_up.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 573601d27f58ce15141fe44998d02bbb8a104a1b9b321cf93fea278826dddd4d
description: Feature retired.
products:
  - Tableau Cloud
  - Tableau Desktop
---
[Pular para o conteúdo principal](#main-content)

# Adicionar um pop-up de Histórias com dados do Tableau ao painel

**Mudanças importantes para Histórias de dados do Tableau**

As Histórias de dados do Tableau serão descontinuadas em Tableau Desktop, Tableau Cloud e Tableau Server em janeiro de 2025 (2025.1). Com os avanços nas tecnologias de linguagem natural, estamos desenvolvendo uma interface aprimorada que tornará mais fácil fazer perguntas sobre seus dados e ficar por dentro das mudanças. Para obter mais informações, veja [Como o Tableau Pulse com tecnologia Tableau AI está reimaginando a experiência de dados](https://www.tableau.com/pt-br/blog/tableau-pulse-and-tableau-ai)

Você pode colocar uma História com dados do Tableau em uma janela pop-up que permite aos usuários abrir uma história, lê-la e fechá-la quando terminarem. Essa é uma ótima maneira de economizar espaço sendo usado por painéis já estabelecidos ou de reduzir a confusão e informações em um painel.

1. [Adicionar Histórias com dados do Tableau a um painel](https://help.tableau.com/current/server-linux/pt-br/data_stories_create.htm).
2. Defina o contêiner como Flutuante clicando no menu e selecionando Flutuante.

> [!TIP]
> 
> **Dica:** outra maneira de definir o contêiner como Flutuante é manter pressionada a tecla shift enquanto arrasta o contêiner para o painel.

1. Navegue até a guia Layout na coluna da esquerda e defina a cor de fundo para branco.

![O painel Layout com o plano de fundo definido como 100% e branco.](/tableau/current/pt-br/server-linux/pt-br/Img/data_stories_white_background.png)

1. Clique no menu associado ao seu contêiner flutuante para mostrar suas configurações e selecione Adicionar botão Mostrar/Ocultar. Isso cria um ícone "X" que permite mostrar ou ocultar sua história.

![Uma história de dados com um grande ícone X que permite que os usuários ocultem a história.](/tableau/current/pt-br/server-linux/pt-br/Img/data_stories_x.png)

**Observação:** se sua história estiver selecionada, seu botão será parcialmente obscurecido pelas opções da barra lateral que fazem parte do objeto História com dados. Clique em qualquer lugar fora da história para revelar o botão.

1. Passe o mouse sobre o ícone "X" para mostrar instruções para abrir ou fechar a história. Neste exemplo, você está sendo solicitado a pressionar a tecla Alt ao mesmo tempo em que clica no ícone "X".

![Um objeto História com dados com um grande ícone X que permite aos usuários ocultar a história e uma dica de ferramenta que diz “Ocultar História com dados” (Alt+clique para ocultar)](/tableau/current/pt-br/server-linux/pt-br/Img/data_stories_hide_story.png)

1. Recolha a história clicando no ícone "X" ao mesmo tempo em que pressiona a tecla indicada em seu prompt.

A história é recolhida, mas o menu permanece no painel para que o usuário possa expandir a história quando necessário. Você pode mover sua história flutuante e recolhível pelo painel conforme desejado.