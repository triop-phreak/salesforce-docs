---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a6790afc589699aeed1966d1ad08c2fd6bd8669e83714c96f50402640fbb593a
title: Koppeling naar een PNG-, PDF- of CSV-bestand van een weergave
collection: tableau
version: next
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/next/nl-nl/pro/desktop/link_view.md
canonical_url: https://help.tableau.com/v0.0/pro/desktop/nl-nl/link_view.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 45ad832106d488c8be071cc44dde5a8e9737e746c4bf074e316536d57cdd7d4f
description: Link to PNG, PDF, or CSV versions of a view for sites that don't support embedding.
products:
  - Tableau Cloud
  - Tableau Server
---
[Doorgaan naar hoofdinhoud](#main-content)

# Koppeling naar een PNG-, PDF- of CSV-bestand van een weergave

**Opmerking:** Zie [Weergaven en werkmappen downloaden](https://help.tableau.com/v0.0/pro/desktop/nl-nl/export.htm) om naar deze formaten te downloaden in plaats van ernaar te linken; of, als u Tableau Desktop gebruikt, zie [Weergaven exporteren](https://help.tableau.com/v0.0/pro/desktop/nl-nl/save_export_image.htm) en [Data exporteren](https://help.tableau.com/v0.0/pro/desktop/nl-nl/save_export_data.htm).

Als u werkt met een website of applicatie die geen ondersteuning biedt voor [ingesloten, interactieve Tableau-weergaven](https://help.tableau.com/v0.0/pro/desktop/nl-nl/embed.htm), kunt u linken naar PNG- of PDF-versies ervan.

Als u bekend bent met scripting, kunt u ook koppelingen gebruiken om automatisch meerdere weergaven te converteren naar PNG's, PDF's of zelfs CSV's. De resulterende bestanden kunnen worden gedeeld met mensen die geen Tableau Cloud- of Tableau Server-account hebben, kunnen worden opgenomen in presentaties of kunnen worden gearchiveerd voor toekomstig gebruik.

Wanneer u naar een van deze formaten linkt, worden altijd de meest recente data geladen die op de server beschikbaar zijn. Houd er echter rekening mee dat CSV's van dashboards slechts naar één werkblad linken: het werkblad waarvan de titel in alfabetische volgorde als eerste staat.

1. Zorg er met de hulp van een Tableau-inhoudseigenaar of -sitebeheerder voor dat uw publiek [gemachtigd is om de inhoud te openen](https://help.tableau.com/current/online/nl-nl/permissions.htm). (Als u een script gebruikt om meerdere bestanden te verwerken, hebt u alleen toegang nodig.)
    - Voor links naar PNG- en PDF-bestanden hebben gebruikers de machtiging Afbeelding/PDF downloaden nodig.
    - Voor koppelingen naar CSV's hebben gebruikers de machtiging Samenvatting data downloaden nodig.
2. Vervang het einde van de browser-URL van een weergave door de juiste bestandsextensie.
    
    Verander bijvoorbeeld `http://<servername>/#/views/<workbook>/sheet**?:iid=7**` naar `http://<servername>/#/views/<workbook>/sheet**.png**`
3. Als u een weergave wilt filteren, voegt u een vraagteken toe na de bestandsextensie, gevolgd door [URL-parameters](https://help.tableau.com/v0.0/pro/desktop/nl-nl/embed_structure.htm#Adding) die de datastructuur van de weergave weerspiegelen.
    
    Verander bijvoorbeeld `http://<servername>/#/views/<workbook>/sheet.png` naar `http://<servername>/#/views/<workbook>/sheet.png**?Region=South&Department=Sales**`