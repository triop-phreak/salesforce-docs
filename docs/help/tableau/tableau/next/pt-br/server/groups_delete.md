---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c429c76ae2c4d8583e69bcce43a924d75aa9a0191efbbfd73fee55e4f35370f3
title: Excluir grupos
collection: tableau
version: next
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/next/pt-br/server/groups_delete.md
canonical_url: https://help.tableau.com/v0.0/server/pt-br/groups_delete.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a8885ae441613edd29c5bc93d04c554ab2d6836a5df12ff5b07a7c6ba8385ba9
description: Delete groups on a Tableau site and understand the effects on users.
---
[Pular para o conteúdo principal](#main-content)

# Excluir grupos

Você pode excluir qualquer grupo do servidor com a exceção do grupo Todos os usuários. Quando um grupo é excluído, os usuários são removidos do grupo, mas não são excluídos do servidor.

1. Entre para Tableau Server site como um administrador.
2. No painel de navegação esquerdo, clique em Grupos.
3. Na página Grupos, selecione um ou mais grupos a serem excluídos.
4. Selecione Ações \> Excluir.
    
    ![Página Grupos mostrando dois grupos selecionados e a ação Excluir grupo destacada.](/tableau/next/pt-br/server/pt-br/Img/groups6.png)

## Efeitos da exclusão de grupos

### Grupos em conjuntos de grupos

A partir de Tableau Server 2024.2), grupos podem ser adicionados a conjuntos de grupos. Quando as permissões de conteúdo dependem de um conjunto de grupos, os recursos de conteúdo são avaliados quando os usuários pertencem a todos os grupos do conjunto de grupos. Se um grupo que pertence a um conjunto de grupos for excluído, ele poderá alterar o acesso do usuário ao conteúdo do Tableau quando as permissões de conteúdo dependerem do conjunto de grupos.