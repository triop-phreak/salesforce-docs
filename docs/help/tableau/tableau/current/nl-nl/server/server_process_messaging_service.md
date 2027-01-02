---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3d5d83fe311fd226aee6e695d89c819e9dfc4452a7a0c72fab21cac773f893a3
title: Tableau Server - Berichtenservice
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server/server_process_messaging_service.md
canonical_url: https://help.tableau.com/current/server/nl-nl/server_process_messaging_service.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 54bc08bc661a973e2dbcf814b2bc60abe95be1871bcc90171cc9ba7a2ad36f39
description: Understand the Tableau Server Messaging Service based on Apache ActiveMQ.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Tableau Server - Berichtenservice

De berichtenservice van Tableau Server maakt vanaf versie 2019.4 gebruik van Apache ActiveMQ. Dit is een publicatie-/abonnementsplatform dat veilige, schaalbare, performante en zeer beschikbare communicatie via berichten voor microservices mogelijk maakt. De berichtenservice wordt gebruikt om communicatie tussen microservices in Tableau Server te ondersteunen.

De server voert standaard één instantie van de berichtenservice uit. In versie 2020.1 en hoger kunt u, als u een exemplaar van Tableau Server met meerdere knooppunten hebt, een tweede instantie van de berichtenservice configureren.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1" style="width: 15%;"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Proces</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Berichtenservice</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Status</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">De status van de berichtenservice is zichtbaar op de statuspagina en vanaf de opdrachtregel met behulp van de opdracht<code> tsm status -v</code>. Zie <a href="https://help.tableau.com/current/server/nl-nl/service_viewstatus.htm" class="xref">Serverprocesstatus weergeven</a> voor meer informatie.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>Loggen</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Logboeken gegenereerd door het gatewayproces bevinden zich in <code><code>C:\ProgramData\Tableau\Tableau Server\data\tabsvc\logs\</code>activemqserver</code>. Zie <a href="https://help.tableau.com/current/server/nl-nl/logs_loc.htm" class="xref">Tableau Server-logboeken en locaties van logboekbestanden</a> voor meer informatie.</td></tr></tbody></table>

## Wat als de berichtenservice niet goed werkt?

Als de berichtenservice stopt of niet opstart, zijn de gevolgen afhankelijk van of u één of twee instanties van de berichtenservice hebt geconfigureerd.

### Meerdere instanties van berichtenservice (meerdere knooppunten, versie 2020.1 en hoger)

U kunt twee instanties van de berichtenservice configureren als u versie 2020.1 of hoger hebt, _en_ u een installatie met meerdere knooppunten van Tableau Server hebt. Als in dit geval één instantie uitvalt, verwerkt de andere instantie al het verkeer. U kunt de mislukte instantie verwijderen en opnieuw installeren.

### Eén instantie van de berichtenservice

Als u een installatie met één knooppunt van Tableau Server hebt, bent u beperkt tot één instantie van de berichtenservice. In dit geval blijft Tableau Server functioneren als de geconfigureerde instantie uitvalt, maar de status wordt weergegeven als 'Gedegradeerd'. Gebeurtenisberichten die naar de berichtenservice zijn verzonden terwijl deze niet beschikbaar was, kunnen verloren gaan, zelfs als de service opnieuw wordt opgestart. Gebeurtenisberichten bevatten wijzigingen in de machtigingen voor projecten.

Als de berichtenservice stopt, wordt deze automatisch opnieuw opgestart, op voorwaarde dat de computer zelf verder gezond is.

## Berichtenservice in een cluster met meerdere knooppunten

Hoe u de berichtenservice in een cluster met meerdere knooppunten configureert, is afhankelijk van welke versie van Tableau Server u gebruikt. In alle gevallen moet u één instantie van de berichtenservice uitvoeren.

Vanaf versie 2020.1 kunt u in een omgeving met meerdere knooppunten twee instanties van de service uitvoeren. Wij raden u aan om twee instanties uit te voeren, omdat dit voor redundantie zorgt. U kunt een tweede instantie toevoegen aan elk knooppunt waarop de berichtenservice nog niet is geconfigureerd. U kunt niet meer dan twee exemplaren toevoegen aan een cluster met meerdere knooppunten.