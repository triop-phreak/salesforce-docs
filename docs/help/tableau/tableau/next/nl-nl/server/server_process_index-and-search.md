---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: dab1dbad1f053986d14962569d378e22321040c15553288fb99f0029733e8bd1
title: Indexerings- en zoekserver
collection: tableau
version: next
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/next/nl-nl/server/server_process_index-and-search.md
canonical_url: https://help.tableau.com/v0.0/server/nl-nl/server_process_index-and-search.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1ed7efe3fa8e15ae94b62513498b24a2ac4a8bad78f2ed56004822bc91a92780
description: Understand the Tableau Server Index and Search Server process based on OpenSearch.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Indexerings- en zoekserver

Met de indexerings- en zoekserver van Tableau Server, gebaseerd op OpenSearch, kunt u metadata van inhoud op uw Tableau Server\-site snel zoeken, filteren, ophalen en weergeven. Vanaf Tableau Server versie 2023.3 vervangt de indexerings- en zoekserver het zoek- en bladerproces volledig.

## Serverconfiguratie

De indexerings- en zoekserver wordt automatisch op het eerste knooppunt geïnstalleerd.

### Configuratie met meerdere knooppunten

Om de indexerings- en zoekserver te configureren voor hoge beschikbaarheid, configureert u het proces op meerdere knooppunten. Wij raden u aan een oneven aantal instanties van de indexerings- en zoekserver te configureren. Voor Tableau Server-clusters met drie of meer knooppunten raden is het een goed idee om de indexerings- en zoekserver op ten minste drie verschillende knooppunten te configureren.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Proces</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p> Index and Search Server</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Status</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">De status van de   Index and Search Server is zichtbaar op de statuspagina en kan worden bekeken via de TSM&nbsp;CLI. Zie <a href="https://help.tableau.com/v0.0/server/nl-nl/service_viewstatus.htm" class="xref">Serverprocesstatus weergeven</a> voor meer informatie.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>Loggen</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Logboeken gegenereerd door de  Index and Search Server  bevinden zich in <code><code>C:\ProgramData\Tableau\Tableau Server\data\tabsvc\logs\</code>indexandsearchserver</code>. Zie <a href="https://help.tableau.com/v0.0/server/nl-nl/logs_loc.htm" class="xref">Tableau Server-logboeken en locaties van logboekbestanden</a> voor meer informatie.</td></tr></tbody></table>

**Wat gebeurt er als de indexerings- en zoekserver uitvalt?**

Als de indexerings- en zoekserver uitvalt, kunnen gebruikers zich nog steeds aanmelden bij Tableau Server. De verschillende inhoudstypen (bijvoorbeeld werkmappen, projecten, databronnen en weergaven) worden echter niet weergegeven op de startpagina, in de zoekbalk of op de pagina Verkennen. Bestaande werkmappen en weergaven zouden nog steeds toegankelijk en volledig functioneel moeten zijn, als ze via een bladwijzer worden geopend. De inhoud ontbreekt niet echt. De inhoud wordt niet weergegeven in de zoekresultaten, maar wordt opnieuw weergegeven nadat de indexerings- en zoekserver opnieuw is opgestart. Een defecte indexerings- en zoekserver wordt automatisch opnieuw opgestart. Zolang de computer verder gezond is, wordt de service opnieuw opgestart.

Als er meer dan één indexerings- en zoekserver is geconfigureerd en op meerdere knooppunten wordt uitgevoerd wanneer de storing optreedt, mislukken de aanvragen aan de defecte indexerings- en zoekserver. De volgende verzoeken worden echter doorgestuurd naar werkende instanties van de indexerings- en zoekserver. Elke instantie van de indexerings- en zoekserver maakt een index op alle knooppunten in het cluster. Zolang er één instantie van de indexerings- en zoekserver actief is, worden er dus nog steeds resultaten op alle knooppunten geretourneerd.

## Prestaties verbeteren

De heapgrootte van de indexerings- en zoekserver kan worden geconfigureerd met behulp van de opdracht `tsm set configuration` met de optie `indexandsearchserver.vmopts`. Zie [indexandsearchserver.vmopts](https://help.tableau.com/v0.0/server/nl-nl/cli_configuration-set_tsm.htm#indexandsearchserver) voor meer informatie

## Opnieuw indexeren

Tijdens het herstel zal het herstelproces een volledige herindexering starten van de inhoud en externe assets die door Tableau Server worden beheerd. Het herindexeringsproces verbruikt CPU-resources, wat merkbaar kan zijn tijdens het maken van back-ups en het herstellen.