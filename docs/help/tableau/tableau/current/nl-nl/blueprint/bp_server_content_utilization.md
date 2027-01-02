---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ffff0c5fe7a3510b323497a188438588a3dd4a46f2b68f8e77821d0c793106e1
title: Tableau-inhoudsgebruik
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/blueprint/bp_server_content_utilization.md
canonical_url: https://help.tableau.com/current/blueprint/nl-nl/bp_server_content_utilization.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e33276e22837d93007c6fcdb833d0a106f97fd7f470a86037011fe03b69363c6
description: Blueprint guidance on interpreting content utilization beyond traffic to views for business decisions.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Tableau-inhoudsgebruik

> [!TIP]
> 
> Deze inhoud is onderdeel van Tableau Blueprint, een volwassenheidsframework waarmee u kunt inzoomen op en verbeteren hoe uw organisatie data gebruikt om impact te bevorderen. Om het traject te beginnen, voert u onze [beoordeling](https://www.tableau.com/nl-nl/learn/webinars/tableaus-blueprint-self-assessment) uit.

Hiermee bedoelen we het effectieve gebruik van de datavisualisaties voor zakelijke beslissingen. Maar het volledige verhaal kan niet alleen via Verkeer naar weergaven worden verteld. Wanneer u deze data bekijkt, plaats deze dan in de context van uw verwachte doelgroepgrootte. Deze is gedocumenteerd op het tabblad Gebruikscases van de [Tableau Blueprint-planner](https://mkt.tableau.com/TableauBlueprintPlanner_nl-NL.xlsx). Implementaties van Tableau Server maken gebruik van de Tableau Server-opslagplaats voor het [maken van aangepaste weergaven](https://help.tableau.com/current/server/nl-nl/adminview_postgres.htm) met [Tableau Server Insights](https://github.com/tableau/community-tableau-server-insights). Tableau Cloud-sitebeheerders hebben toegang tot samengestelde databronnen, genaamd [Beheerdersinzichten](https://help.tableau.com/current/online/nl-nl/adminview_insights.htm).

Als een gepubliceerde databron bijvoorbeeld een doelgroep van 500 gebruikers heeft die de databron minstens één keer per dag zouden moeten gebruiken, verwachten we dat het dashboard Verkeer naar weergaven ongeveer 10.000 weergaven per maand weergeeft (20 werkdagen \* 500 gebruikers). Als 250 medewerkers het dashboard twee keer per dag bekijken, dan hebt u een betrokkenheid van 50%. Dat is uw signaal om te controleren of de informatie relevant is, of er sprake is van een vaardigheidskloof of dat de helft van de doelgroep zich niet realiseert dat er een dashboard bestaat dat hen kan helpen bij hun werk.

Voor inhoud die op Tableau Server is gepubliceerd, kunnen individuele makers van inhoud het gebruik van hun inhoud zien in de knopinfo Sparkline door de cursor op de miniatuur van de werkmap te plaatsen. Ook kunt u 'Wie heeft deze weergave bekeken' selecteren in het menu. In Tableau Cloud kunt u via de databron TS-gebeurtenissen Beheerdersinzichten zien wie een visualisatie heeft geopend. Zie [De databronnen verkennen](https://help.tableau.com/current/online/nl-nl/adminview_insights.htm#explore-the-data-sources) voor meer informatie over Tableau Cloud Beheerdersinzichten.

![Knopinfo die het gebruik van inhoud weergeeft.](/tableau/current/nl-nl/blueprint/nl-nl/Img/bp_server_content_utilization_272x170.png) ![Met de menuoptie 'Wie heeft deze weergave bekeken' kunt u het gebruik van inhoud bekijken.](/tableau/current/nl-nl/blueprint/nl-nl/Img/bp_server_content_utilization_1_257x164.png)

Gebruik van inhoud

1. Wat is het weergaveverkeer binnen een site of project? (Maandelijks): als u de gebruikstrend voor een site en project begrijpt, krijgt u inzicht in de groei of kunt u zich afvragen of aanvullende community-activiteiten gebruikers kunnen informeren over de beschikbare inhoud. Hieronder ziet u dat het verkeer voor het in rood weergegeven project dramatisch is afgenomen, terwijl de overige kleuren onderaan vlak blijven. Gebruik TS-gebeurtenissen in Tableau Server-inzichten en Tableau Cloud Beheerdersinzichten.

![Een lijndiagram geeft het weergaveverkeer per project gedurende zes maanden weer.](/tableau/current/nl-nl/blueprint/nl-nl/Img/bp_server_content_utilization_2.png)

1. Wat is het weergaveverkeer in de afgelopen 180 dagen versus de afgelopen 30 dagen? (Maandelijks): weergaven met weinig verkeer moeten binnen een bepaalde periode worden beoordeeld en gearchiveerd op basis van de drempelwaarde voor activiteit. Als inhoud wordt gepubliceerd maar niet wordt bekeken, verbruikt dit systeembronnen en wordt het mogelijk moeilijker voor gebruikers om relevantere inhoud te vinden. In het onderstaande voorbeeld zijn in de afgelopen 30 dagen slechts drie dashboards (oranje) geopend. TS-inhoud gebruiken in Tableau Server Insights. Opmerking: Tableau Cloud Beheerdersinzichten bevat 90 dagen aan data. Voor Tableau Cloud moet u de weergaven die in de afgelopen 90 en in de afgelopen 30 dagen zijn geopend meten met TS-gebeurtenissen.

![Een horizontaal staafdiagram geeft het aantal weergaven in de afgelopen 180 en 30 dagen weer.](/tableau/current/nl-nl/blueprint/nl-nl/Img/bp_server_content_utilization_3.png)

1. Wat is de grootte van de doelgroep van een werkmap in verhouding tot toegangsgebeurtenissen? (Maandelijks): wanneer u gebruikscases voor nieuwe inhoud identificeert, moet u de grootte van de doelgroep voor een bepaalde werkmap schatten. Door het afzonderlijke aantal consumenten te vergelijken met het aantal toegangsgebeurtenissen, kunt u de impact van inhoud begrijpen. Inhoud linksonder (kleine doelgroep/weinig verkeer) moet worden beoordeeld en verwijderd als deze niet langer nuttig is. Gebruik TS-gebeurtenissen in Tableau Server-inzichten en Tableau Cloud Beheerdersinzichten.

![Een bellendiagram dat de relatie tussen publiek en weergaven visualiseert.](/tableau/current/nl-nl/blueprint/nl-nl/Img/bp_server_content_utilization_4_318x255.png)

1. Wat is de grootte van de doelgroep van een databron in verhouding tot toegangsgebeurtenissen? (Maandelijks): net als in het vorige voorbeeld moet u bij het identificeren van gebruikscases voor nieuwe inhoud de doelgroepgrootte voor een bepaalde databron schatten. Door het afzonderlijke aantal consumenten te vergelijken met het aantal toegangsgebeurtenissen, kunt u de impact van inhoud begrijpen. Inhoud linksonder (kleine doelgroep/weinig verkeer) moet worden beoordeeld en verwijderd als deze niet langer nuttig is. Gebruik TS-gebeurtenissen in Tableau Server-inzichten en Tableau Cloud Beheerdersinzichten.

![Een bellendiagram geeft visueel het verband weer tussen het publiek en de toegang tot de databron.](/tableau/current/nl-nl/blueprint/nl-nl/Img/bp_server_content_utilization_5_304x284.png)

1. Wie maakt/bezit de inhoud? (Maandelijks): gebruikers die inhoud creëren en delen, brengen de moderne visie op analyses van uw organisatie in de praktijk. Om te begrijpen wie naar Tableau publiceert, bekijkt u de eigenaren van projecten, werkboeken en gecertificeerde en niet-gecertificeerde databronnen. Gebruik TS-gebruikers in Tableau Server-inzichten en Tableau Cloud Beheerdersinzichten.

![In een staafdiagram wordt het aantal eigen projecten, werkmappen, gecertificeerde databronnen en databronnen voor elke gebruiker weergegeven.](/tableau/current/nl-nl/blueprint/nl-nl/Img/bp_server_content_utilization_6.png)