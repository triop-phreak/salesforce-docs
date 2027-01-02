---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b41b9df5e7caa5186e7313d0654b13586f4a9ac72f47967e5a9a7ef13b14555d
title: Tableau Resource Monitoring Tool – Incidenter
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server-linux/rmt-incidents-index-incidents.md
canonical_url: https://help.tableau.com/current/server-linux/sv-se/rmt-incidents-index-incidents.htm
source_site: help.tableau.com
content_type: documentation
content_hash: bddf943e4691bea5fa7fad1e6faf5b31d20bb680320444d6c8fe63161e6908bc
description: Understand system-defined and configurable incidents in the Resource Monitoring Tool.
products:
  - Tableau Advanced Management
---
[Hoppa till huvudinnehåll](#main-content)

# Tableau Resource Monitoring Tool – Incidenter

Incidenter rapporteras för ovanliga händelser som kan kräva åtgärder från dig. Det går att konfigurera incidenter för en mängd olika händelser på global nivå eller anpassa för varje miljö.

Välj Alla incidenter i menyn Incidenter för att visa en lista över alla loggade och rapporterade incidenter i den aktuella och valda miljön.

Beroende på dina meddelandeinställningar får du även ett meddelande via e-post eller Slack. Mer information om aviseringar finns i [Meddelanden](https://help.tableau.com/current/server-linux/sv-se/rmt-config-configGui.htm#notifications).

Incidenterna kan oftast delas upp i en av två typer:

1. De som sätts som standard och inte går att ändra. Vi kallar dessa för ”**systemdefinierade incidenter**”.
2. Incidenter som kan konfigureras av dig. Vi kallar dessa för ”**konfigurerbara incidenter**”.

Samtliga incidenter har en allvarlighetsgrad. Allvarlighetsgraden anges specifikt per incident. Vid systemdefinierade incidenter anges allvarlighetsgraden i Resource Monitoring Tool och vid konfigurerbara incidenter anger du allvarlighetsgrad baserat på vad som är lämpligt för den specifika miljön.

Här följer en lista över allvarlighetsgrader:

| Allvarlighetsgrad | Nyckel | Beskrivning |
| --- | --- | --- |
| Info | `information` | Om du vill få meddelanden om incidenter som inte leder till driftstopp. |
| Varning | `warning` | Incidenter som kan leda till driftstopp. |
| Kritisk | `critical` | Incidenter som leder till större driftstopp eller att tjänsten avbryts helt. |

## Systemdefinierade incidenter

Här följer en lista över de systemincidenter som sätts som standard och inte går att ändra.

<table class="simple-table"><thead><tr class="header"><th style="text-align: left;">Incident</th><th style="text-align: left;">Incidentnivå</th><th style="text-align: left;">Beskrivning</th></tr></thead><tbody><tr class="odd"><td style="text-align: left;">Agent avstängd</td><td style="text-align: left;"><p><code>warning</code></p></td><td style="text-align: left;">Om en eller flera agenter stängs av och om kommunikationen mellan RMT-servern och agenten avbryts loggas och rapporteras en incident.</td></tr><tr class="odd"><td style="text-align: left;">Olicensierad agent</td><td style="text-align: left;"><code>critical</code></td><td style="text-align: left;"><p>Detta sker om tillräcklig Tableau Server-licensiering för att använda Tableau Resource Monitoring Tool saknas eller om anslutningsfel uppstår. Mer information om möjliga orsaker finns i <a href="https://help.tableau.com/current/server-linux/sv-se/rmt-incidents-agents-unlicensed.htm" class="xref">Agentincidenter</a></p></td></tr><tr class="even"><td style="text-align: left;">Miljö avstängd</td><td style="text-align: left;"><code>critical</code></td><td style="text-align: left;">En incident loggas och rapportera som Tableau Server är offline.</td></tr></tbody></table>

## Konfigurerbara incidenter

De här incidenterna går att konfigurera baserat på miljöegenskaperna och organisationsprioriteringarna. Här följer händelser där du kan konfigurera allvarlighetsgrad och/eller tröskelvärden. Via länkarna får du mer information om vilka delar av respektive händelser som är konfigurerbara.

- [Incidenter gällande extraktfel](https://help.tableau.com/current/server-linux/sv-se/rmt-incidents-extract-failure.htm)
- [Maskinvaruhändelser](https://help.tableau.com/current/server-linux/sv-se/rmt-incidents-hardware.htm): inkluderar central bearbetningsenhet, minnesanvändning, minnestillgänglighet, diskutrymme och längd på diskkön.
- [Incidenter gällande Hyperbuffring](https://help.tableau.com/current/server-linux/sv-se/rmt-incidents-hyper-spooling.htm)
- [Incidenter gällande långsamma frågor](https://help.tableau.com/current/server-linux/sv-se/rmt-incidents-slow-query.htm)
- [Incidenter gällande långsamma vyer](https://help.tableau.com/current/server-linux/sv-se/rmt-incidents-slow-view.htm)

Så här konfigurerar du incidenter på globala nivå:

1. Gå till menyn Admin och välj Global Konfiguration.
2. Konfigurera tröskelvärde och allvarlighetsgrad för incidenterna på fliken Incidenter.

Globala konfigurationer tillämpas i befintliga miljöer eller nya miljöer som har skapats såvida miljön i fråga inte använder egna, anpassade tröskelvärden.

## Andra artiklar i det här avsnittet