---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c8e9d44db217b9c061f2fc84e86fe9fe754dc35e7fdbf4141f1540aa0c440805
title: De agent installeren via de webinterface
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/rmt-admin-agent-install.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/rmt-admin-agent-install.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8ff160645b4b2f4269324cd3d428b28f46605f29ac0dad6d64f7249610c8d8c0
description: Install the Resource Monitoring Tool Agent using the web interface.
products:
  - Tableau Advanced Management
---
[Doorgaan naar hoofdinhoud](#main-content)

# De agent installeren via de webinterface

De agent is een lichtgewicht proces dat minimale serverbronnen gebruikt en data naar Resource Monitoring Tool Server (RMT-server) stuurt. Installeer Resource Monitoring Tool\-agent op elk van uw Tableau Server-knooppunten. Om een agent te installeren en te registreren, downloadt u het bootstrap-configuratiebestand voor de agent en slaat u dit op een locatie op die vanaf de Resource Monitoring Tool\-agentknooppunten toegankelijk is.

Installatie via de webinterface wordt momenteel alleen ondersteund voor Windows-installaties. Zie [De agent installeren via de opdrachtregel](https://help.tableau.com/current/server-linux/nl-nl/rmt-admin-agent-install-cli.htm) als u de installatie op Linux wilt uitvoeren.

**Opmerking:** Vanaf versie 2026.3.4 is de installatieprocedure van het Windows-installatieprogramma enigszins gewijzigd.

## Voor de installatie

- Download het bootstrap-bestand. **Bootstrap-bestanden zijn na het downloaden slechts 24 uur geldig. U moet het bootstrap-bestand opnieuw genereren als het bestand dat u gebruikt ouder is dan 24 uur.**
- Registratie van agents moet via zowel een https-eindpunt als RabbitMQ communiceren om te kunnen worden voltooid. Zorg ervoor dat zowel poort 443 als poort 5672 open is voor deze communicatie.

## Stappen om het bootstrap-bestand van de agent te downloaden

Volg de volgende stappen als u het bootstrap-bestand nog niet van de RMT-server hebt gedownload.

1. Gebruik de webinterface (_https://<hostname>_) op de RMT-server: ga naar het menu Admin en selecteer Environments.
2. Het bootstrap-bestand kan rechtstreeks worden gedownload via het tabblad Omgevingsoverzicht op de startpagina.
    
    **Opmerking:** als u geen omgeving hebt gemaakt als onderdeel van de installatie van de RMT-server, volg dan de stappen 12 t/m 15 die worden beschreven in het onderwerp [De RMT-server installeren via de webinterface](https://help.tableau.com/current/server-linux/nl-nl/rmt-admin-master-install.htm).
3. Sla het bootstrap-configuratiebestand op een locatie op die toegankelijk is vanaf de Tableau Server-knooppunten waar u de Resource Monitoring Tool\-agent gaat installeren.

## Stappen om de agent te installeren

Installatie via de webinterface wordt momenteel alleen ondersteund voor [Windows-installaties](https://help.tableau.com/current/server-linux/nl-nl/rmt-admin-agent-install.htm#stappen-om-agent-te-installeren). Zie [De agent installeren via de opdrachtregel](https://help.tableau.com/current/server-linux/nl-nl/rmt-admin-agent-install-cli.htm) als u de installatie op Linux wilt uitvoeren.

## Wie kan dit doen?

Als u Resource Monitoring Tool wilt installeren, moet u over al het volgende beschikken:

- Beheerdersrechten op de computer waarop u Resource Monitoring Tool installeert.
- Siterol van Tableau Server-beheerder.

## Volgende stappen

[Resource Monitoring Tool-serverconfiguratie](https://help.tableau.com/current/server-linux/nl-nl/rmt-config-configGui.htm#post-install-config)