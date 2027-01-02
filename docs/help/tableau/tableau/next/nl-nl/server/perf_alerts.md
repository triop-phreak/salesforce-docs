---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 25ab946ab2f3307fc36a1d8ba86862b1dec3d6b5758a1a212fc2b0eb41afe755
title: Tableau Server-meldingen
collection: tableau
version: next
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/next/nl-nl/server/perf_alerts.md
canonical_url: https://help.tableau.com/v0.0/server/nl-nl/perf_alerts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 99e9d7b0b0438479df74f0776a85caf768b17d1e933d0f7b70b230f225dbfa07
description: Set up email notifications for disk space and process events on Tableau Server.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Tableau Server-meldingen

U kunt e-mailmeldingen instellen voor wanneer de schijfruimte van de server bijna vol is en voor wanneer serverprocessen stoppen of starten. Deze omstandigheden betekenen vaak dat er een acuut probleem is.

Als u meldingen wilt kunnen versturen, moet Tableau Server verbinding kunnen maken met een mailserver, ook wel een Simple Mail Transfer Protocol (SMTP)-server genoemd. Een SMTP-server is een service waarnaar u uitgaande e-mailberichten kunt sturen (deze verwerkt geen binnenkomende e-mail). Voordat u meldingen configureert, moet u eerst Tableau Server configureren om met de SMTP-mailserver te kunnen communiceren. Zie [SMTP-instellingen configureren](https://help.tableau.com/v0.0/server/nl-nl/config_smtp.htm) voor meer informatie.

Nadat u de SMTP-mailserver hebt geconfigureerd, kunt u meldingen instellen voor het monitoren van serverstatusgebeurtenissen. Zie [Server-gebeurtenismelding configureren](https://help.tableau.com/v0.0/server/nl-nl/email.htm) voor meer informatie.