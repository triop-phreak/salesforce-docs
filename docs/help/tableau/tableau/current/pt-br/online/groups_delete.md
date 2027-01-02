---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7fc103cbcca40aa3d1f268bdabc0cae5798225a6699481088b2ef64c4e9b1b05
title: Excluir grupos
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/online/groups_delete.md
canonical_url: https://help.tableau.com/current/online/pt-br/groups_delete.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6f7133ac4c9cccfa7852a5996b96f191138a94ad5c673338306b84f5d0ab1f7b
description: Delete groups on a Tableau site and understand the effects on users.
---
[Pular para o conteúdo principal](#main-content)

# Excluir grupos

Você pode excluir qualquer grupo com a exceção do grupo Todos os usuários. Quando um grupo é excluído, os usuários são removidos do grupo, mas não são excluídos do site.

1. Entre para Tableau Cloud como administrador do site.
2. No painel de navegação esquerdo, clique em Grupos.
3. Na página Grupos, selecione um ou mais grupos a serem excluídos.
4. Selecione Ações \> Excluir.
    
    ![Página Grupos mostrando dois grupos selecionados e a ação Excluir grupo destacada.](/tableau/current/pt-br/online/pt-br/Img/groups6.png)

## Efeitos da exclusão de grupos

### Grupos com acesso sob demanda

A partir de outubro de 2023, alguns sites poderão habilitar o recurso de acesso sob demanda para grupos. Quando você exclui um ou mais grupos com o recurso de acesso sob demanda habilitado, qualquer conteúdo incorporado do Tableau que estava acessível a usuários não provisionados em seu site não poderá mais acessar o conteúdo.

### Grupos em conjuntos de grupos

A partir de Junho de 2024 (Tableau 2024.2), grupos podem ser adicionados a conjuntos de grupos. Quando as permissões de conteúdo dependem de um conjunto de grupos, os recursos de conteúdo são avaliados quando os usuários pertencem a todos os grupos do conjunto de grupos. Se um grupo que pertence a um conjunto de grupos for excluído, ele poderá alterar o acesso do usuário ao conteúdo do Tableau quando as permissões de conteúdo dependerem do conjunto de grupos.