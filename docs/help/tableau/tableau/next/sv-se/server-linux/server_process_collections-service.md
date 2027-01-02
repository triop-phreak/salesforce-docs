---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b11ea130ca807202666881fbee9c29034c0958e733698d96015c4fc98e2028fe
title: Samlingstjänst för Tableau Server
collection: tableau
version: next
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/next/sv-se/server-linux/server_process_collections-service.md
canonical_url: https://help.tableau.com/v0.0/server-linux/sv-se/server_process_collections-service.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 408f754af14d67c6da41d7adf06cc6e3c1afd50b1b448cc1400f7048a9270234
description: Understand the Tableau Server Collections Service that powers collections and favorites.
---
[Hoppa till huvudinnehåll](#main-content)

# Samlingstjänst för Tableau Server

Samlingstjänsten för Tableau Server lades till i Tableau Server version 2021.2. Samlingstjänsten aktiverar samlingsfunktionen. Den innehåller information om samlingar och ansluter till tjänsten Innehållsutforskning för att hämta metadata om samlingar och objekt inom samlingar. Samlingstjänsten har också stöd för funktionen favoriter.

## Serverkonfiguration

Samlingstjänsten installeras automatiskt på den första noden där programservern (vizportal) installeras.

### Konfiguration med flera noder

För hög tillgänglighet och bättre prestanda rekommenderar vi att du installerar en instans av samlingstjänsten på varje nod som kör programservern (vizportal).

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Process</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p> Collections Service</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Status</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Status för  Collections Service syns på statussidan och från kommandoraden med kommandot<code> tsm status -v</code>. Mer information finns i <a href="https://help.tableau.com/v0.0/server-linux/sv-se/service_viewstatus.htm" class="xref">Visa serverprocesstatus</a>.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>Loggning</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Loggar som genererats av processen  Collections Service finns i <code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code><code>collections</code>. Mer information finns i <a href="https://help.tableau.com/v0.0/server-linux/sv-se/logs_loc.htm" class="xref">Tableau-serverloggar och lagringsplatser för loggfiler</a>.</td></tr></tbody></table>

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

Mer information finns i [Tableau-serverloggar och lagringsplatser för loggfiler](https://help.tableau.com/v0.0/server-linux/sv-se/logs_loc.htm).