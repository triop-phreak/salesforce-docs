---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c8c3ca35830f166fe36ad49e71f83c6e8f775a266c67169b8aca44be2124c8a4
title: Inserir imagens de exibições do Tableau Server
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/pro/desktop/embed_ex_img.md
canonical_url: https://help.tableau.com/current/pro/desktop/pt-br/embed_ex_img.htm
source_site: help.tableau.com
content_type: documentation
content_hash: eef1905f66cf8bbb98728afaeffd01b46d718932d65ae377eb772b75132ad905
description: Embed a non-interactive image of a Tableau Server view into a webpage.
products:
  - Tableau Server
---
[Pular para o conteúdo principal](#main-content)

# Inserir imagens de exibições do Tableau Server

Além de inserir uma exibição em um `<script>` ou em uma marca `<iframe>`, você também pode inserir a exibição como uma imagem. Ao inserir uma imagem, a exibição não torna-se interativa; contudo, é atualizada toda vez que a página carregar completamente, exibindo os dados mais recentes.

**Observação:** essa abordagem funciona apenas se os usuários que acessam a imagem inserida tiverem uma sessão de navegador da Web ativa com o Tableau Server e fizerem o logon automaticamente usando o Active Directory.

1. Navegue até a página em que você deseja inserir a imagem.
2. Edite a página e adicione uma marca `<img>` onde a origem é a URL obtida ao clicar em Compartilhar em uma exibição e depois em Copiar link. Por exemplo:
    
    <img src="http://tableauserver/views/Date-Time/DateCalcs.png" 
    width="900" height="700">