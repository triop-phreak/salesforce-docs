---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: eedb527a894ea1885166a1c3ba80cffa8341f4d5431ad8e376b4b3b55a44b9e4
title: Privat anslutning
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/online/private_connect.md
canonical_url: https://help.tableau.com/current/online/sv-se/private_connect.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 40097033b9a7f6b67f7c6e4e697c5c02b1e4b37f61be36ef1800611c5b0615db
description: Understand Private Connect for AWS, providing secure private connections to data.
products:
  - Tableau Cloud
---
[Hoppa till huvudinnehåll](#main-content)

# Privat anslutning

Privat anslutning använder AWS PrivateLink för att tillhandahålla säkra, privata och dedikerade anslutningar mellan dina nätverksmiljöer och Tableau Cloud. Genom att dirigera trafik helt via privata adressutrymmen passerar dina data aldrig det offentliga internet. Den här nätverksisoleringen bidrar till att uppfylla strikta säkerhetspolicyer och efterlevnadsföreskrifter som GDPR, HIPAA och CCPA.

## Utgående privat anslutning

Med Utgående privat anslutning kan användare ansluta från Tableau Cloud till molnbaserade dataleverantörer på ett säkert sätt. Det begränsar datatrafiken till privata nätverk och kan förenkla arkitekturen genom att eliminera behovet av andra verktyg, som Tableau Bridge. När de väl har etablerats använder Creator-användarna helt enkelt en särskild anslutningsadress precis som en vanlig databasanslutning.

Mer information finns i [Utgående privat anslutning](https://help.tableau.com/current/online/sv-se/private_connect_setup_overview.htm).

## Inkommande privat anslutning

Inkommande privat anslutning skyddar trafiken från organisationens nätverk till Tableau Cloud. Funktionen stöder standardinteraktioner över privat anslutning, inklusive åtkomst till webbläsare, Tableau Desktop\-publicering, Tableau Bridge-anslutningar och API-anrop. Det isolerar helt analysdata, användarsessioner och inloggningssidor från den offentliga webben.

Mer information finns i [Inkommande privat anslutning](https://help.tableau.com/current/online/sv-se/private_connect_inbound.htm).

## Andra artiklar i det här avsnittet