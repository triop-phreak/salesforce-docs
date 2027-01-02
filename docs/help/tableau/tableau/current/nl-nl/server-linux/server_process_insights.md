---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b73ace93eb3bfd7387bb325405e3b7395a4b2b498c4d189506d8b57f4bb06e00
title: Inzichtenservice
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/server_process_insights.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/server_process_insights.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b4fd377084fc6d44a282d1f23f683c4eba3935d81c105fb38a84316b9e614749
description: Understand the Tableau Server Index and Search Server process based on OpenSearch.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Inzichtenservice

**Versie:** toegevoegd in versie 2026.3.0.

De inzichtenservice ondersteunt Tableau -inzichten in Tableau Server. De service genereert inzichten door query's uit te voeren op data via de VizQL-dataservice (Headless BI). In Tableau Server wordt de service gebruikt door de mogelijkheid Tableau Agent in Dashboards-inzichten. De service werkt samen met de tijdreeksservice die op hetzelfde knooppunt moet worden uitgevoerd.

De inzichtenservice is beschikbaar als u een Server+-licentie hebt. De VizQL-dataservice moet ook geïmplementeerd zijn.

## Serverconfiguratie

De inzichtenservice wordt automatisch geïnstalleerd op het eerste knooppunt.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Proces</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p> Insights Service (<code>insightsservice</code>)</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Status</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">De status van de   Insights Service is zichtbaar op de statuspagina en kan worden bekeken via de TSM&nbsp;CLI. Zie <a href="https://help.tableau.com/current/server-linux/nl-nl/service_viewstatus.htm" class="xref">Serverprocesstatus weergeven</a> voor meer informatie.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>Logboekregistratie</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Logboeken gegenereerd door de  Insights Service bevinden zich in <code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code><code>insightsservice</code>. Zie <a href="https://help.tableau.com/current/server-linux/nl-nl/logs_loc.htm" class="xref">Tableau Server-logboeken en locaties van logboekbestanden</a> voor meer informatie. Het logboekbestand heet insightsservice_&lt;nodeid&gt;.log, roteert na 100 MB en bewaart de 5 meest recente back-ups</td></tr></tbody></table>

## Wat als de inzichtenservice uitvalt?

Als de service onverwacht uitvalt, wordt deze door Tableau Server automatisch opnieuw opgestart. Als de service binnen 60 seconden meer dan 3 keer uitvalt, wordt deze uitgeschakeld en niet automatisch opnieuw opgestart. Nog lopende processen die niet meer reageren, worden niet automatisch opnieuw opgestart. Zolang de service offline is, zijn alleen Inzichten niet beschikbaar; de rest van Tableau Server blijft werken, maar `tsm status` geeft aan dat de inzichtenservice niet actief is. Verzoeken die in behandeling waren toen de service uitviel, retourneren een fout. Er wordt niet geprobeerd deze opnieuw uit te voeren.

## Topologie en configuratie

Voor de inzichtenservice gelden de volgende topologievereisten:

- Vereist op hetzelfde knooppunt: op elk knooppunt waarop de inzichtenservice wordt uitgevoerd, moeten ook de tijdreeksservice (`timeseriesservice`) en de VizQL-dataservice (`vizqldataservice`) worden uitgevoerd. De VizQL-dataservice vereist op zijn beurt de VizData Service (`vizdataservice`) op dat knooppunt. TSM dwingt dit af wanneer u de topologie wijzigt en voegt een ontbrekende vereiste service automatisch toe.

- Aanbevolen colocatie: geen aanvullende services, alleen de hierboven vereiste services.
- Mag geen knooppunt delen met: geen beperkingen.
- Aantal instanties: standaard wordt 1 instantie uitgevoerd op het eerste knooppunt (bij een upgrade wordt deze toegevoegd aan het eerste knooppunt waarop de VizQL-dataservice wordt uitgevoerd). De service is optioneel en ondersteunt meerdere instanties. De standaardlimiet van 8 instanties van een proces per knooppunt is van toepassing.

## Hoge beschikbaarheid

De standaard inzichtenservice is één instantie die wordt uitgevoerd op het eerste knooppunt. Voor hoge beschikbaarheid van de inzichtenservice configureert u 1 instantie op elk van ten minste twee knooppunten. Op elk van deze knooppunten moeten ook de tijdreeksservice, de VizQL-dataservice en de VizData Service worden uitgevoerd.

We raden u aan instanties op extra knooppunten toe te voegen in plaats van meerdere instanties op één knooppunt uit te voeren.

Als er meerdere inzichtenservice-processen actief zijn, heeft het uitvallen van één proces geen invloed op de andere instanties en kunnen nieuwe aanvragen worden gerouteerd naar de resterende gezonde instanties. Verzoeken die in behandeling waren op de uitgevallen instantie retourneren een fout. Er wordt niet geprobeerd deze opnieuw uit te voeren.

## Prestatie- en schaalaanbevelingen

De inzichtenservice is niet veeleisend en beheerders hoeven geen instellingen op te geven. Niet de inzichtenservice, maar de CPU van VizQL Server is de beperkende factor. Als inzichten traag functioneren, monitort u de capaciteit van VizQL Server en de VizQL-dataservice en schaalt u deze op voordat u inzichtenservice-instanties toevoegt.