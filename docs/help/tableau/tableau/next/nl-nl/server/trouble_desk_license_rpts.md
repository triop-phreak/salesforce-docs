---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 12e2f7ab18c28061555af2cadbab41cab75a54e48f61d31ed12aa1be41c09533
title: Problemen met Desktop-licentierapportage oplossen
collection: tableau
version: next
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/next/nl-nl/server/trouble_desk_license_rpts.md
canonical_url: https://help.tableau.com/v0.0/server/nl-nl/trouble_desk_license_rpts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d4cfb7d6c8d17bc649e2a1013bcb542f668693b9efa3d2d660a06c28435a1804
description: Troubleshoot Desktop license reporting administrative views.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Problemen met Desktop-licentierapportage oplossen

Wanneer Tableau Server- en Tableau Desktop\-instanties correct zijn geconfigureerd, is informatie over het licentiegebruik van Tableau Desktop beschikbaar in twee beheerdersweergaven: [Tableau Desktop-licentiegebruik](https://help.tableau.com/v0.0/server/nl-nl/adminview_desktop_license_usage.htm) en [Het vervallen van Tableau Desktop-licenties](https://help.tableau.com/v0.0/server/nl-nl/adminview_desktop_license_expiration.htm). Als u deze weergaven niet kunt zien, controleert u de onderstaande vereisten. Als u de weergaven kunt zien, maar deze geen data bevatten, kunt u het probleem oplossen via het onderwerp Problemen oplossen in de Desktop-implementatiegids: [Problemen met licentierapportage oplossen](https://help.tableau.com/current/desktopdeploy/nl-nl/desktop_deploy_troubleshoot.htm#trouble). Voor meer informatie over het configureren van Tableau Desktop raadpleegt u [Desktop-licentierapportage configureren](https://help.tableau.com/current/desktopdeploy/nl-nl/desktop_deploy_reporting_admin.htm) in de Tableau Desktop\-implementatiehandleiding.

## Beheerweergaven niet beschikbaar

De beheerweergaven van Desktop-licentierapportage zijn alleen beschikbaar voor Tableau Server-beheerders. Als u op de pagina Serverstatus geen links naar de weergaven Desktop-licentiegebruik en Vervallen Desktop-licentie ziet (selecteer Alle sites beheren in het menu Sites), controleert u het volgende:

- U bent aangemeld als Tableau Server-beheerder.
- U gebruikt een versie van Tableau Server 10.0 of hoger en gebruikers gebruiken Tableau Desktop versie 10.0 of hoger. Desktop-licentierapportage is beschikbaar vanaf versie 10.0 van Tableau Server en Tableau Desktop.
- Desktop-licentierapportage is ingeschakeld voor Tableau Server. (Deze functie is standaard uitgeschakeld.) Zie [Desktop-licentierapportage inschakelen en configureren](https://help.tableau.com/current/desktopdeploy/nl-nl/desktop_deploy_reporting_admin.htm#enable) voor meer informatie.