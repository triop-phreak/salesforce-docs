---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5ccffc78039ec2189ba2ecf0c371351f1456c2efa918cf698b69bddfb5f57789
title: Ingebouwde meldingen
collection: tableau
version: next
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/next/nl-nl/blueprint/bp_built_in_alerts.md
canonical_url: https://help.tableau.com/v0.0/blueprint/nl-nl/bp_built_in_alerts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 41d02a3a804a4c10a9bdfc4c0b7fa7c880a0c71ff08e5b5e526ceb5da886e526
description: Blueprint overview of built-in Tableau Server and Cloud alerts for process and service health.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Ingebouwde meldingen

> [!TIP]
> 
> Deze inhoud is onderdeel van Tableau Blueprint, een volwassenheidsframework waarmee u kunt inzoomen op en verbeteren hoe uw organisatie data gebruikt om impact te bevorderen. Om het traject te beginnen, voert u onze [beoordeling](https://www.tableau.com/nl-nl/learn/webinars/tableaus-blueprint-self-assessment) uit.

## Tableau Server

Als Tableau Server-processen uitvallen, zal de status van de toepassing verslechteren of zelfs mislukken, afhankelijk van het proces dat uitvalt. Tijdens installatie en configuratie ([Windows](https://help.tableau.com/current/server/nl-nl/install_config_top.htm) | [Linux](https://help.tableau.com/current/server-linux/nl-nl/install_config_top.htm)) is [er een SMTP-e-mailserver geconfigureerd](https://help.tableau.com/current/server/nl-nl/config_smtp.htm) voor Tableau Server om de opgegeven e-maildistributielijst op de hoogte te stellen van [systeemmeldingen en -fouten](https://help.tableau.com/current/server/nl-nl/email.htm). Als systeemmeldingen zijn ingeschakeld, wordt u per e-mail op de hoogte gesteld van herstel, uitval en failovergebeurtenissen van het proces en beperkingen van de schijfruimte. Zie hieronder de aanbevolen instellingen.

![Een dialoogvenster om e-mailmeldingen voor servergebeurtenissen te configureren.](/tableau/next/nl-nl/blueprint/nl-nl/Img/bp_built_in_alerts.png)

AANBEVELING VOOR BEST PRACTICE:

Schakel monitoring van de systeemstatus in Tableau Services Manager in voor herstel, uitval en failovergebeurtenissen van het proces, licentierapportage en schijfruimte. Gebruik voor meldingen een e-maildistributiegroep van beheerders in plaats van het e-mailadres van een individu. Als u gebruikmaakt van de [Resource Monitoring Tool](https://help.tableau.com/current/server/nl-nl/rmt-intro.htm), zorg dan dat drempelwaarden gesynchroniseerd zijn.

## Tableau Cloud

Tableau Cloud-sitebeheerders moeten zich abonneren op updates van [Salesforce Trust](https://status.salesforce.com/products/tableau) om meldingen via e-mail of sms-berichten te ontvangen wanneer Tableau een incident maakt, bijwerkt of oplost. U kunt op elk gewenst moment de pagina [Salesforce Trust](https://status.salesforce.com/products/tableau) bezoeken om de systeemstatus te bekijken.

Voor mislukte extractvernieuwingen moet de Tableau Cloud-sitebeheerder in Tableau Cloud inschakelen dat er een e-mail verstuurd wordt naar de eigenaar van een databron wanneer de geplande extractvernieuwing niet met succes is voltooid. De eigenaar van de databron kan zich vervolgens individueel afmelden in de accountinstellingen. Zie [Eigenaars waarschuwen wanneer extractvernieuwingen mislukken](https://help.tableau.com/current/online/nl-nl/to_refresh_enable_emails.htm) voor meer informatie. Voor databronnen die via Tableau Bridge worden vernieuwd, zullen de meldingen variëren. Zie [E-mailmeldingen voor Bridge beheren](https://help.tableau.com/current/online/nl-nl/to_bridge_alerts.htm) voor meer informatie.