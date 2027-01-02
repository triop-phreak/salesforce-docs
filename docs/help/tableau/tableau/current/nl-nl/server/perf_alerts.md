---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e506fd9c47a7178764764bcef0baf043ae6a04e0aa888d8ac734c644d42c478b
title: Tableau Server-meldingen
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server/perf_alerts.md
canonical_url: https://help.tableau.com/current/server/nl-nl/perf_alerts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2e5cf34cd62c9e6566507345d225085e45b861bfd518237edd9f72173dc8c6ea
description: Set up email notifications for disk space and process events on Tableau Server.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Tableau Server-meldingen

U kunt e-mailmeldingen instellen voor wanneer de schijfruimte van de server bijna vol is en voor wanneer serverprocessen stoppen of starten. Deze omstandigheden betekenen vaak dat er een acuut probleem is.

Als u meldingen wilt kunnen versturen, moet Tableau Server verbinding kunnen maken met een mailserver, ook wel een Simple Mail Transfer Protocol (SMTP)-server genoemd. Een SMTP-server is een service waarnaar u uitgaande e-mailberichten kunt sturen (deze verwerkt geen binnenkomende e-mail). Voordat u meldingen configureert, moet u eerst Tableau Server configureren om met de SMTP-mailserver te kunnen communiceren. Zie [SMTP-instellingen configureren](https://help.tableau.com/current/server/nl-nl/config_smtp.htm) voor meer informatie.

Nadat u de SMTP-mailserver hebt geconfigureerd, kunt u meldingen instellen voor het monitoren van serverstatusgebeurtenissen. Zie [Server-gebeurtenismelding configureren](https://help.tableau.com/current/server/nl-nl/email.htm) voor meer informatie.