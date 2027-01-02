---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0ac4321958fbcd2664d0a51dbdd269cd047c8c573508c7a427150c39c65da720
title: Dashboards verkennen met datagids
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/online/data_guide.md
canonical_url: https://help.tableau.com/current/online/nl-nl/data_guide.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 52462e8875376f4472c9abab75c736bd835d3425b1a1b3950a2e672804c84a7c
description: Use Data Guide to add author descriptions and surface insights about a dashboard for users.
products:
  - Tableau Desktop
  - Tableau Server
  - Tableau Cloud
---
[Doorgaan naar hoofdinhoud](#main-content)

# Dashboards verkennen met datagids

Hebt u ooit een nieuw Tableau-dashboard ontdekt en uzelf afgevraagd wat data betekent of hoe u deze kunt gebruiken? Of hebt u ooit een nieuw dashboard gepubliceerd en gewenst dat u daarin instructies kon opnemen over het gebruik van uw dashboard?

Datagids biedt nuttige informatie over een dashboard en inzichten over de data die daaraan ten grondslag liggen. Met Datagids kunnen makers van dashboards eindgebruikers meer uitleg over de context geven, zoals beschrijvingen en links naar resources, rechtstreeks in het dashboard. En Datagids brengt automatisch inzichten naar voren, aangestuurd door [Data uitleggen](https://help.tableau.com/current/pro/desktop/nl-nl/explain_data.htm), om gebruikers te helpen uitschieters te vinden en meer uitleg te krijgen over een markering. Leg de visualisatie uit (aangestuurd door Data uitleggen) identificeert meetwaarden van uitschieters en potentiële belangrijke stuurprogramma's die daaraan ten grondslag liggen.

Deze contextueel relevante details kunnen dashboardgebruikers helpen gemakkelijker te navigeren en nieuwe dashboards te gebruiken, waardoor gebruikers sneller inzichten kunnen vinden, erop kunnen vertrouwen dat ze naar de juiste data kijken, context voor data kunnen bieden en vertrouwen kunnen opbouwen in hun inzicht in de visualisatie.

Als alternatief kunt u, als u een Tableau Cloud-site met Tableau+ hebt, de functie 'Dashboard-verhalen' van Tableau Agent gebruiken om uw dashboard met behulp van AI te verkennen. Zie [Dashboardverhalen maken met Tableau Agent (bèta)](https://help.tableau.com/current/pro/desktop/nl-nl/dashboard-narratives.htm) voor meer informatie.

## Datagids aanpassen als auteur

1. Kies de knop Bewerken op uw dashboard.
2. Kies Datagids in de werkbalk.
3. Typ een beschrijving in het deelvenster Datagids om uw eindgebruikers te helpen het doel van uw dashboard te begrijpen.
4. Selecteer Link toevoegen en voer een beschrijvend label in voor uw linktekst en de URL.
5. Kies OK.
6. Selecteer een visualisatie (een blad in het dashboard). Datagids wordt automatisch bijgewerkt, zodat u een beschrijving en resources kunt toevoegen die relevant zijn voor elke visualisatie in uw dashboard.
7. Typ een beschrijving en voeg links toe die relevant zijn voor de visualisatie.
8. Kies OK.

> [!TIP]
> 
> Zie [Meer tekst tonen en zorgen dat deze nuttig is](https://help.tableau.com/v0.0/pro/desktop/nl-nl/accessibility_create_view.htm#show-more-text-and-make-it-helpful) als u Datagids wilt gebruiken om aangepaste alternatieve tekst te schrijven om de toegankelijkheid van uw visualisaties te verbeteren.

## Datagids verkennen als dashboardgebruiker

1. Kies op het dashboard de optie Datagids in de werkbalk.
2. Lees de beschrijving van het dashboard en verken de resources die door de dashboardauteur zijn verstrekt.
3. Vouw de opties Data in dit dashboard en Gedetecteerde uitschieters uit voor meer informatie over de onderliggende data die in het dashboard worden gebruikt.
4. Selecteer een visualisatie (een object in het dashboard).
5. Lees de beschrijving van de visualisatie en verken de resources die door de dashboardauteur zijn verstrekt.
6. Vouw de opties Samenvatting van data en Gedetecteerde uitschieters uit voor meer informatie over de data in die visualisatie.
7. Selecteer een markering of meerdere markeringen, zoals een staaf in een grafiek of een regio op een kaart, om informatie te zien over Data in deze markering en Toegepaste filters. Selecteer een enkele markering om een eventuele Uitleg te zien over de waarde.  
      
    ![Korte animatie die laat zien hoe de Datagids verschillende informatie weergeeft wanneer u op een dashboard, visualisatie of markering klikt](/tableau/current/nl-nl/online/nl-nl/Img/data_guide_ovw.gif)

## Datagids verkennen op verschillende niveaus

Standaard wordt Datagids gesloten wanneer u een werkmap opent. En u kunt Datagids openen in de werkbalk. Bovenaan het deelvenster Datagids ziet u de naam van het dashboard of de visualisatie die u hebt geselecteerd. Als dashboardauteur kunt u beschrijvingen schrijven voor zowel het dashboard als voor de afzonderlijke visualisaties waaruit uw dashboard bestaat.

### Details op dashboardniveau begrijpen

Op dashboardniveau doet Datagids het volgende:

- Geeft de naam, de auteur en de laatst gepubliceerde datum van het dashboard weer.
- Kan een beschrijving bevatten die is geschreven door de auteur van het dashboard en links naar gerelateerde resources, zoals video's of wikipagina's.
- Geeft een overzicht van de databronnen die door het dashboard worden gebruikt en details over de data, zoals welke dimensies en meetwaarden worden gebruikt.
- Onthult gedetecteerde uitschieters in het dashboard die zijn geïdentificeerd door Data uitleggen. Zie [Aan de slag met Data uitleggen](https://help.tableau.com/current/online/nl-nl/explain_data_basics.htm) voor meer informatie.  
      
    ![Het deelvenster Datagids op dashboardniveau](/tableau/current/nl-nl/online/nl-nl/Img/data_guide_dashboard_level.png)

### Details op visualisatieniveau begrijpen

Wanneer een gebruiker een specifieke visualisatie (dashboardobject) selecteert, doet Datagids het volgende:

- Geeft de naam van de visualisatie weer.
- Kan een beschrijving bevatten die is geschreven door de auteur van het dashboard en links naar gerelateerde resources, zoals video's of wikipagina's.
- Geeft een overzicht van de databronnen die door het dashboard worden gebruikt, inclusief de gebruikte dimensies en meetwaarden.
- Geeft een overzicht van toegepaste filters en data die in de visualisatie worden gebruikt, zodat u kunt identificeren hoe de data worden beïnvloed door filters die door gebruikers worden toegepast. Er worden alleen filters getoond die een gebruiker kan wijzigen.
- Heeft een samenvatting van de data die in de visualisatie worden gebruikt, inclusief het aantal datapunten en sorteerdetails.
- Onthult gedetecteerde uitschieters in de visualisatie die zijn geïdentificeerd door Data uitleggen. Zie [Aan de slag met Data uitleggen](https://help.tableau.com/current/online/nl-nl/explain_data_basics.htm) voor meer informatie.  
      
    ![Het deelvenster Datagids op visualisatieniveau](/tableau/current/nl-nl/online/nl-nl/Img/data_guide_viz_level.png)

### Details op markeringsniveau begrijpen

Wanneer een gebruiker een markering (of markeringen) selecteert, zoals een regio op een kaart, doet Datagids het volgende:

- Geeft de naam van de markering weer.
- Geeft een overzicht van toegepaste filters en data die in de visualisatie worden gebruikt, zodat u weet wat is opgenomen en wat is uitgesloten.
- Onthult gedetecteerde uitschieters in de visualisatie die zijn geïdentificeerd door Data uitleggen. Zie [Aan de slag met Data uitleggen](https://help.tableau.com/current/online/nl-nl/explain_data_basics.htm) voor meer informatie.
    
      
    ![Het deelvenster Datagids op markeringsniveau](/tableau/current/nl-nl/online/nl-nl/Img/data_guide_mark_level.png)

### Aanbevelingen ontvangen voor Tableau Pulse-statistieken

Wanneer een gebruiker in Tableau Cloud een visualisatie selecteert, toont Datagids aanbevolen statistieken op basis van de velden die in die visualisatie worden gebruikt. Gebruikers kunnen een aanbeveling selecteren om door te gaan met het configureren hiervan in Tableau Pulse. Zie [Statistieken maken met Tableau Pulse](https://help.tableau.com/current/online/nl-nl/pulse_create_metrics.htm) voor meer informatie.

Als er geen velden zijn die kunnen worden aanbevolen, maar de databron die door de visualisatie wordt gebruikt een gepubliceerde databron is, kunnen gebruikers de databron selecteren waarmee ze verbinding willen maken in Tableau Pulse. Als Datagids geen statistieken, velden of een databron kan aanbevelen, kunnen gebruikers Tableau Pulse nog steeds openen om helemaal opnieuw statistieken te maken.

![Het deelvenster Datagids met aanbevolen statistieken](/tableau/current/nl-nl/online/nl-nl/Img/pulse_data_guide_bootstrapping.png)

## Zichtbaarheid van Datagids beheren

Standaard wordt Datagids gesloten wanneer u een werkmap opent. Wanneer u Datagids opent of sluit, blijft deze status behouden voor alle werkmappen op de site. In 2023.1 of later kan een sitebeheerder Datagids verbergen voor alle gebruikers. Hiermee wordt de knop Datagids verwijderd van de Tableau-werkbalk in alle werkmappen op de site. Datagids verbergen:

1. Kies Instellingen in het linkerdeelvenster.
2. Scrol vanuit het tabblad Algemeen naar Beschikbaarheid van Datagids.
3. Kies Verbergen.
4. Kies Opslaan.