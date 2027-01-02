---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5486a4359daef9f2301c5b3da65ce898569fa4d51d55e5da18427292a2a937de
title: Atualizar parâmetros em uma história com dados do Tableau
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/public/desktop/data_stories_parameter_refresh.md
canonical_url: https://help.tableau.com/current/public/desktop/pt-br/data_stories_parameter_refresh.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 80b93f4804a160797001a4db70b3e1502677498db855df3c03b36f56ac4a0d66
description: Feature retired.
products:
  - Tableau Cloud
  - Tableau Desktop
---
[Pular para o conteúdo principal](#main-content)

# Atualizar parâmetros em uma história com dados do Tableau

**Mudanças importantes para Histórias de dados do Tableau**

As Histórias de dados do Tableau serão descontinuadas em Tableau Desktop, Tableau Cloud e Tableau Server em janeiro de 2025 (2025.1). Com os avanços nas tecnologias de linguagem natural, estamos desenvolvendo uma interface aprimorada que tornará mais fácil fazer perguntas sobre seus dados e ficar por dentro das mudanças. Para obter mais informações, veja [Como o Tableau Pulse com tecnologia Tableau AI está reimaginando a experiência de dados](https://www.tableau.com/pt-br/blog/tableau-pulse-and-tableau-ai)

Se você adicionou um parâmetro ao seu painel e está usando Histórias com dados, notará que clicar no parâmetro atualiza sua visualização, mas não a história. Isso acontece porque o parâmetro não atualiza os dados subjacentes como um filtro faz.

Para atualizar sua História com dados do Tableau com os dados do parâmetro, adicione um botão "atualizar" ao seu painel que atualiza a história para alinhamento com o parâmetro.

1. Criar uma nova planilha na pasta de trabalho.
2. Crie um Campo calculado na nova planilha com as seguintes informações:

> > Nome: Atualizar
> > 
> > Conteúdo: "atualizar"

![Um campo calculado chamado "Atualizar" e contém a palavra "atualizar"](/tableau/current/pt-br/public/desktop/pt-br/Img/data_stories_parameter_calcfield.png)

1. Clique em OK e arraste o novo campo calculado (Atualizar) para sua nova planilha.
2. Clique com o botão direito do mouse no campo e clique em Mostrar cabeçalho para ocultar o cabeçalho.

![O menu aberto para Atualizar com “Mostrar cabeçalho” selecionado.](/tableau/current/pt-br/public/desktop/pt-br/Img/data_stories_parameter_showheader.png)

1. Escolha uma forma para o seu botão.

![O menu aberto para Marcar com Quadrado selecionado.](/tableau/current/pt-br/public/desktop/pt-br/Img/data_stories_parameter_shape.png)

1. Retorne ao seu painel e arraste a planilha que contém o botão de atualização para seu painel ao lado do parâmetro.
2. Passe o mouse sobre o botão, selecione Mais opções e clique em Título para ocultar o título.
3. Passe o mouse sobre o botão e clique em Usar como filtro.

![O objeto é selecionado, o ícone do filtro é clicado e “Usar como filtro” é selecionado.](/tableau/current/pt-br/public/desktop/pt-br/Img/data_stories_parameter_refreshfilter.png)

1. Ajuste seu parâmetro e clique no novo botão de atualização. O botão atualiza sua história para alinhar com o parâmetro.