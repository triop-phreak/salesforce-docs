---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9d337c05e3bac41c3084f78a6dfd487b33dec69e3e0d71606370bfd2cccb3c45
title: Tableau Server-aviseringar
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server/perf_alerts.md
canonical_url: https://help.tableau.com/current/server/sv-se/perf_alerts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2621077bc726578b3bfaff2e9b763c45675ecf55b39af0047ec0909a4b0b3336
description: Set up email notifications for disk space and process events on Tableau Server.
---
[Hoppa till huvudinnehåll](#main-content)

# Tableau Server-aviseringar

Du kan ställa in e-postaviseringar när diskutrymmet på servern håller på att ta slut och när serverprocesser stoppas eller startar. Dessa villkor innebär ofta att det föreligger ett omedelbart problem.

För att skicka aviseringar måste Tableau Server kunna ansluta till en e-postserver, en så kallad SMTP-server (Simple Mail Transfer Protocol). En SMTP-server är en tjänst som gör att du kan skicka utgående e-postmeddelanden till (den hanterar inte inkommande e-post). Innan du konfigurerar aviseringar måste du först konfigurera Tableau Server så att den kommunicerar med din SMTP-e-postserver. Mer information finns i [Konfigurera SMTP-inställningar](https://help.tableau.com/current/server/sv-se/config_smtp.htm).

När du har konfigurerat din SMTP-e-postserver kan du ställa in aviseringar för att övervaka händelser av servertillståndet. Du hittar mer information i [Konfigurera aviseringar för serverhändelser](https://help.tableau.com/current/server/sv-se/email.htm).