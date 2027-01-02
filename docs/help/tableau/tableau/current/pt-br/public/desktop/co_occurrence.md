---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 61eeead7d7130c4328d3947d684187a5599f7dcda209e3d3786275abb8acca36
title: Criar uma visualização de ocorrência conjunta usando um parâmetro e um conjunto
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/public/desktop/co_occurrence.md
canonical_url: https://help.tableau.com/current/public/desktop/pt-br/co_occurrence.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2f8d24b91f22dfa3839cdd1ef00a8fe3988abea28fe490c2176e40f586f80a0e
description: Create a co-occurrence visualization with a parameter and a set for market basket analysis.
products:
  - Tableau Desktop
  - Tableau Public
---
[Pular para o conteúdo principal](#main-content)

# Criar uma visualização de ocorrência conjunta usando um parâmetro e um conjunto

É possível criar visualizações de ocorrência conjunta no Tableau. Com uma visualização de ocorrência conjunta, os usuários podem escolher um valor de campo e, em seguida, ver com quais outros valores de campos isso ocorre conjuntamente e com que frequência. Uma aplicação prática é uma análise de cesta de mercado, que você pode usar para descobrir e entender o comportamento de compra do cliente. É possível usar uma análise de cesta de mercado para responder à questões como as seguintes:

- Quantas pessoas compraram tanto o produto A quanto o B?
- As pessoas que compraram o Produto A geralmente compram quais outros produtos?
- Os alunos que se matricularam no Curso A frequentemente se matriculam em quais outros cursos?

Siga as etapas neste artigo para criar uma visualização de ocorrência conjunta (neste caso, uma exibição de análise de cesta de mercado) usando um parâmetro, campos calculados e um conjunto. Em um nível elevado, as etapas envolvidas são:

1. Criar um parâmetro que será usado para modificar dinamicamente a exibição com base no item selecionado.
2. Criar campos calculados que serão usados para retornar quais itens também são pedidos, quando um item específico é solicitado.
3. Criar um conjunto para determinar se um pedido tem o item que foi selecionado no controle de parâmetro.
4. Criar a exibição para mostrar quais itens também estão contidos em um pedido com o item selecionado.

O cenário usa a fonte de dados Exemplo - Superloja fornecida com o Tableau Desktop. Os detalhes são abordados nas seções a seguir.

## Criar um parâmetro

Siga estas etapas para criar um parâmetro e, em seguida, exibir um controle de parâmetro que pode ser usado pelos usuários para escolher um valor de Subcategoria.

1. Conecte-se à fonte de dados Exemplo - Superloja.
2. Clique com o botão direito do mouse (clique pressionando a tecla Control no Mac) no painel Dados e selecione Criar > Parâmetro.
3. Na caixa de diálogo Criar parâmetro, faça o seguinte:
    
    1. Nomeie o parâmetro como Contém no pedido.
    2. Para o Tipo de dados, escolha Cadeia de caracteres.
    3. Para Valores permitidos, escolha Lista.
    4. Na seção Lista de valores, clique em Adicionar do campo > Subcategoria.
    5. Clique em OK.
4. Clique com o botão direito do mouse no parâmetro Contém no pedido, no painel Dados, e escolha Mostrar controle de parâmetro.

## Criar campos calculados

Siga estas etapas para criar os campos calculados que serão usados para mostrar quais itens também são pedidos, quando o item selecionado pelo usuário (por meio do controle de parâmetro) é solicitado.

1. Crie um campo calculado para identificar os produtos que também estão contidos no pedido (além daquele selecionado pelo usuário).
    
    Escolha Análise > Criar campo calculado para abrir o editor de cálculo. Nomeie o campo calculado de O pedido também contém e digite ou cole o seguinte na área da fórmula:
    
    `IF [Sub-Category] <> [Order Contains] THEN [Sub-Category] END`
    
    Talvez seja necessário substituir `&lt;&gt;` por `<>` após a colagem.
2. Crie outro campo calculado para identificar produtos correspondentes.
    
    Nomeie o campo de Correspondência de produtos e digite ou cole o seguinte na área da fórmula:
    
    `IF [Sub-Category] = [Order Contains] THEN 1 END`

## Criar um conjunto

1. Agora, crie um conjunto para determinar se um pedido tem o item que foi selecionado no controle de parâmetro.
2. Passe o mouse sobre a dimensão ID do pedido no painel Dados, clique na seta para baixo na extremidade direita do campo e escolha Criar \> Conjunto.
    
    ![Um menu suspenso exibe a opção para criar um conjunto.](/tableau/current/pt-br/public/desktop/pt-br/Img/cooccurrence_create_set.png)
3. Na caixa de diálogo Criar conjunto, digite Pedido tem o produto selecionado, na caixa de texto Nome.
4. Vá para a guia Condição, selecione Por campo e, nas listas suspensas, faça as seguintes seleções e entradas para criar a condição:
    
    1. Na primeira lista suspensa, selecione Correspondência de produtos.
    2. Na segunda lista suspensa, selecione Soma.
    3. Na lista suspensa subsequente, selecione \>=.
    4. Na última caixa de texto, digite 1.
    5. Clique em OK.
5. Clique em OK.

## Criar a exibição

Por fim, crie a exibição para mostrar quais itens também estão contidos em um pedido com o item selecionado.

1. Arraste O pedido também contém até Colunas.
2. Arraste ID do pedido até Linhas.
    
    Na caixa de diálogo de aviso, clique em Adicionar todos os membros.
3. Clique no campo ID do pedido, em Linhas, e escolha Medida > Contagem (distinta) para alterar a agregação.
4. Clique com o botão direito do mouse (clique pressionando a tecla Control, no Mac) na barra Nulo do eixo e selecione Excluir.
5. Arraste o conjunto Pedido tem o produto selecionado até a divisória Filtros.
6. Pressione Ctrl+W para trocar os campos nas Linhas e Colunas.

Agora você (ou seus usuários) pode usar o controle de parâmetro Contém no pedido para selecionar um item em um pedido e, em seguida, ver um gráfico de barras mostrando quais outros itens também estão incluídos nos pedidos com o item selecionado.

![Um gráfico de barras exibe a contagem distinta de IDs de pedidos para itens, como pastas, cadeiras e mesas.](/tableau/current/pt-br/public/desktop/pt-br/Img/cooccurrence_result.png)