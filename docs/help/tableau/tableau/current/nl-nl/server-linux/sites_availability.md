---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8e322e478d384c006c0e54bb675245772cb5ee2d17af8f7b65662b4e7883d9a4
title: Sitebeschikbaarheid
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/sites_availability.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/sites_availability.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b4f89eca714e41751f21a2fa38136787bb9fa5b8d3ee167057e3646ac2da5650
description: Activate or suspend a Tableau Server site.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Sitebeschikbaarheid

Een site kan worden opgeschort of vergrendeld vanwege een fout bij het importeren van de site of omdat een serverbeheerder ervoor kiest om de site voor een bepaalde tijd op te schorten.

Wanneer een site is opgeschort, kan alleen de serverbeheerder de site activeren en weer beschikbaar maken.

**Opmerking**: Als een site wordt vergrendeld en u de pagina Sites niet kunt openen via de serverinterface, gebruikt u de opdracht [tsm sites unlock](https://help.tableau.com/current/server-linux/nl-nl/cli_sites_tsm.htm#TSMUnlock) om de status te wijzigen naar actief.

## Een site activeren of opschorten

1. Klik in het sitemenu op Alle sites beheren en klik vervolgens op Sites.
2. Selecteer de site en selecteer vervolgens Acties > Activeren of Opschorten.
    
    ![Een lijst met Tableau-sites met een open vervolgkeuzemenu, waarbij de actie 'Activeren...' is geselecteerd.](/tableau/current/nl-nl/server-linux/nl-nl/Img/sites_activate.png)