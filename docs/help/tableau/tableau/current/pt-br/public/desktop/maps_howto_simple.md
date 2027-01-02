---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b1d0299f84ccbf1ba5fbb561fe61f5446f2922fc9a22d3303cc75afdb0e8356f
title: Criar um mapa simples
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/public/desktop/maps_howto_simple.md
canonical_url: https://help.tableau.com/current/public/desktop/pt-br/maps_howto_simple.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 61c84f45b86b8d82f675347867d39642af5b542c68456ff6c95871df2b4bcefc
description: Build a simple point, filled, or density map for geographic analysis.
products:
  - Tableau Desktop
---
[Pular para o conteúdo principal](#main-content)

# Criar um mapa simples

É possível criar vários tipos diferentes de mapa para a análise geográfica no Tableau. Caso esteja usando os mapas pela primeira vez ou apenas deseje aproveitar os recursos de mapeamento integrados fornecidos pelo Tableau, experimente criar um mapa de ponto simples ou um mapa preenchido (polígono) similar aos exemplos abaixo.

**Pré-requisitos**: para criar um mapa simples, a fonte de dados deve conter os dados de localização (nomes dos locais ou coordenadas de latitude e longitude). Se a fonte de dados contiver dados de localização, consulte a seção [Dados de mapa](https://help.tableau.com/current/public/desktop/pt-br/maps_data.htm) para saber mais formas de se conectar aos dados de localização.

<table><colgroup><col><col></colgroup><tbody><tr><td><img src="https://help.tableau.com/current/public/desktop/pt-br/Img/maps_simple6.png" alt="Um mapa de pontos dos Estados Unidos com dados de vendas por estado codificados no tamanho Marca."></td><td><img src="https://help.tableau.com/current/public/desktop/pt-br/Img/maps_simple5.png" alt="Um mapa simples e preenchido dos Estados Unidos."></td></tr><tr><td>&nbsp;</td><td>&nbsp;</td></tr></tbody></table>

Este tópico ilustra um exemplo de como criar um mapa simples. Para seguir o exemplo abaixo, abra o Tableau Desktop e se conecte com a fonte de dados **Sample-Superstore**, incluída no Tableau.

## Criar um mapa de ponto simples

1. Navegue até uma planilha.
2. No painel **Dados**, abra a pasta Local e clique duas vezes em Estado.
    
    Uma exibição de mapa é criada automaticamente, pois o campo Estado é um campo geográfico. Para saber mais sobre campos geográficos e como criá-los, consulte [Atribuir uma função geográfica a um campo](https://help.tableau.com/current/public/desktop/pt-br/maps_geographicroles.htm#AssignRole).
    
    ![Um mapa de ponto simples.](/tableau/current/pt-br/public/desktop/pt-br/Img/maps_simple1.png)
3. Na tabela Pedidos no painel Dados, arraste **Vendas** até **Tamanho** no cartão Marcas.
    
    Os pontos de dados no mapa são atualizados para mostrar a quantidade de vendas proporcionalmente.
    
    ![Um mapa de pontos dos Estados Unidos com dados de vendas por estado codificados no tamanho Marca.](/tableau/current/pt-br/public/desktop/pt-br/Img/maps_simple2.png)
4. Selecione **Mapas** > **Camadas de processador em segundo plano**.
5. No painel Processador em segundo plano, clique na lista suspensa Estilo e selecione Normal.
6. Em Camadas de mapa do processador em segundo plano, desmarque Nomes de países/regiões. O mapa em segundo plano é atualizado com a nova classificação.  
    ![Um mapa de pontos dos Estados Unidos com dados de vendas por estado codificados no tamanho da marca e no painel Camada de fundo exibido.](/tableau/current/pt-br/public/desktop/pt-br/Img/maps_simple7.png)

## Criar um mapa de campo simples (polígono)

1. Navegue até uma nova planilha.
2. No painel **Dados**, abra a pasta Local e clique duas vezes em **Estado**.
    
    Uma exibição de mapa é criada automaticamente.
    
    ![Um mapa de ponto simples.](/tableau/current/pt-br/public/desktop/pt-br/Img/maps_simple1.png)
3. No cartão Marcas, clique na lista suspensa Tipo de marcas e selecione **Mapa**.
    
    ![O menu suspenso Tipo de marcas.](/tableau/current/pt-br/public/desktop/pt-br/Img/maps_simple3.png)
    
    A exibição de mapa é atualizada para um mapa preenchido (polígono).
    
    ![Um mapa dos Estados Unidos, delineando as fronteiras estaduais.](/tableau/current/pt-br/public/desktop/pt-br/Img/maps_simple4.png)
4. Na tabela Pedidos no painel Dados, arraste **Vendas** até **Cor** no cartão Marcas.
    
    Os polígonos no mapa são atualizados para mostrar a quantidade de vendas usando cores.
    
    ![Um mapa simples e preenchido dos Estados Unidos.](/tableau/current/pt-br/public/desktop/pt-br/Img/maps_simple5.png)

## Construir um mapa de variações (mapa de densidade)

Os mapas de variações, também conhecidos como Mapas de densidade, ajudam a identificar os locais com mais ou menos números de pontos de dados. Os mapas de variações são mais eficazes ao trabalhar com um conjunto de dados que contém muitos pontos de dados onde há sobreposição substancial entre as marcas no mapa.

Para saber mais sobre mapas de variações e descobrir como criá-los e personalizá-los, consulte [Criar Mapa de variações que mostram tendência ou densidade no Tableau](https://help.tableau.com/current/public/desktop/pt-br/maps_howto_heatmap.htm).

Para acompanhar este exemplo, baixe a [pasta de trabalho de exemplo heatmap\_taxi\_howto.](https://www.google.com/url?q=https://help.tableau.com/current/pro/desktop/pt-br/maps_howto_heatmap.htm&sa=D&source=docs&ust=1657929968647155&usg=AOvVaw0qszl8KpilOoxnzWI1M3Ag) (Clique em Download no canto superior direito) e abra-a no Tableau Desktop.

1. Navegue até uma nova planilha.
2. No painel Dados, arraste Latitude de coleta e Longitude de coleta para a tela.

Uma exibição de mapa é criada automaticamente.  
![Um mapa da cidade de Nova York com um único ponto azul representando um local de encontro de táxi.](/tableau/current/pt-br/public/desktop/pt-br/Img/maps_simple10.png)

Observação: como o Tableau está calculando a média da latitude e longitude dos dados, há apenas uma marca na tela. Isso será atualizado quando você adicionar uma medida.

1. Arraste um medida campo, como ID, para Detalhes no cartão Marcas.
2. No cartão Marcas, clique na lista suspensa Tipo de marcas e selecione Densidade.  
    ![O menu suspenso Tipo de marcas.](/tableau/current/pt-br/public/desktop/pt-br/Img/maps_simple3.png)

As marcas são atualizadas no mapa para mostrar a concentração de coletas de táxi por local. As

cores mais escuras indicam locais com mais coletas e as cores mais claras indicam locais com menos coletas.  
![Um mapa de densidade de táxis na cidade de Nova York.](/tableau/current/pt-br/public/desktop/pt-br/Img/maps_simple9.png)

## Consulte também:

[Mapeamento de conceitos no Tableau](https://help.tableau.com/current/public/desktop/pt-br/maps_build.htm)

[Criar mapas no Tableau](https://help.tableau.com/current/public/desktop/pt-br/maps_build2.htm)

[Personalizar a aparência do seu mapa](https://help.tableau.com/current/public/desktop/pt-br/maps_options.htm)