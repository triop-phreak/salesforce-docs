---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2c8d02752df23f025cb769fc14c548be0dd4b77692d26f60089f8fdca0d041b8
title: Felsökning
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/blueprint/bp_troubleshooting.md
canonical_url: https://help.tableau.com/current/blueprint/sv-se/bp_troubleshooting.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a96a14edf1a4a9bef424ab8970cb430e5cd57de9ce05459204f837e1660aed52
description: Blueprint guidance on troubleshooting Tableau Server using logs and opening support cases.
---
[Hoppa till huvudinnehåll](#main-content)

# Felsökning

> [!TIP]
> 
> Det här innehållet är en del av Tableau Blueprint – ett ramverk med vilket ni kan zooma in och förbättra hur organisationen använder data för att få större genomslag. Sätt igång genom att göra vår [utvärdering](https://www.tableau.com/sv-se/learn/webinars/tableaus-blueprint-self-assessment).

## Tableau Server

Använd Tableau Server-loggar för felsökning ([Windows](https://help.tableau.com/current/server/sv-se/trouble.htm) | [Linux](https://help.tableau.com/current/server-linux/sv-se/trouble.htm)) och mer detaljerad analys av serverprocesser. Om du behöver öppna ett supportärende måste du skicka in loggfilerna. Tableau Support använder loggfilerna för att diagnosticera problem. Följ dessa instruktioner för att generera en ögonblicksbild av en loggfil och ladda upp den till Tableau Support ([Windows](https://help.tableau.com/current/server/sv-se/logs_archive.htm) | [Linux](https://help.tableau.com/current/server-linux/sv-se/logs_archive.htm)).

Från och med version 2019.3 ger [Resource Monitoring Tool](https://help.tableau.com/current/server/sv-se/rmt-intro.htm), som licensieras som en del av [Tableau Advanced Management](https://help.tableau.com/current/server/sv-se/itm_intro.htm), en omfattande bild av Tableau Servers hälsotillstånd med hjälp av ett webbgränssnitt för alla dess funktioner. [Resource Monitoring Tool Agent](https://help.tableau.com/current/server/sv-se/rmt-concepts.htm#agent-service) körs på var och en av noderna i Tableau-klustret och övervakar deras hårdvaruutnyttjande, prestanda och aktivitet, som sammanställs av [Resource Monitoring Tool Master Server](https://help.tableau.com/current/server/sv-se/rmt-concepts.htm#master-service). Detta inkluderar [Tableau-loggfiler](https://help.tableau.com/current/server/sv-se/rmt-admin-tableau-logs.htm) nästan i realtid och skickar meddelanden till den primära servern för bearbetning och rapportering, loggning av [långsamma visningar](https://help.tableau.com/current/server/sv-se/rmt-incidents-slow-view.htm) för specifika användare samt spårning ner till sessionsnivå.

Ett annat alternativ är [Logshark](https://github.com/tableau/Logshark), ett gratis verktyg med öppen källkod som är ett kommandoradsverktyg som du kör mot Tableau Server-loggar för att generera en uppsättning arbetsböcker som ger insikter i systemprestanda, innehållsanvändning och felförhållanden. Du bör använda Logshark för att visualisera, undersöka och lösa problem med Tableau. Här är några av Logsharks vanligaste användningsfall:

- Felsökningsproblem som registreras i loggarna.
- Analys av systemmätvärden från loggdata.
- Regelbunden validering av Tableau Servers programbeteende mot historiska data när du tar en ny version eller gör en systemändring.

REKOMMENDATIONER FÖR BÄSTA PRAXIS:

[Logshark](https://github.com/tableau/Logshark) använder hela uppsättningen zip-loggfiler i Tableau som du genererar. Det kan gälla loggar från en eller flera dagar. Det finns många plugin-program för Logshark, som motsvarar en uppsättning loggfiler och som automatiskt kan generera färdiga Tableau-arbetsböcker.

När det gäller visning av enskilda loggfiler ([Windows](https://onlinehelp.tableau.com/current/server/sv-se/logs_loc.htm) | [Linux](https://onlinehelp.tableau.com/current/server-linux/sv-se/logs_loc.htm)) är [Tableau Log Viewer](https://github.com/tableau/tableau-log-viewer) ett plattformsoberoende, kostnadsfritt verktyg med öppen källkod och ett enkelt gränssnitt som visar Tableau-loggfiler i kolumnlayout.

![TLV-skärmbild](/tableau/current/sv-se/blueprint/sv-se/Img/bp_troubleshooting.png)

## Tableau Cloud

Platsadministratörer för Tableau Cloud bör prenumerera på [Tableau Trust](https://status.salesforce.com/products/tableau)\-uppdateringar för att få aviseringar via e-post, sms och Atom Feed eller RSS Feed när Tableau skapar, uppdaterar eller åtgärdar en incident. Om du upplever problem kan du börja med att kontrollera [Salesforce Trust](https://status.salesforce.com/products/tableau) för att se om det finns några aktiva incidenter. Om du fortfarande har problem bör du öppna ett supportärende.