---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 036e634ea87e0aa1ee750aba6b47383f687a773cf7843a47213c56f2ba23517a
title: Problemen met Desktop-licentierapportage oplossen
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server/trouble_desk_license_rpts.md
canonical_url: https://help.tableau.com/current/server/nl-nl/trouble_desk_license_rpts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 49f1acfc6329d8cd1da8e7d88a101f398594774fc82423f3a426cd8f42f1ba0f
description: Troubleshoot Desktop license reporting administrative views.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Problemen met Desktop-licentierapportage oplossen

Wanneer Tableau Server- en Tableau Desktop\-instanties correct zijn geconfigureerd, is informatie over het licentiegebruik van Tableau Desktop beschikbaar in twee beheerdersweergaven: [Tableau Desktop-licentiegebruik](https://help.tableau.com/current/server/nl-nl/adminview_desktop_license_usage.htm) en [Het vervallen van Tableau Desktop-licenties](https://help.tableau.com/current/server/nl-nl/adminview_desktop_license_expiration.htm). Als u deze weergaven niet kunt zien, controleert u de onderstaande vereisten. Als u de weergaven kunt zien, maar deze geen data bevatten, kunt u het probleem oplossen via het onderwerp Problemen oplossen in de Desktop-implementatiegids: [Problemen met licentierapportage oplossen](https://help.tableau.com/current/desktopdeploy/nl-nl/desktop_deploy_troubleshoot.htm#trouble). Voor meer informatie over het configureren van Tableau Desktop raadpleegt u [Desktop-licentierapportage configureren](https://help.tableau.com/current/desktopdeploy/nl-nl/desktop_deploy_reporting_admin.htm) in de Tableau Desktop\-implementatiehandleiding.

## Beheerweergaven niet beschikbaar

De beheerweergaven van Desktop-licentierapportage zijn alleen beschikbaar voor Tableau Server-beheerders. Als u op de pagina Serverstatus geen links naar de weergaven Desktop-licentiegebruik en Vervallen Desktop-licentie ziet (selecteer Alle sites beheren in het menu Sites), controleert u het volgende:

- U bent aangemeld als Tableau Server-beheerder.
- U gebruikt een versie van Tableau Server 10.0 of hoger en gebruikers gebruiken Tableau Desktop versie 10.0 of hoger. Desktop-licentierapportage is beschikbaar vanaf versie 10.0 van Tableau Server en Tableau Desktop.
- Desktop-licentierapportage is ingeschakeld voor Tableau Server. (Deze functie is standaard uitgeschakeld.) Zie [Desktop-licentierapportage inschakelen en configureren](https://help.tableau.com/current/desktopdeploy/nl-nl/desktop_deploy_reporting_admin.htm#enable) voor meer informatie.