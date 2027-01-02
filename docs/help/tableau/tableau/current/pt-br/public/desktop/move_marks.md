---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6378782072739b4ce394520a286e3d3fbfd038b625443fae50ca13312444d5c6
title: Mover marcas
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/public/desktop/move_marks.md
canonical_url: https://help.tableau.com/current/public/desktop/pt-br/move_marks.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f2b5914ecb489884060a46f6167a14d1a4bd1a33e7247d3722a4797146f9addf
description: Move marks forward or backward in a dual-axis view to control overlap.
products:
  - Tableau Desktop
---
[Pular para o conteúdo principal](#main-content)

# Mover marcas

Em uma exibição de eixo duplo que contém várias marcas, algumas delas podem ficar ocultas atrás das outras, dificultando a visualização de detalhes. O Tableau oferece uma opção **Mover marcas** para mover as marcas selecionadas para frente e para trás, dependendo do eixo que você selecionou.

Para mover as marcas para frente e para trás, clique com o botão direito do mouse em um dos seus eixos e selecione uma das opções a seguir:

- Mover marcas para frente
- Mover marcas para trás

### Exemplo - Mover marcas para frente

Neste exemplo, suponha que você tenha uma exibição que use o tipo de marca Círculo em um eixo duplo e mostre as Vendas e Lucro do departamento para cada Categoria.

A forma de cada marca representa as Vendas e Lucro, enquanto a Categoria é codificada como Cor. O eixo direito representa a marca Vendas enquanto o esquerdo representa a marca Lucro.

Como as marcas de lucro estão na frente, é difícil ver as marcas Vendas na categoria Materiais de escritório.

Para mover as marcas Vendas em frente das marcas Lucro, faça o seguinte:

1. Clique com o botão direito no eixo Vendas.
2. Selecione Mover marcas para frente no menu de contexto.
    
    ![Menu de contexto do eixo com opção para mover marcas para a frente selecionada.](/tableau/current/pt-br/public/desktop/pt-br/Img/movemarks_front.png)
    
    Ao mover a marca Vendas para a frente, agora é possível ver que os elásticos estão abaixo de $100,000 em vendas, enquanto anteriormente eles estavam praticamente invisíveis.
    
    ![Um gráfico de dispersão e um gráfico de bolhas exibindo dados de lucro e vendas, categorizados por linhas de produtos e subprodutos. Uma caixa de destaque chama a atenção para os valores específicos de Material de Escritório.](/tableau/current/pt-br/public/desktop/pt-br/Img/movemarks_front2.png)