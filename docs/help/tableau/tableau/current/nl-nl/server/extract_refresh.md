---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 154d587c193522ad39ea16863c4afd24712ed244bd48c663d792195604632a42
title: Vernieuwingstaken automatiseren
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server/extract_refresh.md
canonical_url: https://help.tableau.com/current/server/nl-nl/extract_refresh.htm
source_site: help.tableau.com
content_type: documentation
content_hash: fa5fd26911d8765c9e975791cc0e4c3089f82077b31c420bf049e539572ef8b5
description: Automate extract refresh tasks using schedules and tabcmd on Tableau Server.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Vernieuwingstaken automatiseren

U kunt extractvernieuwingstaken koppelen aan schema's in Tableau Server om extractvernieuwingen te automatiseren. U kunt extractvernieuwingen ook automatiseren met behulp van tabcmd, een opdrachtregelprogramma dat u kunt downloaden voor gebruik met Tableau Server. In het bijzonder kunt u gebruik maken van de `refreshextracts`\-opdracht in combinatie met andere opdrachten in uw eigen script. Bijvoorbeeld:

`tabcmd login - http://mytabserver -u jsmith -p P@ssw0rd! refreshextracts --datasource salesq4`

**Opmerking:** Wanneer een extractvernieuwing wordt uitgevoerd op extracten die zijn gemaakt in Tableau 10.4 en eerder (dat wil zeggen, een .tde-extract), wordt het extract automatisch geüpgraded naar een .hyper-extract. Hoewel er veel voordelen zitten aan het upgraden naar een .hyper extract, kunnen uw gebruikers het extract niet openen met lagere versies van Tableau Desktop. Zie [Extracten upgraden naar .hyper-indeling](https://help.tableau.com/current/server/nl-nl/extracting_upgrade.htm) voor meer informatie. 

## Opmerkingen

- Het subbereik wordt automatisch omgezet naar UTC. In omgevingen met andere tijdzones dan UTC, configureert u het subbereik op basis van UTC.

Zie [tabcmd](https://help.tableau.com/current/server/nl-nl/tabcmd.htm) voor informatie over het downloaden van het hulpprogramma tabcmd.