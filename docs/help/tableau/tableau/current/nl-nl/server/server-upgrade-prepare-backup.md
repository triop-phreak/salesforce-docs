---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d24fee1a4a14de7b00d452cff782c5a8cf7fa0cecfb440d465f2892bdeaab116
title: Server-upgrade - Back-up maken van Tableau Server
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server/server-upgrade-prepare-backup.md
canonical_url: https://help.tableau.com/current/server/nl-nl/server-upgrade-prepare-backup.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 22b675ffc561154b77620527845fb84dfcb0293f438cd2bfe1c94ec797ae7ed9
description: Back up Tableau Server before beginning an upgrade.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Server-upgrade - Back-up maken van Tableau Server

Wij raden u _sterk_ aan om een back-up te maken van uw installatie van Tableau Server voordat u met het upgradeproces begint. Een back-up die u maakt voordat u met de upgrade begint, bevat data die u nodig hebt om een testversie van de geüpgradede omgeving in te stellen. Bovendien kunt u hiermee data herstellen als het upgradeproces mislukt. Back-ups zijn geen onderdeel van upgrades, behalve wanneer de upgrade een kleine versie-upgrade naar PostGRES omvat en er vervolgens een pg-only upgrade wordt gemaakt voor intern gebruik tijdens de upgrade.

**Opmerkingen:** 

- Wij raden u aan om abonnementen en planning in uw productieomgeving direct vóór het maken van de back-up uit te schakelen en deze weer in te schakelen nadat de back-up is voltooid. Hiermee voorkomt u dat uw gebruikers dubbele abonnementen en e-mailberichten ontvangen wanneer u uw back-up herstelt in uw testomgeving.
- De volledige back-up kan enige tijd duren als u een grote installatie of veel extracten hebt.
- Wijzigingen die zijn aangebracht tussen het moment dat u de back-up maakte en het moment dat u de upgrade uitvoert, gaan verloren omdat ze niet in de back-up zijn opgenomen.
- [Overbodige bestanden verwijderen](https://help.tableau.com/current/server/nl-nl/maintenance_cleanup.htm).

Om een back-up te maken van de serverconfiguratiedata gebruikt u de opdracht `tsm settings`.

Wanneer u gebruikmaakt van de opdracht `tsm maintenance backup`, wordt de huidige datum toegevoegd aan het back-upbestand:

tsm maintenance backup -f <backup\_file> -d

Zie [tsm maintenance backup](https://help.tableau.com/current/server/nl-nl/cli_maintenance_tsm.htm#tsm) voor meer informatie.

Ga door naar [Server-upgrade - Downloadinstellingen](https://help.tableau.com/current/server/nl-nl/server-upgrade-prepare-download-setup.htm).