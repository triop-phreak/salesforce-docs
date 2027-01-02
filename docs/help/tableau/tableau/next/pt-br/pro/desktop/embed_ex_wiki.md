---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 297616d09a8a168b0960b0001efddaf32e6e6afd032dcaa1b79e8642dbc9b99b
title: Inserir exibições em wikis
collection: tableau
version: next
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/next/pt-br/pro/desktop/embed_ex_wiki.md
canonical_url: https://help.tableau.com/v0.0/pro/desktop/pt-br/embed_ex_wiki.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 37ce521885248597e9706e4a76c5077e0c375f5d884da5b0c8e96961b54707c5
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
    
    ![Uma página de logon do Tableau com campos para nome de usuário e senha.](/tableau/next/pt-br/pro/desktop/pt-br/Img/embedded14.png)