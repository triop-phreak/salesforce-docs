---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 06e9e34d83a597f544c98c815d72382f90ba04ea5e04694d55c2c7f42bbef1fb
title: Samlingstjänst för Tableau Server
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server-linux/server_process_collections-service.md
canonical_url: https://help.tableau.com/current/server-linux/sv-se/server_process_collections-service.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9919ee31fb871909a0a0e91cecfdc8dde9efff65f6a20fc3d252eea5aafdb666
description: Understand the Tableau Server Collections Service that powers collections and favorites.
---
[Hoppa till huvudinnehåll](#main-content)

# Samlingstjänst för Tableau Server

Samlingstjänsten för Tableau Server lades till i Tableau Server version 2021.2. Samlingstjänsten aktiverar samlingsfunktionen. Den innehåller information om samlingar och ansluter till tjänsten Innehållsutforskning för att hämta metadata om samlingar och objekt inom samlingar. Samlingstjänsten har också stöd för funktionen favoriter.

## Serverkonfiguration

Samlingstjänsten installeras automatiskt på den första noden där programservern (vizportal) installeras.

### Konfiguration med flera noder

För hög tillgänglighet och bättre prestanda rekommenderar vi att du installerar en instans av samlingstjänsten på varje nod som kör programservern (vizportal).

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Process</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p> Collections Service</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Status</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Status för  Collections Service syns på statussidan och från kommandoraden med kommandot<code> tsm status -v</code>. Mer information finns i <a href="https://help.tableau.com/current/server-linux/sv-se/service_viewstatus.htm" class="xref">Visa serverprocesstatus</a>.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>Loggning</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Loggar som genererats av processen  Collections Service finns i <code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code><code>collections</code>. Mer information finns i <a href="https://help.tableau.com/current/server-linux/sv-se/logs_loc.htm" class="xref">Tableau-serverloggar och lagringsplatser för loggfiler</a>.</td></tr></tbody></table>

## Inverkan om samlingstjänsten inte körs korrekt

Om samlingstjänsten stoppar ska den startas om automatiskt så länge det inte är något annat fel på datorn.

### En instans av samlingstjänsten

Om du har en enda instans av samlingstjänsten konfigurerad och den instansen slutar fungera kommer samlingar och favoriter inte längre vara tillgängliga.

### En instans av samlingstjänsten

Om du har en installation med flera noder av Tableau Server och har konfigurerat instanser av samlingstjänsten på flera noder, kan det hända att samlingar och favoriter inte är tillgängliga för vissa användare när en instans slutar fungera.

## Loggfiler

Samlingstjänsten skapar två uppsättningar loggfiler:

- `control_collections*.log`: Dessa loggar innehåller information om hur tjänsten startas och aktiveras.
- `collections_*.log`: Eventuella fel eller problem loggas här.

Mer information finns i [Tableau-serverloggar och lagringsplatser för loggfiler](https://help.tableau.com/current/server-linux/sv-se/logs_loc.htm).