---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: bf28a585ac490f33ad859aa3c7896a28b02cd69c50733fc2de2c4608a6fb3591
title: Kaarten maken in Tableau
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/public/desktop/maps_build2.md
canonical_url: https://help.tableau.com/current/public/desktop/nl-nl/maps_build2.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a248cf8092d92b0c61142c0a3ccaeff3818ccbbf3a34077c1135e6056ada3ec6
description: Overview of building different map types in Tableau, from simple to choropleth.
products:
  - Tableau Desktop
---
[Doorgaan naar hoofdinhoud](#main-content)

# Kaarten maken in Tableau

  
  

## Welk type kaart wilt u maken?

<table style="width: 100%;"><colgroup><col><col></colgroup><tbody><tr><td style="text-align: center;"><a href="https://help.tableau.com/current/public/desktop/nl-nl/maps_howto_simple.htm"><h3 is="heading-item" :level="3" id="eenvoudige-kaart">Eenvoudige kaart</h3><p><img src="https://help.tableau.com/current/public/desktop/nl-nl/Img/maps_build2.1.1.png" alt="Eenvoudige kaart van de Verenigde Staten."></p></a></td><td style="text-align: center;"><a href="https://help.tableau.com/current/public/desktop/nl-nl/maps_shapefiles.htm"><h3 is="heading-item" :level="3" id="kaart-uit-ruimtelijke-bestanden">Kaart uit ruimtelijke bestanden</h3><p><img src="https://help.tableau.com/current/public/desktop/nl-nl/Img/spatialdata12.png" alt="Een kaart van Afrika met drie landen gemarkeerd."></p></a></td></tr><tr><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">&nbsp;</td></tr><tr><td style="text-align: center;"><a href="https://help.tableau.com/current/public/desktop/nl-nl/maps_howto_symbol.htm"><h3 is="heading-item" :level="3" id="proportionele-symboolkaart">Proportionele symboolkaart</h3><p><img src="https://help.tableau.com/current/public/desktop/nl-nl/Img/maps_symbol6.png" alt="Een kaart waarop het epicentrum van aardbevingen en plaatgrenzen worden weergegeven."></p></a></td><td style="text-align: center;"><a href="https://help.tableau.com/current/public/desktop/nl-nl/maps_howto_pointdistribution.htm"><h3 is="heading-item" :level="3" id="puntenverdelingskaart">Puntenverdelingskaart</h3><p><img src="https://help.tableau.com/current/public/desktop/nl-nl/Img/pointdistribution_maps1.png" alt="Een kaart met datapunten geclusterd in het oosten van de Verenigde Staten."></p></a></td></tr><tr><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">&nbsp;</td></tr><tr><td style="text-align: center;"><a href="https://help.tableau.com/current/public/desktop/nl-nl/maps_howto_heatmap.htm"><h3 is="heading-item" :level="3" id="heatmap-dichtheidskaart">Heatmap (dichtheidskaart)</h3><p><img src="https://help.tableau.com/current/public/desktop/nl-nl/Img/maps_density.png" alt="Een dichtheidskaart van New York City."></p></a></td><td style="text-align: center;"><a href="https://help.tableau.com/current/public/desktop/nl-nl/maps_howto_choropleth.htm"><h3 is="heading-item" :level="3" id="gevulde-kaart-choroplethkaart">Gevulde kaart (choropleth-kaart)</h3><p><img src="https://help.tableau.com/current/public/desktop/nl-nl/Img/choropleth_maps1.png" alt="Een choropletenkaart van de Verenigde Staten."></p></a></td></tr><tr><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">&nbsp;</td></tr><tr><td style="text-align: center;"><a href="https://help.tableau.com/current/public/desktop/nl-nl/maps_howto_flow.htm"><h3 is="heading-item" :level="3" id="flowkaart-padkaart">Flowkaart (padkaart)</h3><p><img src="https://help.tableau.com/current/public/desktop/nl-nl/Img/flow_maps1.png" alt="Een kaart met lijnen met een kleurcode over Oost-Azië en de Stille Oceaan die vliegroutes aangeven."></p></a></td><td style="text-align: center;"><a href="https://help.tableau.com/current/public/desktop/nl-nl/maps_howto_origin_destination.htm"><h3 is="heading-item" :level="3" id="oorsprongbestemmingskaart">Oorsprong-bestemmingskaart</h3><p><img src="https://help.tableau.com/current/public/desktop/nl-nl/Img/spidermap1.png" alt="Een oorsprong-bestemmingskaart met blauwe lijnen vanaf een punt aan de kust."></p></a></td></tr><tr><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">&nbsp;</td></tr><tr><td style="text-align: center;"><a href="https://help.tableau.com/current/public/desktop/nl-nl/maps_dualaxis.htm"><h3 is="heading-item" :level="3" id="kaart-met-dubbele-as-gelaagd">Kaart met dubbele as (gelaagd)</h3><p><img src="https://help.tableau.com/current/public/desktop/nl-nl/Img/maps_build2.3.png" alt="Kaart met dubbele as van de Verenigde Staten (gelaagde kaart)."></p></a></td><td style="text-align: center;"><a href="https://help.tableau.com/current/public/desktop/nl-nl/maps_howto_filledpiechart.htm"><h3 is="heading-item" :level="3" id="gevulde-kaart-met-cirkeldiagrammen">Gevulde kaart met cirkeldiagrammen</h3><p><img src="https://help.tableau.com/current/public/desktop/nl-nl/Img/maps_build2.2.png" alt="Gevulde kaart met cirkeldiagrammen van de Verenigde Staten."></p></a></td></tr></tbody></table>

## Andere artikelen in deze sectie