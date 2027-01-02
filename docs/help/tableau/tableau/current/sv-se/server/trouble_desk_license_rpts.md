---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c70839d53b643d9249baf295a42a64ac65f37059801582fbef6df089b7e49bd0
title: Felsöka Desktop-licensrapportering
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server/trouble_desk_license_rpts.md
canonical_url: https://help.tableau.com/current/server/sv-se/trouble_desk_license_rpts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d1a6cecfe03e130fb36b96c4efdda81d34043bdd10bf91b6e39d378ed3d6caaa
description: Troubleshoot Desktop license reporting administrative views.
---
[Hoppa till huvudinnehåll](#main-content)

# Felsöka Desktop-licensrapportering

När Tableau Server- och Tableau Desktop\-instanser är rätt konfigurerade kan du se information om användningen av Tableau Desktop\-licenser i två administratörsvyer, en med [Användning av Tableau Desktop-licenser](https://help.tableau.com/current/server/sv-se/adminview_desktop_license_usage.htm) och en med [Utgångstider för Tableau Desktop-licenser](https://help.tableau.com/current/server/sv-se/adminview_desktop_license_expiration.htm). Kontrollera kraven nedan om du inte kan se de här vyerna. Om du kan se vyerna men det inte finns några data i dem kan du felsöka genom att använda ämnet Felsökning i guiden för driftsättning av Desktop: [Felsökning av licensrapportering](https://help.tableau.com/current/desktopdeploy/sv-se/desktop_deploy_troubleshoot.htm#trouble). Mer information om hur du konfigurerar Tableau Desktop finns i [Konfigurera rapportering av Desktop-licenser](https://help.tableau.com/current/desktopdeploy/sv-se/desktop_deploy_reporting_admin.htm) i driftsättningsguiden för Tableau Desktop.

## Administratörsvyer är inte tillgängliga

Endast Tableau Server-administratörer har åtkomst till administratörsvyerna för Desktop-licensrapportering.. Om du inte ser länkar till vyerna Desktop License Usage och Desktop License Expiration på sidan för serverstatus (välj Hantera alla webbplatser från sidmenyn) och kontrollera följande:

- Du är inloggad som Tableau Server-administratör.
- Du kör Tableau Server 10.0 eller senare, och användarna kör Tableau Desktop 10.0 eller senare. Desktop licensrapportering är tillgänglig från versionen 10.0 av Tableau Server och Tableau Desktop.
- Tableau Server har Desktop License-rapportering aktiverad. (Funktionen är inaktiverad som standard.) Du hittar mer information i [Aktivera och konfigurera Desktop-licensrapportering](https://help.tableau.com/current/desktopdeploy/sv-se/desktop_deploy_reporting_admin.htm#enable).