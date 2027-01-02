---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: def121d197919bfa9aa28f19a0f295a99e0062513b673bbf20e070f4945f4929
title: "Steg 5: Konfigurera och hantera Slack och insiktssammanfattningar för mätvärden"
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/tableau-next/tableau_next_setup_guide_slack_insights.md
canonical_url: https://help.tableau.com/current/tableau-next/sv-se/tableau_next_setup_guide_slack_insights.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 331d58929d8d8ebf7a90098958192124d946561d290af8c37bf940a4ba243c64
description: "Step 5 of Tableau Next setup: set up Slack and metric insight summaries."
products:
  - Tableau Next
---
[Hoppa till huvudinnehåll](#main-content)

# Steg 5: Konfigurera och hantera Slack och insiktssammanfattningar för mätvärden

> [!WARNING]
> 
> Data Cloud har bytt namn till Data 360 från och med den 14 oktober 2025. Under övergångstiden kan du se hänvisningar till Data Cloud i vårt program och i vår dokumentation. Även om namnet är nytt är funktionaliteten och innehållet oförändrat.

**Vem utför det här steget?** Tableau Next\-administratör, Salesforce-administratör, Slack-administratör eller Slack-organisationsägare

**Om det här steget:** Steget är valfritt, men användarna kan dela länkar med förhandsgranskningar av Tableau Next\-mätvärden i Slack om Slack kopplas till insiktssammanfattningar för mätvärden.

## Aktivera Slack-integreringar för Tableau Next

**Varför:** För att dela instrumentpaneler och mätvärden via Slack.

**Obs!** För att koppla Slack till Salesforce måste Slack-organisationens ägare eller administratör samordna med Salesforce-administratören.

Så här går det till

1. [Koppla Slack till Salesforce](https://slack.com/help/articles/30754346665747-Connect-Salesforce-and-Slack#connect-slack-to-salesforce).
    
    1. I Slack: Begär en Salesforce-anslutning i Slack
    2. I Salesforce: Godkänn begäran i Salesforce
    3. I Slack: Aktivera anslutningen i Slack
2. I Tableau Next klickar du på Administration och sedan på Inställningar.
3. Bekräfta att Samarbeta med Slack och Tableau Next är aktiverat på sidan Allmänt.

Läs mer: [Aktivera Slack för Tableau Next](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_enable_slack_collab.htm)

## Aktivera insiktssammanfattningar för mätvärden (på engelska)

**Varför:** Insiktssammanfattningar för mätvärden ger användare insikter om Tableau Next\-mätvärden som de följer.

Så här går det till

1. Aktivera insiktssammanfattningar för mätvärden (på engelska)
    
    1. I Tableau Next klickar du på Administration och sedan på Inställningar.
    2. Aktivera Insiktssammanfattningar för mätvärden på sidan Allmänt.
2. Tilldela användarbehörigheten Följ Tableau Next\-mätvärden.
    
    1. I rutan Snabbsökning i Konfiguration skriver du Användare och väljer Användare.
    2. Välj en användare.
    3. Klicka på Redigera.
    4. Aktivera användarbehörigheten Följ Tableau Next\-mätvärden.
    5. Klicka på Spara.

Läs mer: [Aktivera insiktssammanfattningar för mätvärden](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_enable_metric_insight.htm) (på engelska)

## Du är klar!

Grattis! Du har kopplat Tableau Next till Slack så att användarna kan se och dela mätvärden och mätvärdessammanfattningar under arbetets gång.

_Fortsätt till_ [Steg 6: Anslut till, omvandla och harmonisera data i Data Cloud](https://help.tableau.com/current/tableau-next/sv-se/tableau_next_setup_guide_data_cloud.htm)

## Resurser

- [Aktivera insiktssammanfattningar för mätvärden (på engelska)](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_enable_metric_insight.htm)
- [Aktivera Slack-integreringar för Tableau Next](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_enable_slack_collab.htm)
- [Koppla Slack till Salesforce (på engelska)](https://slack.com/help/articles/30754346665747-Connect-Salesforce-and-Slack#connect-slack-to-salesforce)