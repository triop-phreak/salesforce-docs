---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 323a4ceff855c74675d17e37a68b6db2b19979fdef8e498cfec6f8661b31a6b2
title: Versleutelde dataverzameling
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/rmt-admin-encrypted-data-collection.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/rmt-admin-encrypted-data-collection.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 676c4f22ddb0386f90f00dc1fc216d70ce6db17cf8948d20bb4e9c2173a56dce
description: Enable encrypted data collection between RMT components and Tableau Server.
products:
  - Tableau Advanced Management
---
[Doorgaan naar hoofdinhoud](#main-content)

# Versleutelde dataverzameling

Als u wilt dat de dataverzameling van Tableau Server voor Resource Monitoring Tool van Tableau versleuteld is, moeten communicatie tussen RMT Server en agents en verbindingen met de Tableau Server-opslagplaats zijn ingeschakeld om versleutelde berichten te kunnen gebruiken.

## Voor versies 2022.3 en hoger

- Als RabbitMQ op dezelfde machine is geïnstalleerd als de RMT-server (lokale configuratie), heeft Resource Monitoring Tool van Tableau ingebouwde versleutelde communicatie tussen RMT Server en de agents. Er is geen configuratie vereist voor de versleuteling tussen RabbitMQ en RMT Server.
- Als RabbitMQ extern van RMT Server wordt gehost (externe configuratie), moet u de stappen volgen die worden beschreven in de sectie [Voor versies 2022.2 en lager](#For) in dit onderwerp

U moet in beide hierboven genoemde gevallen nog steeds [versleutelde communicatie met de Tableau Server](#Tableau)\-opslagplaatsdatabase inschakelen en configureren.

## SSL-configuratie voor de Tableau-opslagplaats

1. Configureer Tableau Server zo dat SSL-verbindingen worden gebruikt voor interne Postgres-verbindingen. Zie [SSL configureren voor interne Postgres-communicatie](https://help.tableau.com/current/server-linux/nl-nl/ssl_config_postgres.htm) voor meer informatie. Bij de Resource Monitoring Tool kunt u voor SSL-verbindingen het certificaatbestand of de vingerafdruk gebruiken. Als u het certificaatbestand wilt gebruiken, kopieert u het certificaatbestand dat door Tableau Server is gegenereerd voor interne Postgres SSL-verbindingen naar de machine waarop u de RMT-server wilt installeren. Zie [Postgres SSL configureren om directe verbindingen van clients toe te staan](https://help.tableau.com/current/server-linux/nl-nl/ssl_config_direct_cx.htm) voor meer informatie.
2. Selecteer op de webinterface van RMT Server in de beheermenu's de optie Omgevingen. Klik op het pictogram voor het bewerken van de omgeving.
    
    In het deel Tableau Repository Configuration:
    
    1. Selecteer in het vervolgkeuzemenu SSL Mode Prefer SSL of Require SSL om SSL-verbindingen met de Tableau-opslagplaats te configureren. Disable kiezen betekent dat SSL nooit zal worden gebruikt om verbindingen te maken met de Tableau Server-opslagplaats.
        
        In de modus Prefer SSL zal de Resource Monitoring Tool bij de eerste poging SSL gebruiken. Als dat mislukt, zal de volgende poging een niet-gecodeerde verbinding betreffen.
        
        Als in de modus Require SSL de SSL-verbinding mislukt, mislukken ook de verbindingen met de Tableau Server-opslagplaats volledig. In dit geval worden Tableau Server REST API-verbindingen gebruikt om te communiceren met Tableau Server.
    2. U kunt ervoor kiezen om de duimafdruk te leveren die door Tableau Server is gegenereerd, of het bestand **server.crt** te kopiëren naar de Resource Monitoring Tool Master Server-computer. Als u ervoor kiest om het certificaatbestand te kopiëren, hoeft u de vingerafdruk niet te verstrekken. Zie [Postgres SSL configureren om directe verbindingen van clients toe te staan](https://help.tableau.com/current/server-linux/nl-nl/ssl_config_direct_cx.htm) voor meer informatie.

## Voor versies 2022.2 en lager

Versleutelde communicatie tussen de agent(s) en de RMT-server is mogelijk door de volgende handelingen uit te voeren:

- [RabbitMQ configureren met SSL/TLS-certificaten.](#RabbitMQ)
- [De RMT-server en agent(s) configureren om versleutelde berichten mogelijk te maken.](#Setup)
- [Versleutelde verbindingen met de Tableau-opslagplaats configureren](#Tableau).

## RabbitMQ-configuratie

Raadpleeg de documentatie van RabbitMQ voor [TLS-configuratie](https://www.rabbitmq.com/ssl.html) voor meer informatie over de configuratie van de RabbitMQ-server.

## Configuratie van Resource Monitoring Tool van Tableau

Nadat RabbitMQ is geconfigureerd voor TLS, moeten alle clienttoepassingen, de Resource Monitoring Tool van Tableau en RMT Server en alle agents worden geconfigureerd voor versleutelde berichten. Doe het volgende op de webinterface van RMT Server:

1. Ga op de machine waarop RMT Server is geïnstalleerd naar: _http://<hostname>/setup/server_.
2. Schakel in het gedeelte Berichtenwachtrij het selectievakje voor TLS inschakelen in en geef de certificaathostnaam op.
3. Werk zo nodig de poortgegevens bij.

Bij het configureren van de RMT-server en agent(s) voor versleutelde berichten:

- Zowel de vlag `enabled` als `certificateHostName` moet zo zijn geconfigureerd dat versleuteling wordt ingeschakeld.
- De variabele `certificateHostName` moet overeenkomen met de canonieke naam (CN=) op het servercertificaat, anders mislukt de verbinding.
- Het nummer van de `port` moet waarschijnlijk worden gewijzigd op basis van de TLS-poort die u in RabbitMQ hebt geconfigureerd.

**Opmerking:** als de agents al zijn geregistreerd voordat SSL is geconfigureerd, moet u de agent opnieuw registreren. U doet dit door het nieuwe bootstrap-bestand te downloaden en de agent opnieuw te registreren met behulp van het nieuwe bootstrap-bestand. Zie [Een agent opnieuw registreren](https://help.tableau.com/current/server-linux/nl-nl/rmt-tableau-server-topology-changes.htm#reregister-agent) voor meer informatie over het opnieuw registreren van de agent.

## Wie kan dit doen?

Als u een versleutelde dataverzameling wilt configureren, moet u zowel Tableau Server-beheerder als Resource Monitoring Tool\-beheerder zijn.