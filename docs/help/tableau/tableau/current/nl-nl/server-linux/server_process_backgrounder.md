---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 763d7a23833c36baef5984f99ccb2f355adab753e744b9a89a3700df3c29dced
title: Tableau Server Backgrounder-proces
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/server_process_backgrounder.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/server_process_backgrounder.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 08daa2219ea44df5f196c8316a93c34ae4d21d190e9bc08e941ff659b3ae9b6b
description: Understand the Tableau Server Backgrounder process that runs server jobs.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Tableau Server Backgrounder-proces

Met het Backgrounder-proces worden serverjobs uitgevoerd, waaronder extractvernieuwingen, abonnementen, flowuitvoeringen en datagestuurde meldingen. Jobs worden zowel gestart vanuit geplande taken als wanneer ze handmatig worden gestart met ‘Nu uitvoeren’, REST API of tabcmd-opdrachten.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Proces</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>Backgrounder</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Status</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Status van het proces  Backgrounder  is zichtbaar op de statuspagina. Zie <a href="https://help.tableau.com/current/server-linux/nl-nl/service_viewstatus.htm" class="xref">Serverprocesstatus weergeven</a> voor meer informatie.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>Loggen</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Logboeken gegenereerd door het proces  Backgrounder  bevinden zich in <code><code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code>backgrounder</code>. Zie <a href="https://help.tableau.com/current/server-linux/nl-nl/logs_loc.htm" class="xref">Tableau Server-logboeken en locaties van logboekbestanden</a> voor meer informatie.</td></tr></tbody></table>

Wat gebeurt er als een Backgrounder-proces mislukt? Jobs in het mislukte Backgrounder-proces worden opnieuw uitgevoerd zodra het Backgrounder-proces is hersteld van de storing. De meeste achtergrondjobs worden periodiek uitgevoerd. Dezelfde achtergrondtaak wordt op het eerstvolgende geplande tijdstip opgepakt en normaal uitgevoerd door een functionerend Backgrounder-proces.

Mislukte Backgrounder-processen worden automatisch opnieuw opgestart, zolang de computer zelf verder in goede staat is. De mislukte jobs worden opnieuw uitgevoerd.

Om het Backgrounder-proces maximaal beschikbaar te maken, moet u een of meer instanties configureren die op meerdere knooppunten in het cluster worden uitgevoerd.

## Backgrounder-resources beheren

Zoals eerder in dit onderwerp vermeld, voeren Backgrounders servertaken uit en kunnen ze veel resources verbruiken. Er zijn verschillende manieren waarop u de resources kunt beheren die Backgrounder nodig heeft om de servertaken uit te voeren:

- Verhoog het aantal instanties op een specifiek knooppunt: Backgrounder bevat één thread. Er kan slechts één job tegelijk worden uitgevoerd. Door meer Backgrounder-instanties aan een knooppunt toe te voegen, kunt u het aantal jobs dat parallel op dat knooppunt kan worden uitgevoerd, vergroten. Houd er echter rekening mee dat elke gestarte job zelf meerdere threads kan gebruiken. U kunt Backgrounder-instanties toevoegen tot de helft van het aantal kernen. Wanneer u beslist waar en hoeveel Backgrounders u wilt uitvoeren, moet u er rekening mee houden dat elk Backgrounder-proces dat voor een job wordt gestart, meerdere threads kan gebruiken. Het toevoegen van Backgrounder-instanties kan de effectiviteit van elk proces beperken. Houd er ook rekening mee hoe andere serverprocessen de beschikbare capaciteit van elke machine beïnvloeden.
- Isoleer het Backgrounder-proces: Als u Tableau Server op een cluster met meerdere knooppunten uitvoert, kunt u een of meer knooppunten toewijzen aan het uitvoeren van Backgrounder. Zie [Aanbevolen baselineconfiguraties](https://help.tableau.com/current/server-linux/nl-nl/server_baseline_config.htm) voor meer informatie.
- Knooppuntrollen: U kunt ook het type jobs of de workload scheiden die de Backgrounder op een knooppunt uitvoert. U kunt bijvoorbeeld één knooppunt hebben dat uitsluitend extractvernieuwingen uitvoert. Zie [Workloadbeheer via knooppuntrollen](https://help.tableau.com/current/server-linux/nl-nl/server_node_roles.htm) voor meer informatie.
- Gebruikers beperken in het handmatig uitvoeren van jobs: Momenteel kunnen gebruikers extractvernieuwingen, flowuitvoeringen en abonnementen uitvoeren via de webinterface, REST API en tabcmd-opdrachten. Ze kunnen dit op elk moment van de dag doen. Dit kan serverresources in beslag nemen op momenten dat uw server bezig is met andere activiteiten. Vanaf Tableau Server 2020.1 is er een nieuwe instelling voor Nu uitvoeren waarmee de serverbeheerder kan kiezen of gebruikers jobs handmatig mogen uitvoeren of niet. Door de optie Nu uitvoeren uit te schakelen, krijgt u meer controle over hoe Backgrounders worden gebruikt en kunt u de belasting beter voorspellen. Dit is niet van toepassing op en heeft geen invloed op jobs die worden gegenereerd voor geplande taken. Zie [Serverinstellingen (algemeen en aanpassing)](https://help.tableau.com/current/server-linux/nl-nl/maintenance_set.htm) voor meer informatie over het configureren van deze instelling.

## Gerelateerde inhoud

- [De prestaties van groepssynchronisaties verbeteren](https://help.tableau.com/current/server-linux/nl-nl/groups_globalsync.htm#Improvin)