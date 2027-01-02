---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7aebe6991e7d35f432468612e137786f948a59ecce4d3f5856cf3b0f31e32ac3
title: Inbyggda aviseringar
collection: tableau
version: next
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/next/sv-se/blueprint/bp_built_in_alerts.md
canonical_url: https://help.tableau.com/v0.0/blueprint/sv-se/bp_built_in_alerts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 022b9459419ba8ab5fac015f6a06b4f734853b57d1be0c1fab0657d403818722
description: Blueprint overview of built-in Tableau Server and Cloud alerts for process and service health.
---
[Hoppa till huvudinnehåll](#main-content)

# Inbyggda aviseringar

> [!TIP]
> 
> Det här innehållet är en del av Tableau Blueprint – ett ramverk med vilket ni kan zooma in och förbättra hur organisationen använder data för att få större genomslag. Sätt igång genom att göra vår [utvärdering](https://www.tableau.com/sv-se/learn/webinars/tableaus-blueprint-self-assessment).

## Tableau Server

Om Tableau Server-processer slutar fungera nedgraderas programtillståndet eller ett feltillstånd uppstår, beroende på vilken process som slutar fungera. Under installation och konfiguration ([Windows](https://help.tableau.com/current/server/sv-se/install_config_top.htm) | [Linux](https://help.tableau.com/current/server-linux/sv-se/install_config_top.htm)) konfigurerades Tableau Server [med en SMTP e-postserver](https://help.tableau.com/current/server/sv-se/config_smtp.htm) för att meddela den angivna e-postlistan om [systemaviseringar och fel](https://help.tableau.com/current/server/sv-se/email.htm). Om systemaviseringar har aktiverats får du aviseringar via e-post om processer som är igång eller nere samt redundanshändelser och begränsningar av hårddiskutrymme. Nedan finns rekommenderade inställningar.

![En dialogruta för att konfigurera e-postmeddelanden för serverhändelser.](/tableau/next/sv-se/blueprint/sv-se/Img/bp_built_in_alerts.png)

REKOMMENDATIONER FÖR BÄSTA PRAXIS:

Aktivera övervakning av systemhälsa i Tableau Services Manager för processer som är igång eller nere samt redundanshändelser, licensrapporter och hårddiskutrymme. Använd en e-postlista för gruppdistribution till administratörer i stället för personliga e-postadresser för aviseringar. Om du använder [Resource Monitoring Tool](https://help.tableau.com/current/server/sv-se/rmt-intro.htm) ska du hålla gränsvärden synkroniserade.

## Tableau Cloud

Platsadministratörer för Tableau Cloud bör prenumerera på [Salesforce Trust](https://status.salesforce.com/products/tableau)\-uppdateringar för att få aviseringar via e-post eller sms när Tableau skapar, uppdaterar eller åtgärdar en incident. Du kan när som helst gå till [Salesforce Trust](https://status.salesforce.com/products/tableau)\-sidan för att visa systemstatusen.

Vid fel på extraktuppdateringar bör platsadministratören för Tableau Cloud aktivera Tableau Cloud så att e-post skickas till ägaren av en datakälla när dess schemalagda extraktuppdatering inte slutförs korrekt. Ägaren till datakällan kan sedan tacka nej i sina kontoinställningar. Mer information finns i [Meddela dataägare när det inte går att uppdatera extrakt](https://help.tableau.com/current/online/sv-se/to_refresh_enable_emails.htm). Aviseringarna varierar för datakällor som uppdateras genom Tableau Bridge. Mer information finns i [Hantera e-postvarningar för Bridge](https://help.tableau.com/current/online/sv-se/to_bridge_alerts.htm).