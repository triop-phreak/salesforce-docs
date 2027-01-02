---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 952f1163e5be6cf9692824b880392e8aaf22194d02cd95da75bf25eb5cfbe9e9
title: De interactie met de kaart aanpassen
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/public/desktop/maps_customize_interaction.md
canonical_url: https://help.tableau.com/current/public/desktop/nl-nl/maps_customize_interaction.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 85414558457ea732faab6912bdb0dc70a8b7a5bf92f77836f1049a0d12c2cbed
description: Customize how people interact with a map, including scale, search, pan, and zoom.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Doorgaan naar hoofdinhoud](#main-content)

# De interactie met de kaart aanpassen

Wanneer u een kaartweergave maakt, zijn er verschillende standaardmanieren waarop u de weergave kunt verkennen en bewerken. U kunt de weergave in- en uitzoomen, pannen, markeringen selecteren en zelfs zoeken naar locaties wereldwijd met de kaartzoekfunctie.

Soms wilt u echter de manieren beperken waarop uw doelgroep interactie kan hebben met uw kaart.

U kunt op de volgende manieren aanpassen hoe uw doelgroep interactie heeft met uw weergave, met behulp van het dialoogvenster Kaartopties.

## Een kaartschaal tonen

U kunt een schaal op uw kaart weergeven, zodat uw doelgroep de afstanden tussen uw datapunten kan zien. Deze schaal verschijnt in de rechterbenedenhoek van de weergave en wordt bijgewerkt wanneer u in- en uitzoomt op de kaart.

**Opmerking**: Een kaartschaal wordt niet weergegeven op projecties die niet via Web Mercator werken, zoals een WMS dat Plate Carrée gebruikt.

Om een kaartschool op uw kaart te tonen:

1. Selecteer Kaart \> Kaartopties.
2. Selecteer in het dialoogvenster Kaartopties dat in de weergave verschijnt de optie Kaartschaal tonen.
3. Klik onder Eenheden op de vervolgkeuzelijst en selecteer de gewenste meeteenheden.

- Als u wilt dat de schaal de meetwaarden in meters en kilometers toont, selecteert u Metrisch.
- Als u wilt dat de schaal de meetwaarden in voet en mijl toont, selecteert u VS.
- Als u wilt dat de meeteenheden worden bepaald door de landinstellingen van uw werkmap, selecteert u Automatisch.
    
    **Opmerking**: Deze instelling bepaalt ook de eenheden die de tool Radiaal gebruikt om afstanden te meten. Zie [De meeteenheden wijzigen](https://help.tableau.com/current/public/desktop/nl-nl/maps_measure_distance.htm#units) in het onderwerp Afstanden tussen datapunten en locaties op een kaartweergave meten voor meer informatie.

## Zoekopdracht kaart verbergen

U kunt het zoekpictogram voor de kaart verbergen, zodat uw doelgroep niet naar locaties in uw kaartweergave kan zoeken.

Om het zoekpictogram voor de kaart te verbergen:

1. Selecteer Kaart \> Kaartopties.
2. Wis in het dialoogvenster Kaartopties dat in de weergave verschijnt de optie Zoekopdracht kaart tonen.

**Opmerking:** Wanneer u het zoekpictogram voor de kaart verbergt, verbergt u ook de knop Zoek mij voor weergaven die op internet zijn gepubliceerd. Zie [Data op kaarten verkennen](https://help.tableau.com/current/public/desktop/nl-nl/maps_explore.htm) voor meer informatie over de knop Zoek mij.

## De weergavewerkbalk verbergen

U kunt de weergavewerkbalk in een kaartweergave verbergen, zodat uw doelgroep de kaart niet kan vergrendelen of de kaart niet kan inzoomen op al uw data.

Om de weergavewerkbalk te verbergen:

1. Selecteer Kaart \> Kaartopties.
2. Wis in het dialoogvenster Kaartopties dat in de weergave verschijnt de optie Weergavewerkbalk tonen.

**Opmerking:** Wanneer u de weergavewerkbalk verbergt, kunt u nog steeds sneltoetsen gebruiken om in en uit te zoomen op de weergave, te pannen en markeringen te selecteren. Zie [Snelkoppelingen voor het selecteren en navigeren van markeringen](https://help.tableau.com/current/public/desktop/nl-nl/shortcut.htm#Shortcuts_marks) voor meer informatie.

## Pannen en zoomen uitschakelen

U kunt pannen en zoomen in uw kaartweergave en in achtergrondafbeeldingen uitschakelen, zodat uw doelgroep niet kan pannen of in- of uitzoomen in de weergave.

Om pannen en zoomen uit te schakelen:

1. Selecteer Kaart \> Kaartopties.
2. Wis in het dialoogvenster Kaartopties dat in de weergave verschijnt de optie Pannen en zoomen toestaan.

Wanneer u pannen en zoomen uitschakelt, worden de sleeptool en alle zoomregelaars verwijderd van de weergavewerkbalk en wordt de rechthoektool de standaardtool. Sneltoetsen voor het in- en uitzoomen van de weergave of voor pannen werken niet meer. Als het zoekpictogram voor de kaart niet verborgen is, kunt u nog steeds door de weergave navigeren door met het zoekvak van de kaart naar locaties te zoeken.

## Zie ook:

[Zoeken naar locaties op uw kaart](https://help.tableau.com/current/public/desktop/nl-nl/maps_mapsearch.htm)

[Zoomen en pannen in weergaven, en markeringen selecteren](https://help.tableau.com/current/public/desktop/nl-nl/inspectdata_pan_zoom.htm)