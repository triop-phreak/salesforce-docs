---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ceca7e53477dad9b23f884ec78d074f3d6400b964a08937d32cf74401b2528a9
title: Agrupar seus dados
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/public/desktop/sortgroup_groups_creating.md
canonical_url: https://help.tableau.com/current/public/desktop/pt-br/sortgroup_groups_creating.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 29dc45e021daca870d577090c7c17a5d8f557b66e7098b59ddd186cd54fa222e
description: Create groups to combine related members in a field.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Pular para o conteúdo principal](#main-content)

# Agrupar seus dados

Você pode criar um grupo para combinar os membros relacionados em um campo.Por exemplo, se você estiver trabalhando com uma exibição que mostra a pontuação média em provas por disciplina, você pode agrupar certas disciplinas para criar categorias de disciplina.As disciplinas Inglês e História podem ser combinadas em um grupo chamado Ciências Humanas, enquanto Biologia e Física podem ser agrupadas como Ciências Naturais.

Os grupos são úteis para corrigir erros de dados (por exemplo, combinar CA, Calif. e Califórnia em um ponto de dados), bem como para responder a perguntas do tipo "E se?" digitar perguntas (por exemplo, "E se combinássemos as regiões Leste e Oeste?).

## Criar um grupo

Há diversas maneiras de criar um grupo.É possível criar um grupo a partir de um campo no painel **Dados** ou ao selecionar dados na exibição e clicar no ícone de grupo.

### Criar um grupo selecionando dados na exibição

1. Na exibição, selecione um ou mais pontos de dados e, em seguida, na dica de ferramenta exibida, clique no ícone de grupo ![Um ícone de clipe de papel e um ícone de menu de contexto.](/tableau/current/pt-br/public/desktop/pt-br/Img/ad-hoc1.png).
    
    **Observação**: você também pode selecionar o ícone de grupo na barra de ferramentas, na parte superior da área de trabalho.
    
    Se houver vários níveis de detalhe na exibição, você deve selecionar um nível para agrupar os membros.É possível selecionar para agrupar todas as dimensões ou apenas uma.

### Criar um grupo a partir de um campo no painel Dados

1. No painel **Dados**, clique com o botão direito do mouse no campo e selecione **Criar** > **Grupo**.
    
    ![Um campo no painel de dados com um menu de contexto mostrando onde agrupar campos ou criar um campo calculado.](/tableau/current/pt-br/public/desktop/pt-br/Img/ad-hoc4.png)
2. Na caixa de diálogo Criar grupo, selecione os diversos membros que você deseja agrupar e, em seguida, clique em Grupo.
    
    ![Uma caixa de diálogo de edição de grupo com três grupos: armazenamento, suprimentos e tabelas.](/tableau/current/pt-br/public/desktop/pt-br/Img/ad-hoc6.png)

Os membros selecionados são reunidos em um único grupo.Um nome padrão é criado usando os nomes de membro agrupados.

Para renomear o grupo, selecione-o na lista e clique em Renomear.

**Dica**: você pode pesquisar membros usando a opção **Localizar** perto da parte inferior direita na caixa de diálogo.(somente Tableau Desktop)

![Uma caixa de diálogo de edição de grupo.](/tableau/current/pt-br/public/desktop/pt-br/Img/ad-hoc7.png)

## Incluir um grupo Outros

Ao criar grupos no Tableau, você tem a opção de agrupar todos os membros restantes ou os não agrupados em um grupo Outros.

A opção Incluir Outros é útil para destacar determinados grupos ou comparar grupos específicos com todo o resto.Por exemplo, se você tiver uma exibição que mostre a categoria de produto vendas vs. lucro, pode ser útil destacar as categorias de alto e baixo desempenho na exibição e agrupar todas as outras categorias em um grupo "Outros".

<table><colgroup><col><col></colgroup><tbody><tr><th>Inclui "Outros"</th><th>Não inclui Outros</th></tr><tr><td><img src="https://help.tableau.com/current/public/desktop/pt-br/Img/ad-hoc24.png" alt="Um gráfico de dispersão é usado para ilustrar a correlação entre lucro e vendas entre três categorias de desempenho: alto, baixo e outros."></td><td><img src="https://help.tableau.com/current/public/desktop/pt-br/Img/ad-hoc25.png" alt="Um gráfico de dispersão ilustra a correlação entre lucro e vendas em oito categorias de produtos."></td></tr></tbody></table>

**Para incluir um grupo Outros:**

1. No painel **Dados**, clique com o botão direito do mouse no campo e selecione Editar grupo.
2. Na caixa de diálogo Editar grupo, selecione Incluir "Outros".
    
    ![Uma caixa de diálogo de edição de grupo com uma lista de três grupos: Outros, Alto desempenho e Baixo desempenho.](/tableau/current/pt-br/public/desktop/pt-br/Img/ad-hoc23.png)

## Editar um grupo

Depois de criar um campo agrupado, você pode adicionar e remover membros dos grupos, criar novos grupos, alterar os nomes de grupos padrão e alterar o nome do campo agrupado.Você pode fazer algumas alterações diretamente na exibição e outras pela caixa de diálogo Editar grupo.

**Para adicionar membros a um grupo existente:**

- No painel **Dados**, clique com o botão direito do mouse no campo e, em seguida, clique em Editar grupo.
    
    ![Um campo no painel de dados com um menu de contexto mostrando onde selecionar Editar grupo.](/tableau/current/pt-br/public/desktop/pt-br/Img/ad-hoc8.png)
- Na caixa de diálogo Editar grupo, selecione um ou mais membros e arraste-os para o grupo desejado.
- Clique em OK.

**Para remover membros de um grupo existente:**

- No painel **Dados**, clique com o botão direito do mouse no campo e, em seguida, clique em Editar grupo.
- Na caixa de diálogo Editar grupo, selecione um ou mais membros e, em seguida, clique em Desagrupar.
    
    Os membros são removidos do grupo atual.Se você tiver um grupo Outros, os membros serão adicionados nele.
- Clique em **OK**.

Para criar um novo grupo em um campo de grupo:

- No painel **Dados**, clique com o botão direito do mouse no campo e, em seguida, clique em Editar grupo.
- Na caixa de diálogo Editar grupo, selecione um ou mais membros e, em seguida, clique em Agrupar.
- Clique em OK.

**Observação**: para renomear um grupo, selecione-o na caixa de diálogo Editar grupo e clique em **Renomear**.

## Consulte também

[Colorir uma exibição usando grupos](https://help.tableau.com/current/public/desktop/pt-br/sortgroup_groups_editing.htm)

[Agrupar dados para corrigir erros de dados ou combinar membros de dimensão](https://help.tableau.com/current/public/desktop/pt-br/sortgroup_groups.htm)

## Outros artigos nesta seção