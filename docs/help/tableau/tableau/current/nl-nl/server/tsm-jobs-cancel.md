---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ea3a989993a31ff553e41054050cf84ca3034ce82e5ab97cee8b6f320f7185cb
title: TSM-jobs annuleren
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server/tsm-jobs-cancel.md
canonical_url: https://help.tableau.com/current/server/nl-nl/tsm-jobs-cancel.htm
source_site: help.tableau.com
content_type: documentation
content_hash: dc3388a6e42bd829ea646c05f0095cf2a56a9a921109658ef07b783020223111
description: Cancel TSM jobs using the web interface or CLI.
---
[Doorgaan naar hoofdinhoud](#main-content)

# TSM-jobs annuleren

TSM-jobs kunnen worden geannuleerd via de TSM-webinterface of TSM CLI. Er zijn veel TSM-jobs, maar alleen bepaalde jobs kunnen worden geannuleerd als ze eenmaal in uitvoering zijn. Elke job die nog niet is gestart, kan worden geannuleerd met behulp van TSM CLI.

**TSM-webinterface**: Voor jobs die geannuleerd kunnen worden terwijl ze worden uitgevoerd, is de optie Annuleren beschikbaar in het dialoogvenster Job, zoals hieronder weergegeven:

![Bevestigingsvenster voor het annuleren van een actieve taak.](/tableau/current/nl-nl/server/nl-nl/Img/tsm-job--confirm-cancel.png)

**TSM-CLI:** Zie [tsm jobs](https://help.tableau.com/current/server/nl-nl/cli_jobs_tsm.htm) voor het annuleren van jobs met behulp van TSM CLI.

Zie [Tableau Service Manager-jobs](https://help.tableau.com/current/server/nl-nl/tsm-jobs.htm) voor meer informatie over TSM-jobs in het algemeen.

## Jobs die in uitvoering zijn annuleren

Alleen bepaalde jobs kunnen worden geannuleerd als ze al worden uitgevoerd: Opschonen, Bestandsarchief buiten gebruik stellen, Back-up genereren, Server opnieuw starten, Server starten. Het annuleringsgedrag kan verschillen, afhankelijk van de job en de status van de job op het moment dat deze werd geannuleerd. Hieronder wordt dit uitgebreid uitgelegd:

- **Opschonen:** Als u een opschoon-job annuleert, worden alle services gestopt die waren gestart om het opschonen uit te voeren. Afhankelijk van wanneer de job werd geannuleerd, kunnen sommige bestanden al zijn verwijderd en andere nog niet. Het resultaat is dus een gedeeltelijke opschoning.
- **Bestandsarchief buiten gebruik stellen:** Als u deze job annuleert, wordt de Tableau Server Bestandsarchief-topologie teruggezet naar de status waarin deze zich bevond voordat het buitengebruikstellingsproces werd gestart.
- **Back-up genereren:** Als u deze job annuleert, worden alle services gestopt die voor de back-up worden gebruikt, en probeert Tableau Server alle bestanden te verwijderen die als onderdeel van het back-upproces zijn gemaakt.
- **Server opnieuw starten**:
    - Als de job wordt geannuleerd wanneer Tableau Server-processen worden stopgezet: de job is geannuleerd, maar de services zullen proberen een gestopte status te bereiken.
    - Als de job wordt geannuleerd terwijl Tableau Server-processen opnieuw worden gestart: de job is geannuleerd, maar de services zullen proberen opnieuw te starten.
- **Server starten**: De job wordt geannuleerd, maar de processen proberen nog steeds te starten.
- **Server stoppen**: De job wordt geannuleerd, maar de services zullen proberen te stoppen.

Hieronder staan enkele van de belangrijkste redenen waarom u een job wellicht wilt annuleren:

1. Omdat slechts één tsm-job tegelijk kan worden uitgevoerd, moet u mogelijk een huidige job annuleren als u in plaats daarvan een andere job wilt uitvoeren.
2. Als de actieve job wijzigingen in de Tableau Server inhoudt die u niet van plan was door te voeren.