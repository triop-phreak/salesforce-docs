---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: be2b51e358a3b8fc984dae28084518108c4a143f16503f62162d010d483da68d
title: Esri-connector
collection: tableau
version: next
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/next/nl-nl/public/desktop/examples_esri.md
canonical_url: https://help.tableau.com/v0.0/public/desktop/nl-nl/examples_esri.htm
source_site: help.tableau.com
content_type: documentation
content_hash: dae5d52bd8171cfc85dffd296579e7a5db05e56a3d41149421159a1e7407a4d0
description: Connect Tableau to an Esri ArcGIS Server or ArcGIS Online and set up the data source.
products:
  - Tableau Desktop
---
[Doorgaan naar hoofdinhoud](#main-content)

# Esri-connector

U kunt in Tableau verbinding maken met een Esri (ArGIS)-server en ArcGIS Online.De connector roept de REST API voor de Esri Services Directory aan om naar alle MapServer- en FeatureServer-services te gaan.U kunt afzonderlijke lagen uit de gevonden services selecteren. Deze worden dan gedownload en in een extract opgeslagen.

**Opmerking:** in Tableau 2022.1 is de connector voor de Esri ArcGIS-server vervangen door de Esri-connector.De werkmappen die u met de Esri ArcGIS-server hebt gemaakt (waaronder gepubliceerde werkmappen) blijven normaal werken.Al deze werkmappen zijn gebaseerd op extracten die onbeperkt geldig zijn.U kunt nieuwe werkmappen maken met de Esri-connector.

## Het vereiste stuurprogramma downloaden

Voor de Esri-connector moet een stuurprogramma worden geïnstalleerd.Als het stuurprogramma niet op de hostcomputer is geïnstalleerd, wordt in het verbindingsdialoogvenster een link naar [Stuurprogramma's downloaden](https://www.tableau.com/nl-nl/support/drivers) weergegeven.Op alle Tableau Cloud-sites is het stuurprogramma al geïnstalleerd.

## Verbinding maken met Esri Services

Er zijn twee manieren om verbinding te maken met Esri-services met de Esri-connector: met een niet-geverifieerde (openbare) ArcGIS-server of met ArcGIS Online met behulp van OAuth-verificatie.

### Niet-geverifieerde ArcGIS-server

Gebruik deze methode als uw Esri-server openbaar toegankelijk is.Er zijn duizenden van dergelijke eindpunten, waarvan er vele [hier worden vermeld](https://mappingsupport.com/p/surf_gis/list-federal-state-county-city-GIS-servers.pdf).U kunt lagen op uw Esri-server zo instellen dat ze openbaar toegankelijk zijn.

Volg dit voorbeeld:

1. Installeer het stuurprogramma vanaf Tableau Desktop of Tableau Server.
2. Start Tableau en selecteer onder Verbinding maken de optie Esri.
    
    Als u in Tableau Cloud of Tableau Server weergaven maakt of bewerkt, selecteert u Nieuwe werkmap > Connectors > Esri.
3. Verander de waarde onder `Connect to` in `A public-facing ArcGIS server.`
4. U kunt voor de ArcGIS-server in dit voorbeeld de volgende URL gebruiken: `https://services.arcgis.com/P3ePLMYs2RVChkJx/ArcGIS/rest/services/AGOL_Base_2018_Final/FeatureServer`
5. Selecteer Aanmelden (maakt u zich geen zorgen, want u meldt zich niet daadwerkelijk aan.)
6. Er worden lagen weergegeven die geografische detailniveaus aangeven.Dubbelklik op Regio.
7. Navigeer naar Blad 1.(Tableau maakt een extract van de laag.)
8. Versleep (of dubbelklik op) het veld Vorm op het canvas.Er wordt een kaart weergegeven met regio's in de VS.
9. Sleep het veld Gemiddelde leeftijd naar Kleur op de kaart Markeringen.Er wordt een choropletenkaart van de gemiddelde leeftijd uit de volkstelling van 2018 weergegeven.

### OAuth (Tableau Desktop en Tableau Cloud)

Gebruik de methode met OAuth als u een account hebt in ArcGIS Online en hierin data hebt opgeslagen.U kunt lagen uit uw account ophalen door uw referenties in te voeren in het dialoogvenster van de Esri-connector.

1. Installeer het stuurprogramma vanuit Tableau Desktop (zie hierboven).
2. Start Tableau en selecteer onder Verbinding maken de optie Esri.
    
    Als u in Tableau Cloud of Tableau Server weergaven maakt of bewerkt, selecteert u Nieuwe werkmap > Connectors > Esri.
3. Selecteer Aanmelden.
4. Geef uw Esri-referenties op in de browser en selecteer opnieuw Aanmelden.
5. Er wordt een lijst weergegeven met services die beschikbaar zijn in uw account.

### OAuth (Tableau Server)

Als u de methode met OAuth wilt gebruiken om vanuit Tableau Server verbinding te maken met ArcGIS Online, moet u eerst zowel het ArcGIS Online-account als Tableau Server configureren.

#### ArcGIS Online configureren

1. Maak een account voor ArcGIS-ontwikkelaaar.
2. Registreer een nieuwe OAuth-toepassing volgens de instructies die worden beschreven op de [ArcGIS-website](https://developers.arcgis.com/documentation/mapping-apis-and-services/security/tutorials/register-your-application/).
3. Geef de omleidings-URL op als `https://<your Tableau Server Host>/auth/add_oauth_token`
4. Noteer de omleidings-URL, client-ID en het clientgeheim, want deze hebt u nodig om Tableau Server te configureren.  
      
    ![Het vak voor OAuth 2.0-referenties met velden voor client-ID, clientgeheim, tijdelijk token en omleidings-URL's](/tableau/next/nl-nl/public/desktop/nl-nl/Img/esri_oauth_credentials.png)

#### Tableau Server configureren

1. Scrol vanuit Instellingen naar OAuth-clientregister.
2. Selecteer OAuth-client toevoegen.
3. Selecteer in Verbindingstype de optie Esri.
4. Vul de omleidings-URL, client-ID en het clientgeheim in uit de eerder genoemde ArcGIS Online-configuratiestap.
5. Sla uw wijzigingen in de instellingen op.  
      
    ![vak voor het maken van een OAuth-client met de velden Verbindingstype, Provider, Instantie-URL, client-ID, Clientgeheim en Omleidings-URL](/tableau/next/nl-nl/public/desktop/nl-nl/Img/esri_oauth_create_client.png)

## Problemen met Esri-verbindingen oplossen

**Opmerking:** het is belangrijk dat u het meest recente stuurprogramma gebruikt (versie 0.73.0 of hoger).

ArcGIS Server-lagen met grote geometrische waarden worden mogelijk niet gedownload of het downloaden kan lang duren.

### Bekende beperkingen

- Wanneer u een OAuth-verbinding gebruikt, worden alleen items in het gebruikersaccount van de eigenaar weergegeven.
- De Esri-connector biedt geen ondersteuning voor definitiequery's.De geselecteerde laag wordt daarom in zijn geheel gedownload.
- De Esri-connector biedt geen ondersteuning voor live-verbindingen en maakt altijd een extract.Een verpakte werkmap met een ArcGIS-verbinding kan worden geopend in Tableau-versies lager dan 2022.1, maar u kunt het extract niet vernieuwen.
- De connector zoekt alleen naar de servicetypen MapServer en FeatureServer.
- De connector negeert de typen esriFieldTypeBlob en esriFieldTypeRaster.
- De geometrietypen van Esri zijn beperkt tot de volgende:
    - esriGeometryPoint
    - esriGeometryMultipoint
    - esriGeometryLine
    - esriGeometryPath
    - esriGeometryPolyline
    - esriGeometryPolygon
    - esriGeometryEnvelope

- Als de ArcGIS-server meerdere lagen of tabellen met identieke namen binnen een service bevat, wordt er slechts één weergegeven.

## Zie ook

- [Databronnen instellen](https://help.tableau.com/v0.0/public/desktop/nl-nl/datasource_prepare.htm): voeg meer data toe aan deze databron of bereid uw data voor voordat u deze analyseert.
- [Diagrammen maken en data analyseren](https://help.tableau.com/v0.0/public/desktop/nl-nl/design_and_analyze.htm): Begin met uw data-analyse.