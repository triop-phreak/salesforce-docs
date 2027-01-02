---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5fd745f55925c71f44ef0d0e544f2b2ffef833107f21fe13734aa4689c50a6d9
title: Tableau Server - Verzamelingenservice
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/server_process_collections-service.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/server_process_collections-service.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4c123c1b557b0b0068e51b4ed4c53d4180abdc377b10e68b96d7c27552531523
description: Understand the Tableau Server Collections Service that powers collections and favorites.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Tableau Server - Verzamelingenservice

De Verzamelingenservice van Tableau Server is toegevoegd in Tableau Server versie 2021.2. De Verzamelingenservice maakt de functie Verzamelingen mogelijk. Het biedt informatie over verzamelingen en maakt verbinding met de Inhoudsverkenningsservice om metadata over verzamelingen en items binnen verzamelingen op te halen. De Verzamelingenservice maakt de functie Favorieten mogelijk.

## Serverconfiguratie

De Verzamelingenservice wordt automatisch geïnstalleerd op het eerste knooppunt waar Toepassingsserver (VizPortal) is geïnstalleerd.

### Configuratie met meerdere knooppunten

Voor een hoge beschikbaarheid en betere prestaties raden wij u aan om op elk knooppunt waarop de Toepassingsserver (VizPortal) wordt uitgevoerd, één instantie van de Verzamelingenservice te installeren.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Proces</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p> Collections Service</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Status</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Status van de  Collections Service is zichtbaar op de statuspagina en vanuit de opdrachtregel met behulp van de <code> tsm status -v</code>-opdracht. Zie <a href="https://help.tableau.com/current/server-linux/nl-nl/service_viewstatus.htm" class="xref">Serverprocesstatus weergeven</a> voor meer informatie.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>Loggen</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Logboeken gegenereerd door het proces  Collections Service bevinden zich in <code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code><code>collections</code>. Zie <a href="https://help.tableau.com/current/server-linux/nl-nl/logs_loc.htm" class="xref">Tableau Server-logboeken en locaties van logboekbestanden</a> voor meer informatie.</td></tr></tbody></table>

## Impact als de Verzamelingenservice niet goed werkt

Als de Verzamelingenservice stopt, moet deze automatisch opnieuw worden opgestart, op voorwaarde dat de computer verder in goede staat is.

### Eén instantie van de Verzamelingenservice

Als u slechts één instantie van de Verzamelingenservice hebt geconfigureerd en die instantie mislukt, zijn verzamelingen en favorieten niet beschikbaar.

### Meerdere instanties van de Verzamelingenservice

Als u een installatie met meerdere knooppunten van Tableau Server hebt en instanties van de Verzamelingenservice op meerdere knooppunten hebt geconfigureerd, zijn verzamelingen en favorieten mogelijk niet beschikbaar voor sommige gebruikers wanneer één instantie uitvalt.

## Logboekbestanden

De Verzamelingenservice maakt twee sets logboekbestanden:

- `control_collections*.log`: deze logboeken bevatten informatie over het starten en inschakelen van de service.
- `collections_*.log`: Eventuele fouten of problemen worden hier vastgelegd.

Zie [Tableau Server-logboeken en locaties van logboekbestanden](https://help.tableau.com/current/server-linux/nl-nl/logs_loc.htm) voor meer informatie.