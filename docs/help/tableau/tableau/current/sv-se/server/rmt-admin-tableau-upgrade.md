---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: cd8d6d3b9180285c675e5206cc2664d6d2e5737a34c2eadc08fc36fbc8ccd69c
title: Uppgradera Tableau
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server/rmt-admin-tableau-upgrade.md
canonical_url: https://help.tableau.com/current/server/sv-se/rmt-admin-tableau-upgrade.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e45c9ed31a6e34bf66c5d6e210eb6b88a606895bb06c330fc4c1d2ee8862644d
description: Steps to follow when upgrading Tableau Server monitored by RMT.
products:
  - Tableau Advanced Management
---
[Hoppa till huvudinnehåll](#main-content)

# Uppgradera Tableau

Vid uppgradering av en Tableau Server-installation som övervakas av Tableau Resource Monitoring Tool så finns det några ytterligare steg du behöver följa.

## Se till att Resource Monitoring Tool stöder den nya Tableau-versionen

Innan du uppgrderar Tableau behöver du ser till att den version av Resource Monitoring Tool som du har installerat stöder den version av Tableau som du uppgraderar till.

Det snabbaste sättet att kontrollera är att logga in på webbgränssnittet för Resource Monitoring Tool och gå till skärmen _Admin_ | _Environments_. Redigera miljön du uppgraderar och öppna listmenyn _Tableau Version_ för att se den version du uppgraderar till.

## Stoppa agenter

Resource Monitoring Tool\-agenterna ska vara stoppade medan du uppgraderar Tableau Server. Följ dessa steg på din dator i ditt Tableau Server-kluster:

1. Klicka på _Start_, klicka i sökrutan, skriv in `services.msc` och tryck sedan på ENTER.
2. Hitta tjänsten Tableau Resource Monitoring Tool Agent och högerklicka på den.
3. Klicka på _Stoppa_ i snabbmenyn.

## Uppgradera Tableau

Följ den normala processen för att uppgradera Tableau Server. En genomgång av den här processen finns i [Tableau Server-dokumentationen](https://help.tableau.com/current/server/sv-se/upgrade.htm).

## Uppdatera Tableau-version i Resource Monitoring Tool

1. Logga in på webbgränssnittet i Resource Monitoring Tool.
2. Gå till _Admin_ | _Environments_
3. Redigera den miljö du uppgraderade.
4. Ändra _Tableau Version_ så den matchar

## Starta om agenter

Efter att uppgraderingen är slutförd är du redo att starta om Resource Monitoring Tool\-agenterna. Följ dessa steg på din dator i ditt Tableau Server-kluster:

1. Klicka på _Start_, klicka i sökrutan, skriv in `services.msc` och tryck sedan på ENTER.
2. Hitta tjänsten Tableau Resource Monitoring Tool Agent och högerklicka på den.
3. Klicka på _Starta_ i snabbmenyn.

## Vem kan göra detta?

Om du vill uppgradera Resource Monitoring Tool behöver du ha allt nedanstående:

- Administratörsbehörigheter på den dator du installerar Resource Monitoring Tool på.
- Administratörsroll på Tableau Server.
- Resource Monitoring Tool\-administratörskonto.