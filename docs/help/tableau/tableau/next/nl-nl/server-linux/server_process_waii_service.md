---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a9a4b43b084d2dbec1155935002bab5d5bfa575d802ffff9ff70524199886db2
title: Tableau Server WAII-service
collection: tableau
version: next
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/next/nl-nl/server-linux/server_process_waii_service.md
canonical_url: https://help.tableau.com/v0.0/server-linux/nl-nl/server_process_waii_service.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9e2794b9ce850b517ff5aa5958a26a1c8ff94c9d8e561c53f64b0ea497364d9d
description: Understand the retired Tableau Statistical Service for Explain Data.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Tableau Server WAII-service

De WAII-service wordt geïnstalleerd vanaf Tableau Server 2026.3.0 en ondersteunt de functie Spraakgestuurde analyse voor zakelijke gebruikers.

De WAII-service is beschikbaar als u een Server+-licentie hebt.

**Belangrijk:** deze service vereist een specifieke configuratie van PostgreSQL (de opslagplaats). Zonder deze configuratie kan de service niet worden geïnstalleerd of ingeschakeld.Zie [Over Tableau Server en de pgvector-uitbreiding in PostgreSQL](https://help.tableau.com/v0.0/server-linux/nl-nl/server_repository_pgvector.htm) voor meer informatie.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Proces</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p> Tableau Server WAII Service (<code>waiiservice</code>)</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Status</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">De status van het  Tableau Server WAII Service-proces is zichtbaar op de statuspagina en vanaf de TSM-opdrachtregel met behulp van de opdracht <code>tsm status -v</code>. Zie <a href="https://help.tableau.com/v0.0/server-linux/nl-nl/service_viewstatus.htm" class="xref">Serverprocesstatus weergeven</a> voor meer informatie.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>Logboekregistratie</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Logboeken gegenereerd door het proces  Tableau Statistical Service bevinden zich in <code><code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code>waiiservice</code>. Zie <a href="https://help.tableau.com/v0.0/server-linux/nl-nl/logs_loc.htm" class="xref">Tableau Server-logboeken en locaties van logboekbestanden</a> voor meer informatie.</td></tr></tbody></table>

## Wat als de WAII-service uitvalt?

Als de WAII-service niet meer werkt, geeft Tableau Agent in Dashboards fouten weer en is deze niet beschikbaar.

## Topologie en configuratie

Standaard wordt de WAII-service geïnstalleerd op het eerste knooppunt, naast de [Hyper HBI-service](https://help.tableau.com/v0.0/server-linux/nl-nl/server_process_hyper-hbi.htm). We raden u aan deze services naar een ander knooppunt te verplaatsen (een knooppunt waarop de Tableau-beheerservice niet wordt gehost) en deze twee samen op hetzelfde knooppunt te plaatsen.

U bent beperkt tot één instantie van de WAII-service. Zie [Knooppunten configureren](https://help.tableau.com/v0.0/server-linux/nl-nl/config_nodes.htm) voor meer informatie over het configureren van de topologie van een Tableau Server\-knooppunt.

## Prestatie- en schaalaanbevelingen

De WAII-service kan veel CPU en RAM vergen. We raden u aan Tableau Server te monitoren en indien nodig uw implementatie aan te passen door de WAII- en Hyper HBI-service op een afzonderlijk knooppunt te isoleren of door serverresources toe te voegen. Voor een groot cluster wordt een knooppunt met 64 GB RAM aanbevolen.