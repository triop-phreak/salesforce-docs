---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 835c971bcf01a49be78b00e830b3aef5c820926b6827cea301053f3855ab1754
title: Komma igång med Resource Monitoring Tool
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server/rmt-getting-started.md
canonical_url: https://help.tableau.com/current/server/sv-se/rmt-getting-started.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 39ace38a09d89d44797afb8e001e89998884dec29e0599dd2147c0118a21e628
description: Get started with the Tableau Resource Monitoring Tool, including prerequisites.
products:
  - Tableau Advanced Management
---
[Hoppa till huvudinnehåll](#main-content)

# Komma igång med Tableau Resource Monitoring Tool

Den här artikeln hjälper dig att komma igång med Tableau Resource Monitoring Tool. Den innehåller länkar till andra artiklar om information som du behöver förbereda innan du installerar Resource Monitoring Tool, länkar till uppgraderingar och andra användbara resurser.

I ett försök att verkställa våra företagsvärderingar om jämlikhet har vi ändrat icke-inkluderande terminologi där det är möjligt. Vi behåller den befintliga terminologin eftersom ändrade villkor på vissa platser kan orsaka en brytande förändring. Därför kan du fortsätta att se villkoren i CLI-kommandon och -alternativ, installationsmappar, konfigurationsfiler och andra instanser. Mer information finns i [Om Tableau-hjälpen](https://help.tableau.com/current/tableau/sv-se/about-tableau-help.htm).

## Innan installation

### Produktkompatibilitet med Tableau Server

Resource Monitoring Tool kan installeras för att övervaka de Tableau Server-versioner som stöds.

Tabellen nedan visar versionskompatibiliteten mellan Resource Monitoring Tool(RMT) och Tableau Server:

<table style="width: 90%; margin-left: 0; margin-right: auto;" class="simple-table"><colgroup><col><col><col></colgroup><thead><tr><th>RMT-version</th><th>Operativsystem som stöds</th><th><span class="mc-variable Variables.TabsProductServer variable">Tableau Server</span>-version</th></tr></thead><tbody><tr><td>2026.2.x</td><td>Windows, Linux</td><td>2024.2.x, 2024.3.x, 2025.1.x, 2025.2.x, 2025.3.x, 2026.1.x, 2026.2.x</td></tr><tr><td>2026.1.x</td><td>Windows, Linux</td><td>2024.1.x, 2024.2.x, 2024.3.x, 2025.1.x, 2025.2.x, 2025.3.x, 2026.1.x</td></tr><tr><td>2025.3.x</td><td>Windows, Linux</td><td><p>2022.3.x, 2023.1.x, 2023.3.x, 2024.2.x, 2025.1.x, 2025.3.x</p></td></tr><tr><td>2025.1.x, 2025.2.x</td><td>Windows, Linux</td><td><p>2022.3.x, 2023.1.x, 2023.3.x, 2024.2.x, 2025.1.x</p></td></tr><tr><td>2024.2.x</td><td>Windows, Linux</td><td><p>2022.3.x, 2023.1.x, 2023.3.x, 2024.2.x</p></td></tr><tr><td>2023.3.x</td><td>Windows, Linux</td><td><p>2022.3.x, 2023.1.x, 2023.3.x</p></td></tr><tr><td>2023.1.x</td><td>Windows, Linux</td><td><p>2022.3.x, 2023.1.x</p></td></tr><tr><td>2022.3.x</td><td>Windows, Linux</td><td><p>2022.3.x</p></td></tr></tbody></table>

### Kompatibilitet mellan Resource Monitoring Tool Server (RMT Server) och agenter

I allmänhet rekommenderar vi att du installerar samma version av RMT Server och agenter för att vara säker på att de är kompatibla. Om du har agenter som använder versioner som inte är kompatibla med RMT Server-versionen loggas en kritisk incident. Mer information finns i [Agenthändelser](https://help.tableau.com/current/server/sv-se/rmt-incidents-agents-unlicensed.htm).

### Begrepp

Bekanta dig med de begrepp och termer som används i Resource Monitoring Tool\-ämnena. Du hittar mer information i [Begrepp](https://help.tableau.com/current/server/sv-se/rmt-concepts.htm).

### Installationsarkitektur

Resource Monitoring Tool består av två huvudkomponenter: Resource Monitoring Tool Server (RMT Server) och agent. RMT Server bör installeras på sin egen dator och agenten ska installeras på varje nod i ditt Tableau Server-kluster. Mer information om installationsarkitekturen finns i [Installera Tableau Resource Monitoring Tool](https://help.tableau.com/current/server/sv-se/rmt-admin-installation.htm).

En översikt över konfigurationen av Resource Monitoring Tool. Det här diagrammet visar ett serverkluster med tre noder.

![Ett diagram som visar relationerna mellan en primär server och Tableau-serverkluster för både produktion och utveckling/testning.](/tableau/current/sv-se/server/sv-se/Img/rmt-setup-architecture.png)

### Minsta maskinvarukrav och rekommendationer för Resource Monitoring Tool

Resource Monitoring Tool Hanterar all bearbetning, samling, lagring och alla webbgränssnitt för övervakning av data som samlas in från din installation av Tableau Server. Vid produktion ska datorn som du installerar Resource Monitoring Tool på uppfylla eller överskrida minimikraven för maskinvaran: Mer information finns i [Minsta maskinvarukrav och rekommendationer för Tableau Resource Monitoring Tool](https://help.tableau.com/current/server/sv-se/rmt-min-hardware-req.htm).

### Checklista inför installation för Resource Monitoring Tool

Innan du installerar Resource Monitoring Tool ska du gå igenom dessa åtgärdspunkter och vidta alla nödvändiga åtgärder: [Checklista för förinstallation - Tableau Resource Monitoring Tool](https://help.tableau.com/current/server/sv-se/rmt-install-checklist.htm)

## Uppgradera Resource Monitoring Tool

Instruktioner om hur du uppgraderar Resource Monitoring Tool finns i [Uppgradera Resource Monitoring Tool](https://help.tableau.com/current/server/sv-se/rmt-admin-upgrade.htm).

## Felsök

Sök efter lösningar på ditt problem i [Felsöka problem med Tableau Resource Monitoring Tool](https://help.tableau.com/current/server/sv-se/rmt-faq.htm) innan du kontaktar supporten.

## Andra artiklar i det här avsnittet