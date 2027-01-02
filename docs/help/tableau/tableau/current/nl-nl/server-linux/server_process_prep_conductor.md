---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f0cea45b507d477a9c7f5a6e0dc03e2eace8264e282c86f92bee9223dee8cefb
title: Tableau Prep Conductor
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/server_process_prep_conductor.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/server_process_prep_conductor.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6f32c8daed774eee53ad5765271dc573077217e6d07131ca76a32ae58dbcee98
description: Understand the Tableau Prep Conductor process that runs flows.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Tableau Prep Conductor

Het proces van Tableau Prep Conductor voert flows uit en maakt ze gereed voor opname door de datacatalogus. Hierbij wordt gebruikt gemaakt van de plannings- en trackingfunctionaliteit van Tableau Server, zodat u actieve flows kunt automatiseren om de flowuitvoer bij te werken. Vanaf 2020.4 is Databeheer alleen nodig om flows te plannen die op Tableau Server worden uitgevoerd. Zie [Tableau Prep Conductor](https://help.tableau.com/current/server-linux/nl-nl/prep_publishserver_overview.htm) voor meer informatie.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Proces</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>Tableau Prep Conductor</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Status</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Status van het proces Tableau Prep Conductor is zichtbaar op de statuspagina. Zie <a href="https://help.tableau.com/current/server-linux/nl-nl/service_viewstatus.htm" class="xref">Serverprocesstatus weergeven</a> voor meer informatie.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>Loggen</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Logboeken gegenereerd door het proces Tableau Prep Conductor bevinden zich in <code><code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code>flowprocessor</code>. Zie <a href="https://help.tableau.com/current/server-linux/nl-nl/logs_loc.htm" class="xref">Tableau Server-logboeken en locaties van logboekbestanden</a> voor meer informatie.</td></tr></tbody></table>

Tableau Prep Conductor gebruikt de volgende componenten om flows uit te voeren:

- **Backgrounder:** Tableau Prep Conductor gebruikt het backgrounderproces om flows uit te voeren. Backgrounder is single-threaded, wat betekent dat elk instantie van het backgrounderproces op een knooppunt één flow tegelijk kan uitvoeren. Door meer backgrounders aan een knooppunt toe te voegen, kunt u het aantal flows uitbreiden dat parallel op dat knooppunt kan worden uitgevoerd. De backgrounderprocessen kunnen maximaal de helft van het aantal fysieke kernen van dat knooppunt beslaan.
- **Connectors:** Prep Conductor gebruikt de ondersteunde Tableau-dataconnectors om verbinding te maken met data. Zie [Ondersteunde connectors](https://www.tableau.com/nl-nl/products/techspecs) voor een lijst met ondersteunde connectors.
- **Data-engine:** wijzigingen in data of transformatiestappen in uw flow die niet naar de onderliggende databron kunnen worden gepusht, worden verwerkt met behulp van het data-engineproces. SQL Server ondersteunt bijvoorbeeld geen reguliere expressies. Wanneer u verbinding maakt met SQL Server, kunt u met Tableau Prep berekeningen van reguliere expressies schrijven. Tableau Prep Conductor gebruikt data-engine om de data tijdelijk te laden en vervolgens de reguliere expressie uit te voeren.

## Prestatie- en schaalaanbevelingen

- **Flows naar een afzonderlijk knooppunt isoleren:** als u Tableau Prep Conductor op een apart knooppunt uitvoert, worden flow-workflows van andere Tableau-werkvoorraden geïsoleerd. Dit wordt aanbevolen omdat Prep-flows veel CPU en RAM vergen.
- **Planningen van flows beheren:** u kunt de uitvoering van de flow regelen door planningen te maken. Met deze planningen kunt u bepalen wanneer flows worden uitgevoerd, hoe vaak ze worden uitgevoerd, wat de prioriteit van de planning is en of items in de planning serieel of parallel moeten worden uitgevoerd.
- **Resources toevoegen:** wanneer u uw Tableau Prep Conductor-omgeving opschaalt, raden wij u aan om op te schalen naar een box met acht fysieke kernen per knooppunt, waarbij op elk knooppunt maximaal vier achtergrondprogrammeringen worden uitgevoerd. Naarmate u meer resources nodig hebt, raden wij u aan meer knooppunten aan uw serveromgeving toe te voegen.

U kunt gebruikersactiviteit en prestaties van flows monitoren met behulp van beheerweergaven. Zie [Flowstatus en -prestaties monitoren](https://help.tableau.com/current/server-linux/nl-nl/prep_conductor_monitor_flow.htm) voor meer informatie.

## Topologie en configuratie

Standaard is Tableau Prep Conductor automatisch ingeschakeld op een knooppunt waarop backgrounder is ingeschakeld. Als de knooppuntrol is ingesteld om flows uit te sluiten, wordt Tableau Prep Conductor niet op dat knooppunt geïnstalleerd. Zie [Workloadbeheer via knooppuntrollen](https://help.tableau.com/current/server-linux/nl-nl/server_node_roles.htm) voor meer informatie.

Het wordt aanbevolen om Tableau Prep Conductor in te schakelen op een speciaal knooppunt om flows uit te voeren. Zie de volgende onderwerpen voor meer informatie:

- Zie [Stap 1 (nieuwe installatie): Tableau Server installeren met Tableau Prep Conductor](https://help.tableau.com/current/server-linux/nl-nl/prep_conductor_new_install.htm) voor nieuw Tableau Server-installaties.
- Zie [Stap 1 (bestaande installatie): Tableau Prep Conductor inschakelen](https://help.tableau.com/current/server-linux/nl-nl/prep_conductor_add_to_existing_install.htm) om Tableau Prep Conductor op een bestaande installatie van Tableau Server in te schakelen.