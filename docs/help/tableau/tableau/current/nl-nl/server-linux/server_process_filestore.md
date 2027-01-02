---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d4e8c95371f39756614eac6794f2dcc5def7c5c4a6404f6cb58a9d4f517e805c
title: Tableau Server - Bestandsarchief
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/server_process_filestore.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/server_process_filestore.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e6953b2816df4b094c72da8e13a7d3470dda474a344b79f86db8b043f9401c2d
description: Understand the Tableau Server File Store process for storing extracts.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Tableau Server - Bestandsarchief

In dit onderwerp wordt het bestandsarchiefproces beschreven wanneer dit is geconfigureerd om lokaal in Tableau Server te worden uitgevoerd. Het bestandsarchief kan echter zowel lokaal als buiten Tableau Server worden uitgevoerd. Zie [Extern bestandsarchief Tableau Server](https://help.tableau.com/current/server-linux/nl-nl/server_external_filestore_storage.htm) voor meer informatie over het externe bestandsarchief voor Tableau Server.

Het File Store-proces van Tableau Server regelt de opslag van extracten. Wanneer bestandsarchief is geïnstalleerd, wordt ook een instantie van de Data Engine geïnstalleerd, tenzij de data-engine al op het knooppunt is geïnstalleerd. In omgevingen met een hoge beschikbaarheid zorgt File Store ervoor dat extracten worden gesynchroniseerd met andere knooppunten van het bestandsarchief, zodat ze beschikbaar zijn als een knooppunt uitvalt.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Proces</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">File Store</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Status</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">De status van het proces File Store is zichtbaar op de statuspagina. Zie <a href="https://help.tableau.com/current/server-linux/nl-nl/service_viewstatus.htm" class="xref">Serverprocesstatus weergeven</a> voor meer informatie.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>Loggen</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Logboeken gegenereerd door het proces File Store bevinden zich in <code><code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code>filestore</code>. Zie <a href="https://help.tableau.com/current/server-linux/nl-nl/logs_loc.htm" class="xref">Tableau Server-logboeken en locaties van logboekbestanden</a> voor meer informatie.</td></tr></tbody></table>

## De opdracht voor buiten gebruik stellen

Als u een instantie van bestandsarchief wilt verwijderen, moet u het bestandsarchief eerst buiten gebruik stellen met behulp van de opdracht `tsm topology filestore decommission` . Als u het bestandsarchief niet buiten gebruik stelt voordat u het probeert te verwijderen, wordt u gevraagd dit alsnog te doen. Bij de buitengebruikstelling wordt de bestandsarchief-instantie in de alleen-lezenmodus gezet en worden alle unieke data in het exemplaar naar de andere bestandsarchieven in het cluster gekopieerd. Het buiten gebruik stellen van een instantie van bestandsarchief wordt weergegeven op de statuspagina. Zodra de unieke inhoud naar andere knooppunten is gekopieerd, wordt het buiten gebruik gestelde knooppunt weergegeven als klaar om te worden verwijderd.

### Het bestandsarchief buiten gebruik stellen wanneer deze zich op dezelfde locatie bevindt als de beheercontroller

Een Tableau-back-up is de snelste oplossing op het moment dat een instantie van bestandsarchief zich op hetzelfde knooppunt bevindt als de TSM-beheercontroller. Als u een instantie van het bestandsarchief verwijdert dat zich op dezelfde locatie als de controller bevindt, wordt u gewaarschuwd over de gevolgen voor de werking van back-ups.