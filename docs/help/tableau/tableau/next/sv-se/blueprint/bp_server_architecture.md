---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ac0cb2cb489bfda190d594c123501ec04c531fa74ead7b1f8e212521cb84d51f
title: Tableau-plattformens arkitektur
collection: tableau
version: next
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/next/sv-se/blueprint/bp_server_architecture.md
canonical_url: https://help.tableau.com/v0.0/blueprint/sv-se/bp_server_architecture.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 50919fe0fd13c1d0484b27f6097115a3d320df89d5d3c16f8c0f9c994ebcc1ec
description: Blueprint overview of the Tableau platform architecture for Tableau Server and Tableau Cloud.
---
[Hoppa till huvudinnehåll](#main-content)

# Tableau-plattformens arkitektur

> [!TIP]
> 
> Det här innehållet är en del av Tableau Blueprint – ett ramverk med vilket ni kan zooma in och förbättra hur organisationen använder data för att få större genomslag. Sätt igång genom att göra vår [utvärdering](https://www.tableau.com/sv-se/learn/webinars/tableaus-blueprint-self-assessment).

## Tableau Server

Tableau Server tillhandahåller en komplett modern analysplattform för dina användare. Tableaus arkitektur är flexibel och låter dig köra plattformen nästan var som helst. Du kan installera Tableau Server lokalt, i ditt privata moln eller datacenter, på Amazon EC2, Google Cloud Platform, MS Azure eller Alibaba Cloud. Tableau Server kan även köras på virtualiseringsplattformar.

Ett flertal serverprocesser arbetar tillsammans för att tillhandahålla tjänster i flera lager. Se information om [Tableau Server-processer](https://public.tableau.com/profile/technical.product.marketing#!/vizhome/TableauServerProcessScenarios/ServerArchitectureFlow?publish=yes) på Tableau Public och lär dig hur processerna fungerar tillsammans. Eftersom Tableau Server integreras med ett antal komponenter i din IT-infrastruktur är det viktigt att förstå hur Tableau Server integreras med din IT-infrastruktur. Mer information om processer finns i Tableau Server-processer ([Windows](https://help.tableau.com/current/server/sv-se/processes.htm) | [Linux](https://help.tableau.com/current/server-linux/sv-se/processes.htm)). Om du vill veta mer om Tableau Server-processerna och hur de driftsätts i referensarkitekturen för den minsta Tableau Server-driftsättningen som lämpar sig för stora företag kan du gå till del 2 i driftsättningsguiden för Tableau Server: [Del 2 - Förstå Tableau Server driftsättning i referensarkitektur](https://help.tableau.com/current/guides/enterprise-deployment/sv-se/edg_part2.htm).

## Tableau Cloud

Tableau Cloud är en SaaS-driftsättning (software-as-a-service) som är byggd för att kunna skalas och betjäna tusentals platser med tusentals geografiskt spridda användare i en multitenant-miljö (delad beräkning). För att leverera en tillförlitlig upplevelse drar Tableau Cloud nytta av funktioner för hög tillgänglighet som finns i produkten och bästa praxis för molnarkitekturer. Tableau Cloud stöder en hybrid dataarkitektur som omfattar både lokala nätverk, privata och offentliga moln. Följande diagram är en övergripande illustration av Tableaus interna driftsättning av Tableau Cloud:

![Ett diagram som visar vägen för dataförfrågningar från klienter, genom olika databaser och molnplattformar, till en Tableau Cloud-server.](/tableau/next/sv-se/blueprint/sv-se/Img/bp_tol_architecture.png)

Tableau hanterar många olika datakällor som SQL Server, PostgreSQL, MySQL, Redshift, Snowflake, Google BigQuery och flata filer i olika nätverk. Dataanslutningar till offentliga moln görs i allmänhet direkt. För privata anslutningar ger en pool av Tableau Bridge-tjänster tillgång till sökfunktioner för lokala live-databaser eller VPC-databaser och till schemalagda extraktuppdateringar.

Mer information finns i:

- [Faktablad om Tableau Cloud-skalbarhet](https://www.tableau.com/sv-se/learn/whitepapers/tableau-online-scalability-overview-proof-points)
- [Direktanslutning till molndata](https://help.tableau.com/current/online/sv-se/to_connect_live_sql.htm)
- [Komma igång med Tableau Bridge](https://help.tableau.com/current/online/sv-se/qs_refresh_local_data.htm)
- [Planera driftsättningen av Bridge](https://help.tableau.com/current/online/sv-se/to_bridge_scale.htm)