---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4adc013fd2e1376e0295724782f27e63e7189f4788276ef407a00414db827bdb
title: Tableau upgraden
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server/rmt-admin-tableau-upgrade.md
canonical_url: https://help.tableau.com/current/server/nl-nl/rmt-admin-tableau-upgrade.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4d6a77139afd08dd6b0c5376cb199dacc9e1ac1fd8bfe5ae1f684a753678c1f5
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

1. Klik op _Start_, klik in het zoekvak, typ `services.msc` en druk vervolgens op ENTER.
2. Ga naar Resource Monitoring Tool van Tableau\-agentservice en klik er met de rechtermuisknop op.
3. Klik in het contextmenu op _Stoppen_.

## Tableau upgraden

Volg het normale proces voor het upgraden van Tableau Server. Dit proces wordt beschreven in [de Tableau Server-documentatie](https://help.tableau.com/current/server/nl-nl/upgrade.htm).

## Tableau-versie bijwerken in Resource Monitoring Tool

1. Log in op de Resource Monitoring Tool\-webinterface.
2. Ga naar _Admin_ | _Environments_
3. Bewerk de omgeving die u hebt geüpgraded.
4. Wijzig de _Tableau Version_ zodat deze overeenkomt

## Agents opnieuw starten

Nadat de upgrade is voltooid, kunt u de Resource Monitoring Tool\-agents opnieuw starten. Voer op elke machine in uw Tableau Server-cluster de volgende stappen uit:

1. Klik op _Start_, klik in het zoekvak, typ `services.msc` en druk vervolgens op ENTER.
2. Ga naar Resource Monitoring Tool van Tableau\-agentservice en klik er met de rechtermuisknop op.
3. Klik in het contextmenu op _Start_.

## Wie kan dit doen?

Als u Resource Monitoring Tool wilt upgraden, moet u over het volgende beschikken:

- Beheerdersrechten op de computer waarop u Resource Monitoring Tool installeert.
- Siterol van Tableau Server-beheerder.
- Beheerdersaccount voor Resource Monitoring Tool.