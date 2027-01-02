---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2e67eaad772f6e4b3c2baeafa9386f778dc4af0e6bf55ae53f4655ee8806a70a
title: Tableau Server - Statistiekenservice
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/server_process_metrics.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/server_process_metrics.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e355aa6580466d059bbab9900af00c2158219b55ca4568034fa6393bf9c706cd
description: Understand the retired Tableau Server Metrics Service.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Tableau Server - Statistiekenservice

**Buitengebruikstelling verouderde functie Statistieken**

De verouderde functie Statistieken van Tableau is in februari 2024 buiten gebruik gesteld in Tableau Cloud en in Tableau Server versie 2024.2. In oktober 2023 heeft Tableau de mogelijkheid buiten gebruik gesteld om verouderde statistieken in Tableau Cloud en Tableau Server versie 2023.3 in te sluiten. Met Tableau Pulse hebben we een verbeterde ervaring ontwikkeld waarmee u statistieken kunt bijhouden en vragen kunt stellen over uw data. Zie [Statistieken maken met Tableau Pulse](https://help.tableau.com/current/online/nl-nl/pulse_create_metrics.htm) voor meer informatie over de nieuwe ervaring en [Statistieken maken en problemen met statistieken oplossen (buiten gebruik gesteld)](https://help.tableau.com/current/online/nl-nl/metrics_create.htm) voor de buiten gebruik gestelde functie.

De statistiekenservice is verantwoordelijk voor het lezen en schrijven van statistische data in Tableau Server. Deze service is nodig om de statistieken goed te laten werken. Om de statistiekenservice maximaal beschikbaar te maken, configureert u een of meer instanties van de service op meerdere knooppunten van het cluster. Wij raden u aan om op elk knooppunt waarop de toepassingsserver (VizPortal) wordt uitgevoerd, ten minste één instantie te configureren.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Proces</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p> Metrics Service</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Status</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">De status van de Metrics Service is zichtbaar op de TSM-statuspagina en vanaf de opdrachtregel met behulp van de opdracht <code>tsm status -v</code>. Zie <a href="https://help.tableau.com/current/server-linux/nl-nl/service_viewstatus.htm" class="xref">Serverprocesstatus weergeven</a> voor meer informatie.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>Loggen</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Logboeken gegenereerd door het proces  Metrics Service bevinden zich in <code><code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code>metrics</code>. Zie <a href="https://help.tableau.com/current/server-linux/nl-nl/logs_loc.htm" class="xref">Tableau Server-logboeken en locaties van logboekbestanden</a> voor meer informatie.</td></tr></tbody></table>

## Wat als de statistiekenservice uitvalt?

U hebt de statistiekenservice nodig om Statistieken correct te laten functioneren op Tableau Server. Om problemen tot een minimum te beperken, installeert u meerdere instanties van de service in uw serverinstallatie. Als u een instantie van Tableau Server met één knooppunt hebt, configureert u minimaal twee instanties van de service op uw knooppunt. Als de statistiekenservice niet meer werkt, mislukken alle Statistieken-aanvragen die in behandeling zijn. Alle volgende aanvragen worden doorgestuurd naar een gezonde instantie van de service.

## Statistiekenservice in een cluster met meerdere knooppunten

U hebt de statistiekenservice nodig om Statistieken correct te laten functioneren op Tableau Server. Om problemen tot een minimum te beperken, installeert u meerdere instanties van de service in uw serverinstallatie. Bij installaties met meerdere knooppunten raden wij u aan om op elk knooppunt waarop de toepassingsserver (VizPortal) wordt uitgevoerd, ten minste één instantie van de service voor metrische gegevens te configureren. Dit zorgt voor redundantie en maximale prestaties.

## Logboekbestanden voor de statistiekenservice

De statistiekenservice maakt twee sets logboekbestanden:

- `control-metrics*.log`. Deze logboeken bevatten informatie over het opstarten en inschakelen van de service.
- `metrics_*.log`. Eventuele fouten of problemen worden hier gelogd.

Zie [Momentopnamen van logboekbestanden (archieflogboeken)](https://help.tableau.com/current/server-linux/nl-nl/logs_archive.htm) voor meer informatie.