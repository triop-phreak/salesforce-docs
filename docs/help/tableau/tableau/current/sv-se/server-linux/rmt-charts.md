---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e3f468dd5bdedc69145fea5cd5138405e4cf3fcc3db0b260ded04185dcdad010
title: Övervaka Tableau Servers prestanda med Tableau Resource Monitoring Tool
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server-linux/rmt-charts.md
canonical_url: https://help.tableau.com/current/server-linux/sv-se/rmt-charts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4ac61e2d7d498d8a93caad81045e6b7a8c89a2fa852cac5b74add2f6b4066b03
description: Monitor Tableau Server performance using prebuilt and custom RMT charts.
products:
  - Tableau Advanced Management
---
[Hoppa till huvudinnehåll](#main-content)

# Övervaka Tableau Servers prestanda med Tableau Resource Monitoring Tool

Tableau Resource Monitoring Tool gör det enkelt att detektera och lösa hälso- och prestandaproblem inom dina Tableau Server-miljöer. En instans av Resource Monitoring Tool kan ge ett enhetligt gränssnitt så att administratörer kan övervaka flera Tableau Server.

Resource Monitoring Tool består av två komponenter:

- Agenten som samlar in resursanvändning och prestandaregistrering av interaktioner på Tableau Server.
- RMT Server som aggregerar och visar dessa prestandadata i form av diagram på ett webbgränssnitt.

Det är möjligt att Resource Monitoring Tool inte kan ge information om Tableau Server-processer som är externa:

- Extern lagringsplats: processtatus övervakas inte och ingår inte i diagrammen
- Extern fillagring: processtatus övervakas inte och information om extraktfilstorlek spåras inte. Extraktfel och tid tills slutförande är fortfarande tillgängliga.
- Extern gateway: processtatus övervakas inte och ingår inte i diagrammen.

## Färdiga diagram

Webbgränssnittet för RMT-servern har inbyggda rapportpaneler och diagram som kan användas för att identifiera flaskhalsar och problem med prestanda. Dessa inbyggda diagram och mätvärden hittar du på sidorna **Prestanda**, **Aktivitet** och **Innehåll**. Du kan även konfigurera aviseringar (kallas **incidenter**) för att rapportera extremvärden eller ovanligt beteende baserat på tröskelvärden som du konfigurerar.

Här en fullständig lista med funktioner som Resource Monitoring Tool erbjuder för att hjälpa dig övervaka Tableau Server:

<table style="width: 100%;" class="simple-table"><colgroup><col><col><col></colgroup><thead><tr><th>Behörighet</th><th>Komponent</th><th>Var den finns i RMT-server</th></tr></thead><tbody><tr><td><a href="https://help.tableau.com/current/server-linux/sv-se/rmt-incidents-index-incidents.htm">Konfigurera incidenter/aviseringar</a></td><td><ul><li>Maskinvaruresurser på Tableau Server-nod och processnivå.</li><li>Visa inläsningstider.</li><li>Frågetider.</li><li>Tableau Server-nod nere händelser.</li></ul></td><td><p><b>Admin</b> -&gt; <b>Miljöer</b> -&gt;<b>Redigera miljö</b> -&gt; flikarna <b>Incidenter</b> eller <b>Aviseringar</b>.</p><ul><li><p>Använd fliken <b>Incidenter</b> för att konfigurera tröskelvärden för incidenter.</p></li><li>Använd fliken <b>Aviseringar</b> för att konfigurera när och hur du vill få aviseringar.</li></ul></td></tr><tr><td><a href="https://help.tableau.com/current/server-linux/sv-se/rmt-performance-charts.htm">Maskinvaruresurser</a></td><td><ul><li>CPU</li><li>Minne</li><li>Disk</li><li>Nätverk</li></ul></td><td><p>För en översiktsvy går du till <b>Prestanda</b> -&gt; <b>Välj miljö</b> -&gt;<b>Miljö</b></p><p>För en mer detaljerad vy går du till <b>Prestanda</b> -&gt; <b>Välj miljö</b> -&gt; <b>Servrar</b></p></td></tr><tr><td><a href="https://help.tableau.com/current/server-linux/sv-se/rmt-performance-charts.htm">Tableau Server-användning</a></td><td><ul><li>Samtidiga användare</li><li>Aggregerade inläsningstider för vyer på servern</li><li>Bakgrundsuppgifter<ul><li>Varaktighet, status och detaljerade fel för misslyckade uppgifter.</li><li>Loggfragment för misslyckade uppgifter.</li></ul></li><li>Frågeinformation<ul><li>Varaktighet, status och frågetext för långvariga eller dyra frågor.</li></ul></li><li>Logginformation för:<ul><li>Inläsningstider för enskilda vyer.</li><li>VizQL-sessionsinformation.</li><li>Varaktighet för händelser under vyinläsningar.</li><li>Frågetext, inläsningstid och antal rader som returneras</li><li>Bakgrundsuppgifter och körningstider.</li></ul></li></ul></td><td><p>Det mesta av den här informationen finns i fliken <b>Miljö</b> på prestandarapportpanelen.</p><p><b>Prestanda</b> -&gt; <b>Välj miljö</b> -&gt;<b>Miljö</b></p><p>Se frågeinformation genom att gå till <b>Aktivitet</b> -&gt; <b>Datafrågor</b> och välja en fråga för mer information.</p><p>Du kan se logginformation genom att gå till <b>Aktivitet</b> -&gt; och välja från listan för att få upp mer information.</p></td></tr></tbody></table>

## Anpassade diagram

Du kan även ladda ner de data som används för att skapa de färdiga diagrammen och utforska de vidare i Tableau. Läs mer i [Utforska övervakningsdata med Tableau-datakällfiler](https://help.tableau.com/current/server-linux/sv-se/rmt-tds-files.htm).

## Vem kan göra detta?

Alla användare av Resource Monitoring Tool kan visa diagrammen.

## Andra artiklar i det här avsnittet