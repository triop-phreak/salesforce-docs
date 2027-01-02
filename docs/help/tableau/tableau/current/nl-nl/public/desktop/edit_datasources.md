---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4b2d9f7051a3e7475a9261eba40a257c9c5ad503c3f65ccade19065ea6b5955d
title: Een gepubliceerde databron bewerken
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/public/desktop/edit_datasources.md
canonical_url: https://help.tableau.com/current/public/desktop/nl-nl/edit_datasources.htm
source_site: help.tableau.com
content_type: documentation
content_hash: bbd784cfe30e11625ee6d05291f08749d3fa195d258df1cab309f895b1cf4722
description: Edit, test, and roll back changes to a published data source without disrupting workbooks.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Doorgaan naar hoofdinhoud](#main-content)

# Een gepubliceerde databron bewerken

Stel u voor dat u een databron hebt gepubliceerd en dat uw team de databron in meerdere werkmappen gebruikt.Dit is een goed begin, maar u wilt nog een aantal wijzigingen doorvoeren om uw databron nog beter te maken.Voordat u deze wijzigingen doorvoert, wilt u zien hoe uw voorgestelde wijzigingen er in Tableau uitzien.Bovendien wilt u uw wijzigingen testen om er zeker van te zijn dat ze geen negatieve invloed hebben op bestaande werkmappen die gebruikmaken van de databron.

Door een gepubliceerde databron te bewerken, kunt u wijzigingen testen en verbeteringen aanbrengen in uw databron, terwijl u deze als één enkele databron behoudt.

**Opmerking**: Alleen gebruikers met de siterol Creator kan gepubliceerde databronnen in de browser bewerken.

U kunt een gepubliceerde databron _ook uitbreiden_ door uw wijzigingen in een nieuwe databron door te voeren.Een uitgebreide gepubliceerde databron plaatst uw overschrijvingen in een nieuwe databron zonder het origineel te wijzigen, en behoudt een verbinding met die oorspronkelijke databron.Zie [Gepubliceerde databronnen uitbreiden](https://help.tableau.com/current/pro/desktop/nl-nl/datasource_extend_compose.htm) voor meer informatie.

## Wijzigingen bewerken en testen

Of u nu een nieuwe gepubliceerde databron maakt of een bestaande gepubliceerde databron bewerkt, u kunt relaties aanmaken en het datamodel wijzigen vanaf de pagina Databron zonder uw browser te verlaten.Gebruik vervolgens het Kladblok om uw wijzigingen te testen, mappen te maken, hiërarchieën te ordenen en velden en aliassen te hernoemen voordat u uw databron publiceert.Tijdens het bewerken van uw databron beschikt u over dezelfde functies en functionaliteiten als bij het maken van content in Tableau Cloud.Zie [Functievergelijking webauthoring en Tableau Desktop](https://help.tableau.com/current/pro/desktop/nl-nl/server_desktop_web_edit_differences.htm) voor meer informatie.

Zo bewerkt u een gepubliceerde databron:

1. Navigeer op de pagina Start of Verkennen naar de databron die u wilt bewerken.
2. Klik op Databron bewerken.  
    ![Knop Databron bewerken](/tableau/current/nl-nl/public/desktop/nl-nl/Img/edit_published_data_source.png)
3. Klik op de pagina Databron om joins te maken of het schema te bewerken.
4. Klik op het Kladblokblad.
5. Ga naar het venster Data en maak mappen, orden hiërarchieën, hernoem velden en hun aliassen of werk metadata bij die zijn opgeslagen met de gepubliceerde databron.
6. Versleep velden naar het kladblok om te controleren of uw wijzigingen werken zoals verwacht.
7. Klik op Publiceren.

Net zoals u dat met werkboeken kunt doen, kunt u ook Publiceren als als u een kopie van de databron wilt maken.

**Opmerking:** Persoonlijke ruimtes ondersteunen geen gepubliceerde databronnen.

## Wijzigingen terugdraaien

Om de laatste versie van de gepubliceerde databron terug te zetten:

1. Navigeer naar de databron die u wilt terugzetten.
2. Klik Bestand.
3. Kies Terug naar Gepubliceerd.

![Vervolgkeuzemenu Bestand, optie Terug naar gepubliceerd](/tableau/current/nl-nl/public/desktop/nl-nl/Img/revert_to_published.png)

Hiermee zet u de laatst gepubliceerde versie van die databron terug.

## Ondersteunde verbindingen begrijpen

Als u gepubliceerde databronnen bewerkt, moet u ermee rekening houden dat databronnen die gebruikmaken van ingesloten wachtwoorden in Tableau Cloud en Tableau Server, niet kunnen worden bewerkt.

Bovendien is de pagina Databron niet beschikbaar voor gepubliceerde databronverbindingstypen die niet worden ondersteund, inclusief maar niet beperkt tot .hyper-bestandstypen.Zie [Creators: Verbinding maken met data op het web](https://help.tableau.com/current/public/desktop/nl-nl/creator_connect.htm) om te zien welke verbindingstypen worden ondersteund.

## Meer info over machtigingen

Om een gepubliceerde databron te bewerken, hebt u een Creator-licentie nodig met de machtiging Opslaan of Opslaan als voor databronnen in de betreffende map.Zie [Machtigingen](https://help.tableau.com/current/online/nl-nl/permissions.htm) voor meer informatie.

## Door een flow gepubliceerde databronnen bewerken

Als u wijzigingen aanbrengt in een databron die door een flow is gepubliceerd, worden de wijzigingen overschreven tijdens de volgende geplande flow.Bewerk in plaats daarvan de databron in de flow.Zie [Een flow publiceren op Tableau Server of Tableau Cloud](https://help.tableau.com/current/prep/nl-nl/prep_conductor_publish_flow.htm) voor meer informatie.