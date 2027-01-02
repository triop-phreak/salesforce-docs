---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4012b13dbb827d2549825ec0954952704f06db5e11fad39e857749677ab1a326
title: Dados de localização que o Tableau suporta para a criação de exibições de mapa
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/pro/desktop/maps_data.md
canonical_url: https://help.tableau.com/current/pro/desktop/pt-br/maps_data.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9bff669e04670f98809a61d39969f83a7929cea1bc1dbb01996bb5f88439b655
description: Understand the location data Tableau supports for building map views.
products:
  - Tableau Desktop
---
[Pular para o conteúdo principal](#main-content)

# Dados de localização que o Tableau suporta para a criação de exibições de mapa

O Tableau aceita códigos de aeroportos, cidades, países, regiões, territórios, estados, províncias de todo o mundo e alguns CEPs e distritos administrativos de segundo nível (equivalentes a condado). Códigos de área dos EUA, Core Based Statistical Areas (CBSA), Metropolitan Statistical Areas (MSA), Distritos congressionais e CEPs são também aceitos pelo Tableau. Além disso, qualquer coordenada de latitude e de longitude é aceita, desde que esteja em graus decimais.

**Observação:** consulte [Sobre os mapas do Tableau](https://www.tableau.com/pt-br/mapdata#data) no site do Tableau para obter uma lista completa dos dados de localização por país aos quais o Tableau oferece suporte.

  

## O que fazer se o Tableau não reconhecer os dados de localização

- **Se o Tableau reconhecer os dados de localização e atribuir automaticamente funções geográficas para os campos** (você saberá que isso aconteceu, pois haverá um ícone de globo ![Ícone de globo indicando que a função Geográfica foi aplicada ao campo.](/tableau/current/pt-br/pro/desktop/pt-br/Img/geoicon.png) ao lado delas no painel **Dados**), então você está pronto para criar uma exibição de mapa. Basta clicar duas vezes em um desses campos geográficos e você terá um mapa.
- **Se o Tableau não reconhecer imediatamente os dados de localização** e não for possível criar uma exibição de mapa, será necessário atribuir funções geográficas aos campos. Consulte a seção [Atribuir uma função geográfica a um campo](https://help.tableau.com/current/pro/desktop/pt-br/maps_geographicroles.htm#AssignRole) para saber como.
    
    **Observação**: este procedimento funciona somente se os seus dados de localização forem aceitos pelo Tableau. Se os dados não possuem suporte no Tableau, existem alguns procedimentos que você pode tentar nesse ínterim para mapear esses dados no Tableau:
    
    - [Editar os nomes de localização na fonte de dados para que correspondam aos nomes de localização do Tableau](https://help.tableau.com/current/pro/desktop/pt-br/maps_editlocation.htm)
    - [Codificação geográfica personalizada dos seus dados](https://help.tableau.com/current/pro/desktop/pt-br/custom_geocoding.htm)
    - [Combinar seus dados geográficos](https://help.tableau.com/current/pro/desktop/pt-br/maps_customgeocode_ex_datablend.htm)
    - [Usar os dados espaciais para criar uma exibição de mapa](https://help.tableau.com/current/pro/desktop/pt-br/maps_shapefiles.htm)
    
    **Observação**: a versão 10.2 do Tableau Desktop ou posteriores oferece suporte à conexão com dados espaciais.

## Consulte também

[Sobre os dados de mapas do Tableau](https://www.tableau.com/pt-br/mapdata#data)

[Sobre os parceiros de mapas do Tableau](https://www.tableau.com/pt-br/mapdata#vendors)

## Outros artigos nesta seção