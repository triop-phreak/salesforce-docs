---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1c786a97d9c3601f253a9322d663a0bf25920eebfd35dc90735c3ffec4118d54
title: De VizData-service van Tableau Server
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/server_process_vizdata-service.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/server_process_vizdata-service.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 60841f9d5ac88dc3566ce578ff76aa8d560a8e6578fd86e8b91a8cbecfdf3030
description: Understand the Tableau Server VizData Service for published data sources.
---
[Doorgaan naar hoofdinhoud](#main-content)

# De VizData-service van Tableau Server

De VizData-service (visualisatiedataservice) is de nieuwe service die de verbindingen met gepubliceerde databronnen op Tableau Server verwerkt. Werkmapquery's naar de gepubliceerde databronnen op Tableau Server worden verwerkt door de VizData Service. Prep Flow- en Data Catalog-query's worden afgehandeld door Data Server.

Voor hoge beschikbaarheid van de VizData-service configureert u een of meerdere VizData-serviceprocessen op meerdere knooppunten in het Tableau Server-cluster.

**Opmerking:** vanaf 2024.2.3 is minimaal één instantie van de VizData-service vereist voor een installatie van Tableau Server.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Proces</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p> VizData Service</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Status</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Status van het proces  VizData Service is zichtbaar op de statuspagina. Zie <a href="https://help.tableau.com/current/server-linux/nl-nl/service_viewstatus.htm" class="xref">Serverprocesstatus weergeven</a> voor meer informatie.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>Loggen</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Logboeken gegenereerd door het proces  VizData Service bevinden zich in <code><code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code>vizdataservice</code>. Zie <a href="https://help.tableau.com/current/server-linux/nl-nl/logs_loc.htm" class="xref">Tableau Server-logboeken en locaties van logboekbestanden</a> voor meer informatie.</td></tr></tbody></table>

Wat gebeurt er als een VizData-service mislukt? Aanvragen aan de gepubliceerde databronnen die door die instantie worden verwerkt, mislukken (er kan geen werkmapweergave worden gegenereerd), maar daaropvolgende verzoeken worden doorgestuurd naar andere actieve VizData-service-instanties. Ervan uitgaande dat het knooppunt met de uitgevallen VizData-service nog steeds actief is, zou het uitgevallen proces binnen enkele seconden automatisch opnieuw moeten worden gestart door Tableau Server

`control_vizdataservice_node*.log` bevat informatie over het opstarten en inschakelen van de service.

Het `vizdataservice_node*.log` bevat de fouten of problemen die zich hebben voorgedaan.

De VizData-service vervangt een deel van het clientverkeer van de dataserver naar de VizData-service wanneer clients query's uitvoeren op en verbinding maken met de gepubliceerde databronnen op Tableau Server. Als het VizData-serviceproces mislukt, mislukken de query's die via de VizData-service worden uitgevoerd ook. De werkmappen kunnen dan geen query's meer uitvoeren op of verbinding maken met de gepubliceerde databronnen.

### Aanbevelingen

Wij raden u aan een instantie van de VizData-service te configureren op een knooppunt met dezelfde instanties als de dataserver en beide services in te schakelen op een knooppunt. Zo kunt u verbindingen bieden en beheren om databronnen te publiceren op Tableau Server voor verschillende clients.

We raden u aan een instantie van de VizData-service te configureren op elk knooppunt waarop u de dataserver implementeert. De services bieden en beheren samen verbindingen met gepubliceerde databronnen op Tableau Server. Het toevoegen van extra instanties van VizData Service aan andere knooppunten zorgt voor duplicatie van processen en verkleint zo de kans op werkbladuitval met VizData Service-knooppunten.

Uiteindelijk zal de VizData-service de dataserver vervangen wat betreft de verbinding met de gepubliceerde databron op de Tableau Server. In de tussentijd zal deze naast de dataserver-service blijven bestaan voor compatibiliteit met eerdere versies.