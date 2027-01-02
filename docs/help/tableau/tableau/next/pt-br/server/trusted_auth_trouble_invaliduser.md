---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a968e9ac1109a060cb4c9e9e4c948c1877744f68c4716c40245db4572b56896d
title: Usuário inválido (SharePoint ou C#)
collection: tableau
version: next
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/next/pt-br/server/trusted_auth_trouble_invaliduser.md
canonical_url: https://help.tableau.com/v0.0/server/pt-br/trusted_auth_trouble_invaliduser.htm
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