---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7371fe924e8f34982e5834d2b364e1d40cb14270ac3884e23be5c87c140fb3ea
title: Hyper HBI-service
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/server_process_hyper-hbi.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/server_process_hyper-hbi.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4707734e640b47f72d3f01521d17846e07c5462e6e2b86b678975625cac9ac2b
description: Understand the retired Tableau Statistical Service for Explain Data.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Hyper HBI-service

De Hyper HBI-service ondersteunt WAII-query's in natuurlijke taal.Er wordt een speciaal Hyper-proces uitgevoerd dat de door AI gegenereerde SQL uitvoert die door de WAII-service is geproduceerd en HBI (VizQL-dataservice) aanroept via Arrow Flight UDF's.Dit staat los van het standaard Hyper-proces dat extractquery's verwerkt.

De Hyper HBI-service is beschikbaar als u een Server+-licentie hebt en de WAII-functie ingeschakeld is.Deze service is niet beschikbaar wanneer de FIPS-modus is ingeschakeld, omdat de WAII-service niet compatibel is met FIPS.

**Belangrijk:** deze service vereist een specifieke configuratie van PostgreSQL (de opslagplaats). Zonder deze configuratie kan de service niet worden geïnstalleerd of ingeschakeld.Zie [Over Tableau Server en de pgvector-uitbreiding in PostgreSQL](https://help.tableau.com/current/server-linux/nl-nl/server_repository_pgvector.htm) voor meer informatie.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Proces</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p> HyperHBI Service (<code>hyperhbi</code>)</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Status</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">De status van het  Hyper HBI Service-proces is zichtbaar op de statuspagina en vanaf de TSM-opdrachtregel met behulp van de opdracht <code>tsm status -v</code>.Zie <a href="https://help.tableau.com/current/server-linux/nl-nl/service_viewstatus.htm" class="xref">Serverprocesstatus weergeven</a> voor meer informatie.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>Logboekregistratie</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Logboeken gegenereerd door het proces  Tableau Statistical Service bevinden zich in <code><code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code>hyperhbi</code>.Logboekbestanden krijgen het voorvoegsel hyperhbi_0.Zie <a href="https://help.tableau.com/current/server-linux/nl-nl/logs_loc.htm" class="xref">Tableau Server-logboeken en locaties van logboekbestanden</a> voor meer informatie.</td></tr></tbody></table>

## Impact als de Hyper HBI-service uitvalt

Als de Hyper HBI-service uitvalt, start de TSM-servicemanager deze na 300 seconden automatisch opnieuw op.Zolang Hyper HBI niet beschikbaar is, kunnen WAII-query's niet worden uitgevoerd.Standaard Hyper- en extractquery's worden niet beïnvloed omdat deze een afzonderlijk proces gebruiken.

## Topologie en configuratie

- Standaard wordt Hyper HBI geïnstalleerd op het eerste knooppunt.
- Hyper HBI is beperkt tot één instantie in een Tableau Server\-installatie en kan op dit moment niet worden geconfigureerd voor hoge beschikbaarheid.
- We raden u aan de WAII-service en VizQL-dataservice op hetzelfde knooppunt uit te voeren als Hyper HBI, in overeenstemming met de standaard topologie met één knooppunt.
- Er is geen topologiebeperking die voorkomt dat een service een knooppunt deelt met Hyper HBI.
- Hyper HBI is één op één gekoppeld aan de WAII-service en TSM staat maximaal één instantie toe.Wanneer de WAII-functie is ingeschakeld (de standaardinstelling) en de server een Server+-licentie heeft, vereist TSM één instantie.De licentie voegt deze automatisch toe aan de topologie.Wanneer een instantie van Hyper HBI wordt toegevoegd, moet u de configuratiewijziging toepassen, waardoor de server opnieuw wordt opgestart en de Hyper HBI-service wordt gestart.Wanneer u een licentie hebt, kunt u Hyper HBI naar een ander knooppunt verplaatsen, maar u kunt het niet volledig uit uw serverinstallatie verwijderen.

## Hoge beschikbaarheid

Standaard is Hyper HBI één instantie die wordt uitgevoerd op het eerste knooppunt.Hyper HBI is beperkt tot één instantie en kan op dit moment dus niet worden geconfigureerd voor hoge beschikbaarheid.

In clusters met meerdere knooppunten raden we u aan Hyper HBI, de WAII-service en HBI van het eerste knooppunt naar een speciaal knooppunt te verplaatsen om de AI-load te isoleren.

Er wordt slechts één Hyper HBI-proces uitgevoerd, dus als dit uitvalt, stopt de uitvoering van WAII-query's totdat het proces opnieuw wordt gestart.Verzoeken worden niet omgeleid naar een andere instantie.Andere serverfuncties blijven onaangetast.

## Prestatie- en schaalaanbevelingen

Hyper HBI kan veel CPU en RAM vergen.We raden u aan Tableau Server te monitoren en indien nodig uw implementatie aan te passen door Hyper HBI op een afzonderlijk knooppunt te isoleren of serverresources toe te voegen.

Omdat u beperkt bent tot één instantie van Hyper HBI, kunt u geen extra instanties toevoegen om te schalen over meerdere knooppunten.