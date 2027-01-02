---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 96d2dd221831318983c5f59d0b24444d79e26131b3bff15fbe2cca7a7b0f0a80
title: Excluir grupos
collection: tableau
version: next
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/next/pt-br/server-linux/groups_delete.md
canonical_url: https://help.tableau.com/v0.0/server-linux/pt-br/groups_delete.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f645c676056055f0929ce89657449a0992063823d1357f18a3e57cfba4d429c3
description: Delete groups on a Tableau site and understand the effects on users.
---
[Pular para o conteúdo principal](#main-content)

# Excluir grupos

Você pode excluir qualquer grupo do servidor com a exceção do grupo Todos os usuários. Quando um grupo é excluído, os usuários são removidos do grupo, mas não são excluídos do servidor.

1. Entre para Tableau Server site como um administrador.
2. No painel de navegação esquerdo, clique em Grupos.
3. Na página Grupos, selecione um ou mais grupos a serem excluídos.
4. Selecione Ações \> Excluir.
    
    ![Página Grupos mostrando dois grupos selecionados e a ação Excluir grupo destacada.](/tableau/next/pt-br/server-linux/pt-br/Img/groups6.png)

## Efeitos da exclusão de grupos

### Grupos em conjuntos de grupos

A partir de Tableau Server 2024.2), grupos podem ser adicionados a conjuntos de grupos. Quando as permissões de conteúdo dependem de um conjunto de grupos, os recursos de conteúdo são avaliados quando os usuários pertencem a todos os grupos do conjunto de grupos. Se um grupo que pertence a um conjunto de grupos for excluído, ele poderá alterar o acesso do usuário ao conteúdo do Tableau quando as permissões de conteúdo dependerem do conjunto de grupos.