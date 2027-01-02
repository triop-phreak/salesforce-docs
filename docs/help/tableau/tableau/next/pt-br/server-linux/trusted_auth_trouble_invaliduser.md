---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 52c95166fe6e94934d8e67ff7cea78fb97d0ef8bb3b3a4ecd5a0732d41d7132a
title: Usuário inválido (SharePoint ou C#)
collection: tableau
version: next
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/next/pt-br/server-linux/trusted_auth_trouble_invaliduser.md
canonical_url: https://help.tableau.com/v0.0/server-linux/pt-br/trusted_auth_trouble_invaliduser.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 949bcb7528b54bfe89729d23662be3d2a2c9e4fc244ef1f271c9ecb6c5946e0c
description: Resolve the Invalid User error in SharePoint or C# trusted authentication.
---
[Pular para o conteúdo principal](#main-content)

# Usuário inválido (SharePoint ou C#)

Você poderá encontrar esse erro se tiver configurado o Tableau Server para autenticação confiável.

O código de exemplo para a .dll do SharePoint faz referência à seguinte solicitação GET:

SPContext.Current.Web.CurrentUser.Name

A solicitação acima retornará o nome para exibição do usuário atual do Windows Active Directory. Se desejar usar a ID de logon, você precisará alterar o código para:

SPContext.Current.Web.CurrentUser.LoginName

Após fazer a alteração, recompile a .dll do SharePoint.