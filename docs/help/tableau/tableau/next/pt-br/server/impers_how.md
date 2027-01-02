---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0112b36a245ba86f11139b9064824d94152e1a5f41dd9e61c1bf3b37f88ba3f5
title: Como funciona a representação
collection: tableau
version: next
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/next/pt-br/server/impers_how.md
canonical_url: https://help.tableau.com/v0.0/server/pt-br/impers_how.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 49716a1ae7c48f1f66f5f669750d1f005e780ecb5bed822a2be79dd8ab24f5fd
description: Understand how SQL Server database user impersonation works in Tableau Server.
---
[Pular para o conteúdo principal](#main-content)

# Como funciona a representação

Veja uma ilustração de como funciona a representação do usuário do banco de dados:

![Um diagrama que ilustra como o Tableau Server e o SQL Server interagem para representar visualizadores de pastas de trabalho.](/tableau/next/pt-br/server/pt-br/Img/impersonate.png)

Na ilustração acima, Jane Smith (MyCo\\jsmith) é uma representante de vendas da Costa Oeste e Henry Wilson (MyCo\\hwilson) cobre a Leste.No banco de dados do SQL Server, as permissões da conta de Jane, MyCo\\jsmith, fornecem apenas acesso ao dados da Costa Oeste.A conta de Henry, MyCo\\hwilson, pode acessar apenas os dados da Costa Leste.

Uma exibição foi criada, mostrando dados do país inteiro.Ela tem um conexão ativa com um banco de dados do SQL Server.Ambos os usuários entram no Tableau Server e clicam na exibição.O Tableau Server se conecta ao SQL Server usando uma conta de banco de dados com a permissão IMPERSONATE para a conta de banco de dados de cada usuário.Essa conta atua em nome da conta de banco de dados de cada usuário.

Quando a exibição é mostrada, ela é restringida pelas permissões de banco de dados individuais de cada usuário. Jane vê somente os dados de vendas da Costa Oeste; Henry vê apenas os dados da Costa Leste.

**Observação:**o Tableau Bridge não oferece suporte à representação de SQL usando SQL inicial.