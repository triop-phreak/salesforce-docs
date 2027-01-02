---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: aaf68e874eb89efe67ba56ae72eda82468c2805cc3ef95d00d892699eb4a56d2
title: Tableau upgraden
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/rmt-admin-tableau-upgrade.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/rmt-admin-tableau-upgrade.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 31734be169a8824b49a3a84ddda86c174762537ef2e01346393b4135bec94d09
description: Steps to follow when upgrading Tableau Server monitored by RMT.
products:
  - Tableau Advanced Management
---
[Doorgaan naar hoofdinhoud](#main-content)

# Tableau upgraden

Bij het upgraden van een Tableau Server-installatie die wordt gemonitord door Resource Monitoring Tool van Tableau, zijn er een paar extra stappen die moeten worden gevolgd.

## Ervoor zorgen dat Resource Monitoring Tool de nieuwe Tableau-versie ondersteunt

Voordat u Tableau gaat upgraden, moet u ervoor zorgen dat de versie van Resource Monitoring Tool die u hebt geïnstalleerd de versie van Tableau ondersteunt waarnaar u een upgrade uitvoert.

De snelste manier om dit te controleren is door in te loggen op de Resource Monitoring Tool\-webinterface en naar het scherm _Admin_ | _Environments_ te navigeren. Bewerk de omgeving die u upgradet en controleer in de _Tableau Version_\-vervolgkeuzelijst of de versie wordt vermeld waarnaar u een upgrade uitvoert.

## Agents stoppen

Resource Monitoring Tool\-agents moeten worden gestopt terwijl u een upgrade uitvoert voor Tableau Server. Voer op elke machine in uw Tableau Server-cluster de volgende stappen uit:

Voer de volgende opdracht uit als de `tabrmt-master`\-gebruiker:

`sudo su --login tabrmt-master`

`rmtadmin stop --agent`

## Tableau upgraden

Volg het normale proces voor het upgraden van Tableau Server. Dit proces wordt beschreven in [de Tableau Server-documentatie](https://help.tableau.com/current/server/nl-nl/upgrade.htm).

## Tableau-versie bijwerken in Resource Monitoring Tool

1. Log in op de Resource Monitoring Tool\-webinterface.
2. Ga naar _Admin_ | _Environments_
3. Bewerk de omgeving die u hebt geüpgraded.
4. Wijzig de _Tableau Version_ zodat deze overeenkomt

## Agents opnieuw starten

Nadat de upgrade is voltooid, kunt u de Resource Monitoring Tool\-agents opnieuw starten. Voer op elke machine in uw Tableau Server-cluster de volgende stappen uit:

Voer de volgende opdracht uit als de `tabrmt-master`\-gebruiker:

`sudo su --login tabrmt-master`

`rmtadmin restart --agent`

## Wie kan dit doen?

Als u Resource Monitoring Tool wilt upgraden, moet u over het volgende beschikken:

- Volledige sudotoegang voor de gebruiker op de machine waarop u Resource Monitoring Tool installeert.
- Siterol van Tableau Server-beheerder.
- Beheerdersaccount voor Resource Monitoring Tool.