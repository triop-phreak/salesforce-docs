---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 86cb7c7e8484046dd86159e20fbacd7804880c5cff2493a929e39fe6c573ae3b
title: Representação do SQL Server
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server-linux/impers.md
canonical_url: https://help.tableau.com/current/server-linux/pt-br/impers.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 125898b4629ab5dfcb52dfce727460bb901392effb7f478641c4eef336be9aca
description: Understand SQL Server impersonation, letting Tableau query on behalf of database users.
---
[Pular para o conteúdo principal](#main-content)

# Representação do SQL Server

A representação no contexto do Tableau Server significa permitir que uma conta de usuário atue em nome de outra conta de usuário. Você pode configurar o Tableau e o Microsoft SQL Server para executarem a representação de usuários de banco de dados, de modo que a conta de banco de dados do SQL Server usada pelo Tableau Server faz consultas em nome dos usuários do banco de dados do SQL Server, que também são usuários do Tableau.

O principal benefício desse recurso é que ele permite aos administradores implementar e controlar a respectiva política de segurança de dados em um local: nos respectivos bancos de dados. Quando os usuários do Tableau acessam uma exibição com uma conexão ativa com um banco de dados do SQL Server, a exibição mostra apenas o que as permissões de banco de dados dos usuários permitem que eles vejam. Um benefício adicional é que os usuários não precisam responder a uma solicitação de logon do banco de dados quando abrirem a exibição. Além disso, os editores da pasta de trabalho não precisam depender de filtros específicos de usuário para restringir o que é visto nas exibições.

## Outros artigos nesta seção