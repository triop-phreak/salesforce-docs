---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f85b523c41239a4505d90e7a0cc44e94cc3380984bfbb2b0052293609afe412b
title: Criar mapas no Tableau
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/public/desktop/maps_build2.md
canonical_url: https://help.tableau.com/current/public/desktop/pt-br/maps_build2.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 70c93213cad51e1b5c711b1e5806f4a9682b2b4574617b864ba8de7839b9b13c
description: Overview of building different map types in Tableau, from simple to choropleth.
products:
  - Tableau Desktop
---
[Pular para o conteúdo principal](#main-content)

# Criar mapas no Tableau

  
  

## Que tipo de mapa deseja criar?

<table style="width: 100%;"><colgroup><col><col></colgroup><tbody><tr><td style="text-align: center;"><a href="https://help.tableau.com/current/public/desktop/pt-br/maps_howto_simple.htm"><h3 is="heading-item" :level="3" id="mapa-simples">Mapa simples</h3><p><img src="https://help.tableau.com/current/public/desktop/pt-br/Img/maps_build2.1.1.png" alt="Mapa simples dos Estados Unidos."></p></a></td><td style="text-align: center;"><a href="https://help.tableau.com/current/public/desktop/pt-br/maps_shapefiles.htm"><h3 is="heading-item" :level="3" id="mapa-a-partir-de-arquivos-espaciais">Mapa a partir de arquivos espaciais</h3><p><img src="https://help.tableau.com/current/public/desktop/pt-br/Img/spatialdata12.png" alt="Um mapa da África com três países destacados."></p></a></td></tr><tr><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">&nbsp;</td></tr><tr><td style="text-align: center;"><a href="https://help.tableau.com/current/public/desktop/pt-br/maps_howto_symbol.htm"><h3 is="heading-item" :level="3" id="mapa-de-símbolos-proporcionais">Mapa de símbolos proporcionais</h3><p><img src="https://help.tableau.com/current/public/desktop/pt-br/Img/maps_symbol6.png" alt="Um mapa que exibe epicentros de terremotos e limites de placas."></p></a></td><td style="text-align: center;"><a href="https://help.tableau.com/current/public/desktop/pt-br/maps_howto_pointdistribution.htm"><h3 is="heading-item" :level="3" id="mapa-de-distribuição-de-pontos">Mapa de distribuição de pontos</h3><p><img src="https://help.tableau.com/current/public/desktop/pt-br/Img/pointdistribution_maps1.png" alt="Um mapa de dados agrupados no leste dos Estados Unidos."></p></a></td></tr><tr><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">&nbsp;</td></tr><tr><td style="text-align: center;"><a href="https://help.tableau.com/current/public/desktop/pt-br/maps_howto_heatmap.htm"><h3 is="heading-item" :level="3" id="mapa-de-variações-mapa-de-densidade">Mapa de variações (Mapa de densidade)</h3><p><img src="https://help.tableau.com/current/public/desktop/pt-br/Img/maps_density.png" alt="Um mapa de densidade da cidade de Nova York."></p></a></td><td style="text-align: center;"><a href="https://help.tableau.com/current/public/desktop/pt-br/maps_howto_choropleth.htm"><h3 is="heading-item" :level="3" id="mapa-preenchidos-coroplético">Mapa preenchidos (coroplético)</h3><p><img src="https://help.tableau.com/current/public/desktop/pt-br/Img/choropleth_maps1.png" alt="Um mapa coroplético dos Estados Unidos."></p></a></td></tr><tr><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">&nbsp;</td></tr><tr><td style="text-align: center;"><a href="https://help.tableau.com/current/public/desktop/pt-br/maps_howto_flow.htm"><h3 is="heading-item" :level="3" id="mapa-de-fluxo-caminho">Mapa de fluxo (Caminho)</h3><p><img src="https://help.tableau.com/current/public/desktop/pt-br/Img/flow_maps1.png" alt="Um mapa com linhas codificadas por cores sobre o leste da Ásia e o Oceano Pacífico, indicando rotas de voo."></p></a></td><td style="text-align: center;"><a href="https://help.tableau.com/current/public/desktop/pt-br/maps_howto_origin_destination.htm"><h3 is="heading-item" :level="3" id="mapa-de-origemdestino">Mapa de origem-destino</h3><p><img src="https://help.tableau.com/current/public/desktop/pt-br/Img/spidermap1.png" alt="Um mapa de origem e destino com linhas azuis que se estendem de um ponto no litoral."></p></a></td></tr><tr><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">&nbsp;</td></tr><tr><td style="text-align: center;"><a href="https://help.tableau.com/current/public/desktop/pt-br/maps_dualaxis.htm"><h3 is="heading-item" :level="3" id="mapa-de-eixo-duplo-em-camadas">Mapa de eixo duplo (Em camadas)</h3><p><img src="https://help.tableau.com/current/public/desktop/pt-br/Img/maps_build2.3.png" alt="Mapa de eixo duplo (em camadas) dos Estados Unidos."></p></a></td><td style="text-align: center;"><a href="https://help.tableau.com/current/public/desktop/pt-br/maps_howto_filledpiechart.htm"><h3 is="heading-item" :level="3" id="mapa-preenchido-com-gráficos-de-pizza">Mapa preenchido com gráficos de pizza</h3><p><img src="https://help.tableau.com/current/public/desktop/pt-br/Img/maps_build2.2.png" alt="Mapa preenchido com gráficos de pizza dos Estados Unidos."></p></a></td></tr></tbody></table>

## Outros artigos nesta seção