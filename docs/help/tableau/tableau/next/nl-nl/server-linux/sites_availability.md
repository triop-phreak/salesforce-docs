---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2609a0cf323d33934a65b4ad9ce48c068f61813dae407aed089c71e4d02f14a0
title: Sitebeschikbaarheid
collection: tableau
version: next
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/next/nl-nl/server-linux/sites_availability.md
canonical_url: https://help.tableau.com/v0.0/server-linux/nl-nl/sites_availability.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 60e2622c6a53046ff2fa9c4be4fe90f730bbc8493c6e8aa7c22675578a3f6e7d
description: Activate or suspend a Tableau Server site.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Sitebeschikbaarheid

Een site kan worden opgeschort of vergrendeld vanwege een fout bij het importeren van de site of omdat een serverbeheerder ervoor kiest om de site voor een bepaalde tijd op te schorten.

Wanneer een site is opgeschort, kan alleen de serverbeheerder de site activeren en weer beschikbaar maken.

**Opmerking**: Als een site wordt vergrendeld en u de pagina Sites niet kunt openen via de serverinterface, gebruikt u de opdracht [tsm sites unlock](https://help.tableau.com/v0.0/server-linux/nl-nl/cli_sites_tsm.htm#TSMUnlock) om de status te wijzigen naar actief.

## Een site activeren of opschorten

1. Klik in het sitemenu op Alle sites beheren en klik vervolgens op Sites.
2. Selecteer de site en selecteer vervolgens Acties > Activeren of Opschorten.
    
    ![Een lijst met Tableau-sites met een open vervolgkeuzemenu, waarbij de actie 'Activeren...' is geselecteerd.](/tableau/next/nl-nl/server-linux/nl-nl/Img/sites_activate.png)