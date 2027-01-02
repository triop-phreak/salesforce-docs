---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1905738e01d8e2e3aac6f23dc1f6d7344e67d03ffa2586351beb97436bd9cb1f
title: Tableau Catalog inschakelen
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/online/dm_catalog_enable.md
canonical_url: https://help.tableau.com/current/online/nl-nl/dm_catalog_enable.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8e4668ed6c0a6287b97d782aea238d852bf5c8ed7ab415da753878f3d46582b2
description: Enable Tableau Catalog to discover and index content and metadata on your site.
products:
  - Tableau Cloud
  - Tableau Server
---
[Doorgaan naar hoofdinhoud](#main-content)

# Tableau Catalog inschakelen

[Tableau Catalog](https://help.tableau.com/current/online/nl-nl/dm_catalog_overview.htm) ontdekt en indexeert alle inhoud op uw Tableau Cloud-site of Tableau Server, inclusief werkmappen, databronnen, bladen, statistieken en flows. (De verouderde functie Statistieken is in februari 2024 buiten gebruik gesteld voor Tableau Cloud en in Tableau Server versie 2024.2. Zie [Statistieken maken en problemen met statistieken oplossen (buiten gebruik gesteld)](https://help.tableau.com/current/online/nl-nl/metrics_create.htm) voor meer informatie.) Indexering wordt gebruikt om informatie te verzamelen over de inhoud, of metadata, over het schema en de herkomst van de inhoud. Catalog identificeert vervolgens op basis van de metadata alle databases, bestanden en tabellen die worden gebruikt door de inhoud op uw Tableau Cloud-site of Tableau Server.

Catalog is verkrijgbaar met de Databeheer\-licentie. Zie [Over Databeheer](https://help.tableau.com/current/online/nl-nl/dm_overview.htm) voor meer informatie.

Naast Catalog zijn metadata over uw inhoud ook toegankelijk via de [Tableau Metadata-API](https://help.tableau.com/current/api/metadata_api/nl-nl/index.html) en de Tableau REST API met [Metadatamethoden](https://help.tableau.com/current/api/rest_api/nl-nl/REST/rest_api_ref_metadata.htm).

## Catalog in Tableau Cloud

Catalog wordt automatisch ingeschakeld als uw Tableau Cloud\-site Databeheer heeft.

Als u Tableau Cloud Standard hebt en upgradet naar een editie die Databeheer omvat, moet een sitebeheerder Catalog één keer inschakelen:

1. Meld u met uw beheerdersreferenties aan bij Tableau Cloud.
2. Klik in het navigatiedeelvenster links op Instellingen.
3. Schakel op het tabblad Algemeen onder Tableau Catalog het selectievakje Tableau Catalog inschakelen in.

Als uw Tableau Cloud\-site Databeheer heeft, wordt de inhoud die op uw Tableau Cloud\-site staat geïndexeerd. De tijd die nodig is om de inhoud te indexeren, is afhankelijk van de hoeveelheid inhoud die u hebt. Nadat de inhoud voor het eerst is geïndexeerd, controleert Catalog nieuw gepubliceerde inhoud en andere wijzigingen in assets en gaat dan door met indexeren op de achtergrond.

Als uw site wordt gedowngraded naar Standard, wordt Catalog uitgeschakeld.

## Problemen met Catalog oplossen

U of uw gebruikers kunnen een van de volgende problemen tegenkomen bij het gebruik van Catalog.

#### Berichten Time-outlimiet en Knooppuntlimiet overschreden

Om te zorgen dat Catalog-taken die een groot aantal resultaten moeten retourneren, niet alle ruimte in beslag nemen op , gebruikt Catalog limieten voor time-outs en knooppunten.

- **Time-outlimiet**
    
    Wanneer taken in Catalog de time-outlimiet bereiken, zien u en uw gebruikers het volgende bericht:
    
    “_Gedeeltelijke resultaten worden getoond. Tijdlimiet voor het verzoek is overschreden. Probeer het later opnieuw’_. of TIME\_LIMIT\_EXCEEDED
- **Knooppuntlimiet**
    
    Wanneer taken in Catalog de knooppuntlimiet bereiken, zien u en uw gebruikers het volgende bericht:
    
    NODE\_LIMIT\_EXCEEDED