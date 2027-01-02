---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 316dc52b4a619d6e399514ba043200f215e13a86146dc480117fcb01d9e70256
title: Créer des cartes dans Tableau
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/public/desktop/maps_build2.md
canonical_url: https://help.tableau.com/current/public/desktop/fr-fr/maps_build2.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0f254a6824fe7bebf3d2a7ef8d3fdd470a3a62a07a2c64b3b447f90451a4ef95
description: Overview of building different map types in Tableau, from simple to choropleth.
products:
  - Tableau Desktop
---
[Passer au contenu principal](#main-content)

# Créer des cartes dans Tableau

  
  

## Quel type de carte souhaitez-vous créer ?

<table style="width: 100%;"><colgroup><col><col></colgroup><tbody><tr><td style="text-align: center;"><a href="https://help.tableau.com/current/public/desktop/fr-fr/maps_howto_simple.htm"><h3 is="heading-item" :level="3" id="carte-simple">Carte simple</h3><p><img src="https://help.tableau.com/current/public/desktop/fr-fr/Img/maps_build2.1.1.png" alt="Carte simple des États-Unis."></p></a></td><td style="text-align: center;"><a href="https://help.tableau.com/current/public/desktop/fr-fr/maps_shapefiles.htm"><h3 is="heading-item" :level="3" id="carte-à-partir-de-fichiers-de-données-spatiales">Carte à partir de fichiers de données spatiales</h3><p><img src="https://help.tableau.com/current/public/desktop/fr-fr/Img/spatialdata12.png" alt="Une carte de l’Afrique avec trois pays mis en surbrillance."></p></a></td></tr><tr><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">&nbsp;</td></tr><tr><td style="text-align: center;"><a href="https://help.tableau.com/current/public/desktop/fr-fr/maps_howto_symbol.htm"><h3 is="heading-item" :level="3" id="carte-avec-symboles-proportionnels">Carte avec symboles proportionnels</h3><p><img src="https://help.tableau.com/current/public/desktop/fr-fr/Img/maps_symbol6.png" alt="Une carte qui affiche les épicentres des tremblements de terre et les limites des plaques."></p></a></td><td style="text-align: center;"><a href="https://help.tableau.com/current/public/desktop/fr-fr/maps_howto_pointdistribution.htm"><h3 is="heading-item" :level="3" id="carte-avec-répartition-de-points">Carte avec répartition de points</h3><p><img src="https://help.tableau.com/current/public/desktop/fr-fr/Img/pointdistribution_maps1.png" alt="Une carte avec des points de données regroupés dans l’Est des États-Unis."></p></a></td></tr><tr><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">&nbsp;</td></tr><tr><td style="text-align: center;"><a href="https://help.tableau.com/current/public/desktop/fr-fr/maps_howto_heatmap.htm"><h3 is="heading-item" :level="3" id="carte-de-chaleur-carte-de-densité">Carte de chaleur (carte de densité)</h3><p><img src="https://help.tableau.com/current/public/desktop/fr-fr/Img/maps_density.png" alt="Une carte de densité de la ville de New York."></p></a></td><td style="text-align: center;"><a href="https://help.tableau.com/current/public/desktop/fr-fr/maps_howto_choropleth.htm"><h3 is="heading-item" :level="3" id="carte-pleine-choroplèthe">Carte pleine (choroplèthe)</h3><p><img src="https://help.tableau.com/current/public/desktop/fr-fr/Img/choropleth_maps1.png" alt="Une carte choroplèthe des États-Unis."></p></a></td></tr><tr><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">&nbsp;</td></tr><tr><td style="text-align: center;"><a href="https://help.tableau.com/current/public/desktop/fr-fr/maps_howto_flow.htm"><h3 is="heading-item" :level="3" id="carte-de-flux-trajet">Carte de flux (trajet)</h3><p><img src="https://help.tableau.com/current/public/desktop/fr-fr/Img/flow_maps1.png" alt="Une carte avec des lignes à code couleur sur l’Asie de l’Est et l’océan Pacifique, indiquant les itinéraires de vol."></p></a></td><td style="text-align: center;"><a href="https://help.tableau.com/current/public/desktop/fr-fr/maps_howto_origin_destination.htm"><h3 is="heading-item" :level="3" id="carte-originedestination">Carte Origine-Destination</h3><p><img src="https://help.tableau.com/current/public/desktop/fr-fr/Img/spidermap1.png" alt="Une carte origine-destination avec des lignes bleues s’étendant à partir d’un point sur un littoral."></p></a></td></tr><tr><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">&nbsp;</td></tr><tr><td style="text-align: center;"><a href="https://help.tableau.com/current/public/desktop/fr-fr/maps_dualaxis.htm"><h3 is="heading-item" :level="3" id="carte-à-axe-double-superposée">Carte à axe double (superposée)</h3><p><img src="https://help.tableau.com/current/public/desktop/fr-fr/Img/maps_build2.3.png" alt="Une carte à axe double (superposition) des États-Unis."></p></a></td><td style="text-align: center;"><a href="https://help.tableau.com/current/public/desktop/fr-fr/maps_howto_filledpiechart.htm"><h3 is="heading-item" :level="3" id="carte-pleine-avec-graphiques-à-secteurs">Carte pleine avec graphiques à secteurs</h3><p><img src="https://help.tableau.com/current/public/desktop/fr-fr/Img/maps_build2.2.png" alt="Carte pleine avec graphiques à secteurs des États-Unis."></p></a></td></tr></tbody></table>

## Autres articles de cette section