---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b3c10f531f1628d9abbfd142944af909f3abc5aefbb5caa0c367e309db94120e
title: Tijdreeksservice
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/server_process_timeseries.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/server_process_timeseries.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3ba21d2f2dfbcb1340ef0bc4363f33d0c6419867ca3ac9fd50780a10e1673ca4
description: Understand the Tableau Server Index and Search Server process based on OpenSearch.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Tijdreeksservice

**Versie:** toegevoegd in versie 2026.3.0.

De tijdreeksservice ondersteunt Tableau -inzichten in Tableau Server. De service genereert inzichten door query's uit te voeren op data via de VizQL-dataservice (Headless BI). In Tableau Server wordt de service gebruikt door de mogelijkheid Tableau Agent in Dashboards-inzichten. De service werkt samen met de inzichtenservice die op hetzelfde knooppunt moet worden uitgevoerd.

De tijdreeksservice is beschikbaar als u een Server+-licentie hebt. De VizQL-dataservice moet ook geïmplementeerd zijn.

## Serverconfiguratie

De tijdreeksservice wordt automatisch geïnstalleerd op het eerste knooppunt.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Proces</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p> Time Series Service (<code>timeseriesservice</code>)</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Status</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">De status van de  Time Series Service is zichtbaar op de statuspagina en kan worden bekeken via de TSM&nbsp;CLI. Zie <a href="https://help.tableau.com/current/server-linux/nl-nl/service_viewstatus.htm" class="xref">Serverprocesstatus weergeven</a> voor meer informatie.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>Logboekregistratie</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Logboeken gegenereerd door de  Time Series Service bevinden zich in <code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code><code>timeseriesservice</code>. Zie <a href="https://help.tableau.com/current/server-linux/nl-nl/logs_loc.htm" class="xref">Tableau Server-logboeken en locaties van logboekbestanden</a> voor meer informatie. Het logboekbestand heet timeseriesservice_&lt;nodeid&gt;.log, roteert na 100 MB en bewaart de 5 meest recente back-ups</td></tr></tbody></table>

## Wat gebeurt er als de tijdreeksservice uitvalt?

Als de service onverwacht uitvalt, wordt deze door Tableau Server automatisch opnieuw opgestart. Als de service binnen 60 seconden meer dan 3 keer uitvalt, wordt deze uitgeschakeld en niet automatisch opnieuw opgestart. Nog lopende processen die niet meer reageren, worden niet automatisch opnieuw opgestart. Zolang de service offline is, zijn alleen Inzichten niet beschikbaar; de rest van Tableau Server blijft werken, maar `tsm status` geeft aan dat de tijdreeksservice niet actief is. Verzoeken die in behandeling waren toen de service uitviel, retourneren een fout. Er wordt niet geprobeerd deze opnieuw uit te voeren.

## Topologie en configuratie

Voor de tijdreeksservice gelden de volgende topologievereisten:

- Vereist op hetzelfde knooppunt: op elk knooppunt waarop de tijdreekssservice wordt uitgevoerd, moeten ook de inzichtenservice (insightsservice) en de VizQL-dataservice (vizqldataservice) worden uitgevoerd. De VizQL-dataservice vereist op zijn beurt de VizData Service (vizdataservice) op dat knooppunt. TSM dwingt dit af wanneer u de topologie wijzigt en voegt een ontbrekende vereiste service automatisch toe.

- Aanbevolen colocatie: geen aanvullende services, alleen de hierboven vereiste services.
- Mag geen knooppunt delen met: geen beperkingen.
- Aantal instanties: standaard wordt 1 instantie uitgevoerd op het eerste knooppunt (bij een upgrade wordt deze toegevoegd aan het eerste knooppunt waarop de VizQL-dataservice wordt uitgevoerd). De service is optioneel en ondersteunt meerdere instanties. De standaardlimiet van 8 instanties van een proces per knooppunt is van toepassing.

## Hoge beschikbaarheid

De standaard tijdreeksservice is één instantie die wordt uitgevoerd op het eerste knooppunt. Voor hoge beschikbaarheid van de tijdreeksservice configureert u 1 instantie op elk van ten minste twee knooppunten. Op elk van deze knooppunten moeten ook de inzichtenservice, de VizQL-dataservice en de VizData Service worden uitgevoerd.

We raden u aan instanties op extra knooppunten toe te voegen in plaats van meerdere instanties op één knooppunt uit te voeren.

Als er meerdere tijdreeksservice-processen actief zijn, heeft het uitvallen van één proces geen invloed op de andere instanties en kunnen nieuwe aanvragen worden gerouteerd naar de resterende gezonde instanties. Verzoeken die in behandeling waren op de uitgevallen instantie retourneren een fout. Er wordt niet geprobeerd deze opnieuw uit te voeren.

## Prestatie- en schaalaanbevelingen

De tijdreeksservice is niet veeleisend en beheerders hoeven geen instellingen op te geven. Niet de tijdreeksservice, maar de CPU van VizQL Server is de beperkende factor. Als inzichten traag functioneren, monitort u de capaciteit van VizQL Server en de VizQL-dataservice en schaalt u deze op voordat u instanties van de tijdreeksservice toevoegt.