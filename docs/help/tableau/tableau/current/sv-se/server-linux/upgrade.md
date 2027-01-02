---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: caa533554cee6ddb97e76062707174426a66685e0c7f4e90820b371d4c1b3020
title: Översikt över uppgradering av Tableau Server
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server-linux/upgrade.md
canonical_url: https://help.tableau.com/current/server-linux/sv-se/upgrade.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e5c26b576f988af09864b1b571ac33a77d06cbfc6fc74878cd4490a3a7ff5a25
description: Overview of upgrading Tableau Server on Windows.
---
[Hoppa till huvudinnehåll](#main-content)

# Översikt över uppgradering av Tableau Server

Ämnena i det här avsnittet hjälper dig att uppgradera en befintlig installation av Tableau Server i Linux. De beskriver de rekommenderade stegen för att planera och testa _innan_ du faktiskt utför uppgraderingen. Det finns information om bästa praxis samt steg för att uppgradera en server med en nod och en installation med flera noder när du är redo att faktiskt utföra uppgraderingen. Där det är möjligt pekar vi ut möjliga fallgropar och hjälper dig att undvika dem.

**Obs!** Använd [Tableaus versionsnavigator](https://public.tableau.com/shared/SKFCYXNQK?:display_count=n&:origin=viz_share_link) för att söka efter funktioner i Tableau Desktop, Server och Prep, eller för att se en fullständig lista över funktioner när du jämför din aktuella version av Tableau med en senare version.

Letar du efter Tableau Server i Windows? Se [Översikt över uppgradering av Tableau Server](https://help.tableau.com/current/server/sv-se/upgrade.htm "Öppnar avsnittet på en ny webbläsarflik").

### Uppgradering av datoroperativsystem

**Viktigt:** Alla större versionsuppgraderingar av operativsystem eller Linux-system (till exempel RHEL 7.x till RHEL 8.x) måste göras enligt riktlinjerna för blå/gröna uppgraderingar. **Gör inte en större versionsuppgradering direkt på en dator som redan kör Tableau Server.** Även om du följer stegen nedan kommer Tableau Server att vara i ett instabilt tillstånd, om den startar över huvud taget.  
  
**Om du gör en större uppgradering av operativsystemet direkt på en dator som kör Tableau Server kommer installationen av Tableau Server att sluta stödjas.**  
  
Mer information om blå/gröna uppgraderingar finns i [Använder en blå/grön metodik för att uppgradera Tableau Server](https://help.tableau.com/current/server-linux/sv-se/server-upgrade-blue-green.htm).

Om du uppgraderar Tableau Server-datorns operativsystem eller noder i ett kluster ska du se till att granska och följa bästa praxis för uppgraderingar. **Större uppgraderingar (till exempel **RHEL 7.x till RHEL 8.x**) måste göras enligt riktlinjer för blå/gröna uppgraderingar.** Mer information finns i [Bästa praxis för att uppdatera din Tableau Server-dator](https://help.tableau.com/current/server-linux/sv-se/upgrade_best_practices_server.htm) och [Använder en blå/grön metodik för att uppgradera Tableau Server](https://help.tableau.com/current/server-linux/sv-se/server-upgrade-blue-green.htm).

**Viktigt:** Från och med version 2026.3 installerar Tableau Server tjänster som kräver tillägget pgvector i PostgreSQL-databasen (lagringsplats).Detta installeras från och med Tableau Server version 2026.2, men om du använder en extern lagringsplats kan du behöva installera och konfigurera pgvector-tillägget separat.Mer information finns i [Om Tableau Server och tillägget pgvector i PostgreSQL](https://help.tableau.com/current/server-linux/sv-se/server_repository_pgvector.htm).

## Välja uppgraderingsmetod

### Blå/grön uppgradering

Blå/gröna uppgraderingar är en speciell typ av uppgraderingsmetod som ger minimal nedtid, men kräver ett kunnigt IT-team och resurser för att implementeras. De är inte lämpliga för alla organisationer, men kan vara rätt uppgraderingslösning för dem med lämplig teknisk kunskap och personal. Mer information finns i [Använder en blå/grön metodik för att uppgradera Tableau Server](https://help.tableau.com/current/server-linux/sv-se/server-upgrade-blue-green.htm).

### Uppgradera på plats

Steg för att uppgradera Tableau Server på Linux finns i [Uppgradera Tableau Server (Linux)](https://help.tableau.com/current/server-linux/sv-se/sug_plan.htm).

## Andra artiklar i det här avsnittet