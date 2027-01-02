---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: bf30e154a065e68fd440e2fc57014067451f33efc00de76e2db8d603c908d63a
title: Inserir exibições em wikis
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/pro/desktop/embed_ex_wiki.md
canonical_url: https://help.tableau.com/current/pro/desktop/pt-br/embed_ex_wiki.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d5eb3a293605b454e80df8954d859e5bbd2dc0ee778f6abef5aa9db0b893f2c6
description: Embed a Tableau view into a wiki page using an iframe tag.
products:
  - Tableau Cloud
  - Tableau Server
---
[Pular para o conteúdo principal](#main-content)

# Inserir exibições em wikis

Você pode inserir facilmente uma exibição em um wiki ou em outra página da Web, bastando colocar a exibição dentro de uma marca `<iframe>`.

1. Navegue até a página wiki na qual deseja inserir uma exibição.
2. Edite a página e adicione um `<iframe>` onde a origem é a URL obtida ao clicar em Compartilhar em uma exibição e depois em Copiar link. Por exemplo:
    
    <iframe src="http://myserver/views/Date-Time/DateCalcs?:embed=yes&:toolbar=no" 
    width="800" height="600"></iframe>
3. Salve as alterações.
    
    Se você utiliza o Tableau Server e tanto ele quanto o wiki estiverem configurados para usar o Active Directory para autenticar automaticamente os usuários, eles verão a exibição imediatamente. Caso contrário, será solicitado que os usuários façam logon antes que possam ver a exibição.
    
    ![Uma página de logon do Tableau com campos para nome de usuário e senha.](/tableau/current/pt-br/pro/desktop/pt-br/Img/embedded14.png)