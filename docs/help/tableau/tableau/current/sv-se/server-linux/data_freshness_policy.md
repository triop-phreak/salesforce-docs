---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 48e7c9e921cca01243820488acb3a653a85219e6ade81698e2fe5873990f93c3
title: Skapa en dataaktualitetspolicy för frågecacher och vyacceleration
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server-linux/data_freshness_policy.md
canonical_url: https://help.tableau.com/current/server-linux/sv-se/data_freshness_policy.htm
source_site: help.tableau.com
content_type: documentation
content_hash: aee6b2a7ea2f8c00fc8618d56800097223dd557783df41424d91410751950752
description: Set a data freshness policy to control how long Tableau caches query results for a workbook.
---
[Hoppa till huvudinnehåll](#main-content)

# Skapa en dataaktualitetspolicy för frågecacher

## Förstå dataaktualitet för frågecacher

Du har skapat din arbetsbok och teamet älskar den. Men ibland behöver de klicka på Uppdatera-knappen för att de senaste data ska visas i visualiseringen. Du skapade arbetsboken med en liveanslutning så varför behöver data uppdateras? Svaret är prestanda.

För att förbättra prestanda cachelagrar Tableau resultatet för frågor som används för att hämta data, så att efterföljande besök kan återanvända och returnera dessa cachelagrade data snabbare. Du kan klicka på Uppdatera-knappen för att hämta uppdaterade data men det kan öka potentiella prestandakostnader.

För att balansera prestanda och ålder på data kan du skapa en dataaktualitetspolicy för din arbetsbok. När du skapar en dataaktualitetspolicy uppdateras dina data vid den tidpunkt du anger. Tableau kommer inte att visualisera cachelagrade data som inte uppfyller den datauppdateringspolicy du angett.

## Väl vad som är bäst för din arbetsbok

En del personer kanske inte vill ha cachelagring för att se till att de alltid har de senaste data, medan andra personer kanske vill ha stora cacheminnen för att minska driftskostnader och förbättra arbetsboksprestanda. Det första steget i en dataaktualitetspolicy är att besluta vad som lämpar sig bäst för din verksamhet.

Tableau Cloud uppdaterar cachelagrade data var 12:e timme som standard och arbetsbokens ägare kan konfigurera dataaktualitetspolicyer på arbetsboksnivå.

I Tableau Server kan serveradministratörer [ange en standardpolicy för cachelagring för alla platser på servern](https://help.tableau.com/current/server/sv-se/config_cache.htm) och arbetsboksägare kan ange dataaktualitetspolicyer på arbetsboksnivå.

**Obs!** Dataaktualitetspolicyer finns inte i Tableau Desktop eller för arbetsböcker som använder sig av extrakt och filbaserade datakällor.

## Redigera en arbetsboks dataaktualitetspolicy

Om du vill redigera en arbetsboks dataaktualitetspolicy måste du vara arbetsbokens ägare och arbetsboken måste ha en liveanslutning till datakällan.

1. Logga in på en plats i Tableau Cloud eller Tableau Server.
2. Från sidan Hem eller Utforska går du till den arbetsbok du vill ange en policy för.
3. Använd ikonen med tre punkter (fler alternativ) för att öppna menyn.
4. Välj Redigera dataaktualitetspolicy ....
5. Välj något av följande alternativ:  
    Platsens standard (12 timmar)  
    Alltid live (Tableau får alltid de senaste data)  
    Säkerställ att data är uppdaterade var  
    Säkerställ att data är uppdaterad kl.
6. Välj OK.

Platsens standard uppdaterar data var 12:e timme, vilket är ett utmärkt alternativ om målgruppen använder instrumentpanelen regelbundet men inte behöver data som är på minuten aktuella.

Alltid live ger dig hela tiden de mest uppdaterade data vilket kan öka inläsningstiden.

Säkerställ att data är uppdaterad var ... låter dig ange hur ofta data uppdateras i minuter, timmar, dagar eller veckor.

Säkerställ att data är uppdaterad kl.... låter dig schemalägga tid och dag för datauppdateringar. Om du har ett viktigt möte varje måndag, onsdag och fredag klockan 09.00 Pacific Time så kan du ange att dina datauppdateringar sker 08.45 varje måndag, onsdag och fredag så att du har de senaste data när ditt möte startar.