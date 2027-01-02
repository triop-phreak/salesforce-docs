---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4b2378aab31e4d668cb005c19f9e68a3b468c82b7017a6f64933ee992a98e13e
title: Formatar campos geográficos no Tableau
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/pro/desktop/maps_geographicroles.md
canonical_url: https://help.tableau.com/current/pro/desktop/pt-br/maps_geographicroles.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 89e0039a94e65af4e992feebb81d92eea2cfe71b9dc550d8f38279c10b136296
description: Assign geographic roles to fields so you can use them to create map views.
products:
  - Tableau Desktop
---
[Pular para o conteúdo principal](#main-content)

# Atribuir funções geográficas

Este artigo descreve como atribuir uma função geográfica a um campo no Tableau para que seja possível criar uma exibição de mapa.

Uma _função geográfica_ associa cada valor em um campo a um valor de latitude e longitude. Quando você atribui uma função geográfica a um campo, o Tableau atribui os valores de latitude e longitude para cada localização nos seus dados, com base nos dados já incluídos no servidor de mapa do Tableau.

## Atribuir uma função geográfica a um campo

Atribuir uma função geográfica baseada no tipo de localização (como status versus código postal) ajuda a garantir que os seus dados sejam colocados corretamente em gráficos na sua visualização do mapa. Por exemplo, você pode atribuir a função geográfica de Cidade a um campo que contém uma lista de nomes de cidades.

Quando uma função geográfica é atribuída a um campo, o Tableau cria uma visualização de mapa ao adicionar o campo **Detalhe** no cartão **Marcas**. Em outras palavras, o Tableau _codifica geograficamente_ as informações naquele campo.

**Para atribuir uma função geográdica a um campo:**

- No painel Dados, clique no ícone do tipo de dados ao lado do campo, selecione Função geográfica e, em seguida, selecione a função geográfica que deseja atribuir ao campo.

![Menu Funções geográficas para selecionar o tipo de função geográfica.](/tableau/current/pt-br/pro/desktop/pt-br/Img/georoles1.png)

Quando você atribui uma função geográfica a um campo, o Tableau adiciona dois campos na área de medidas do painel Dados: Latitude (gerada) e Longitude (gerada).

Estes campos contêm valores de latitude e longitude e são atribuídos às funções geográficas de Latitude e Longitude. Se você clicar duas vezes em cada um desses campos, o Tableau os adiciona às divisórias Colunas e Linhas e cria uma visualização de mapa usando o mapa de fundo do Tableau.  
![Medidas de Latitude e Longitude geradas pelo Tableau.](/tableau/current/pt-br/pro/desktop/pt-br/Img/georoles2.png)

## Tipos de funções geográficas no Tableau

A tabela a seguir descreve as funções geográficas disponíveis no Tableau. Muitas das funções são internacionais, mas algumas estão limitadas apenas aos EUA.

Você pode atribuir funções geográficas aos seus campos com base no tipo de dados geográficos incluídos. Por exemplo, é possível atribuir a função geográfica Aeroporto a um campo que contém os códigos de Air Transport Association (IATA).

Se os seus dados de localização não se adequam a essas funções, você pode ter que importar a codificação geográfica personalizada para colocar em gráfico os dados em um mapa. Para obter mais informações, consulte [Codificar geograficamente as localizações que o Tableau não reconhece e plotá-las em um mapa](https://help.tableau.com/current/pro/desktop/pt-br/custom_geocoding.htm).

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Shaded-NoBorder.css');" class="TableStyle-Shaded-NoBorder" cellspacing="0"><colgroup><col class="Column-Column1"><col class="Column-Column1"></colgroup><tbody><tr class="Body-Body1"><td class="BodyE-Column1-Body1"><b>Função geográfica</b></td><td class="BodyD-Column1-Body1"><b>Atribuir essa função a um campo, caso ele contenha:</b></td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">Aeroporto</td><td class="BodyD-Column1-Body2">Códigos de aeroporto da Associação Internacional de Transporte Aéreo (IATA) ou da Organização da Aviação Civil Internacional (ICAO).</td></tr><tr class="Body-Body1"><td class="BodyE-Column1-Body1">Código de área (EUA)</td><td class="BodyD-Column1-Body1">Códigos de área de telefone dos EUA; apenas números.</td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">CBSA/MSA (EUA)</td><td class="BodyD-Column1-Body2">U.S. Core Based Statistical Areas, dentre as quais estão Metropolitan Statistical Areas (MSA), conforme definição do U.S. Office of Management and Budget. Os códigos e nomes CBSA/MSA são reconhecidos.</td></tr><tr class="Body-Body1"><td class="BodyE-Column1-Body1">Cidade</td><td class="BodyD-Column1-Body1">Cidades ao redor do mundo com população de 15.000 pessoas ou mais. Os nomes são em inglês (Reino Unido ou EUA), francês, alemão, espanhol, português do Brasil, japonês, coreano e chinês (simplificado e tradicional).</td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">Distrito eleitoral (EUA)</td><td class="BodyD-Column1-Body2">Distritos eleitorais dos EUA.</td></tr><tr class="Body-Body1"><td class="BodyE-Column1-Body1">País/região</td><td class="BodyD-Column1-Body1">Países, regiões e territórios ao redor do mundo. Os nomes estão em inglês (Reino Unido ou EUA), francês (Canadá e França), alemão, espanhol, português (Brasil), japonês, coreano, chinês (simplificado e tradicional), sueco, tailandês e holandês. O Tableau também reconhece FIPS 10, ISO 3166-1 alpha 2 e ISO 3166-1 alpha 3. Os nomes estão incluídos em diversas formas, inclusive abreviações longas, curtas e diversas.</td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">Município</td><td class="BodyD-Column1-Body2">Divisões administrativas de segundo nível para países selecionados. Por exemplo, US counties, French départements, German kriese etc.<br><br><b>Observação:</b> as definições de divisão administrativa de segundo nível variam por país. No Tableau, todas as divisões administrativas de segundo nível são geocodificadas com a função geográfica Município. Para obter mais informações, consulte a seção <a href="https://help.tableau.com/current/pro/desktop/pt-br/maps_data.htm#Counties" class="xref">Dados de localização que o Tableau suporta para a criação de exibições de mapa</a>.</td></tr><tr class="Body-Body1"><td class="BodyE-Column1-Body1">NUTS Europa</td><td class="BodyD-Column1-Body1">Códigos NUTS (Nomenclature of Territorial Units for Statistics) de níveis 1 - 3. Códigos e nomes, incluindo sinônimos, são suportados.</td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">Latitude</td><td class="BodyD-Column1-Body2">Latitude em graus decimais. Disponível somente para campos numéricos.</td></tr><tr class="Body-Body1"><td class="BodyE-Column1-Body1">Longitude</td><td class="BodyD-Column1-Body1">Longitude em graus decimais. Disponível somente para campos numéricos.</td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">Estado/Província</td><td class="BodyD-Column1-Body2">Estado, província e outras divisões administrativas de primeiro nível ao redor do mundo. Os nomes são em inglês (Reino Unido ou EUA), francês, alemão, espanhol, português do Brasil, japonês, coreano e chinês (simplificado e tradicional). <b>Observação:</b> alguns nomes estão disponíveis apenas em sua forma local.</td></tr><tr class="Body-Body1"><td class="BodyB-Column1-Body1">CEP/Código Postal</td><td class="BodyA-Column1-Body1">CEPs e códigos postais dos países selecionados. Por exemplo, os códigos postais de cinco dígitos nos EUA, os códigos postais de quatro dígitos na Austrália, os códigos postais de cinco dígitos na Alemanha, etc. Para obter mais informações, consulte a seção <a href="https://help.tableau.com/current/pro/desktop/pt-br/maps_data.htm#ZIP" target="_blank" class="xref">Dados de localização que o Tableau suporta para a criação de exibições de mapa</a>.</td></tr></tbody></table>

## Consulte também:

[Dados de localização que o Tableau suporta para a criação de exibições de mapa](https://help.tableau.com/current/pro/desktop/pt-br/maps_data.htm)

[Codificar geograficamente as localizações que o Tableau não reconhece e plotá-las em um mapa](https://help.tableau.com/current/pro/desktop/pt-br/custom_geocoding.htm)

[Combinação dos dados geográficos](https://help.tableau.com/current/pro/desktop/pt-br/maps_customgeocode_ex_datablend.htm)

[Criar mapas do Tableau com arquivos espaciais](https://help.tableau.com/current/pro/desktop/pt-br/maps_shapefiles.htm)

[Editar locais desconhecidos ou ambíguos](https://help.tableau.com/current/pro/desktop/pt-br/maps_editlocation.htm)