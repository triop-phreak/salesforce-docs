---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 170d762cf4f1815071a32c461c2248c1fd13075a20f0351df3254ef028e750ef
title: Resource Monitoring Tool van Tableau Communicatiepoorten
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server/rmt-ports-comms.md
canonical_url: https://help.tableau.com/current/server/nl-nl/rmt-ports-comms.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8e495adbac91d723d408e4e8c746eb890bda34d722a60617db647502910cacb9
description: Reference for the communication ports used by the Resource Monitoring Tool.
products:
  - Tableau Advanced Management
---
[Doorgaan naar hoofdinhoud](#main-content)

# Resource Monitoring Tool van Tableau Communicatiepoorten

In dit artikel worden de communicatiepoorten vermeld die Resource Monitoring Tool van Tableau gebruikt, de standaard poortconfiguratie en hoe u deze poorten kunt wijzigen wanneer uw netwerkvereisten vereisen dat ze afwijken van de standaardinstellingen.

## RMT-server

U kunt de poortdata wijzigen of bijwerken met:

- de opdracht [rmtadmin master-setup](https://help.tableau.com/current/server/nl-nl/rmt-admin-cmdline.htm#rmtadmin_master_setup)
- Webinterface: ga vanaf de computer waarop RMT Server is geïnstalleerd naar: `http://localhost/setup/server`

### RMT-servercommunicatie

Gebruikte poorten: 9001, 443 en 80

- De standaardinstelling voor installatie is aanvankelijk poort 9001. Maar na de eerste configuratie wordt de standaardinstelling gewijzigd naar 80.
- Het zelfondertekende SSL-certificaat bij de eerste installatie is voor poort 443. RMT Server luistert standaard op poort 80 en probeert verkeer door te sturen naar 443 voor SSL. Elk door de gebruiker opgegeven certificaat geldt ook voor poort 443.
    - De certificaten worden gebruikt tijdens het gebruikersverkeer naar de RMT-server en wanneer de agent wordt geregistreerd via de webinterface.
    - Over het algemeen raden we aan om poort 443 niet te wijzigen. Als u dit echter vanwege de beperkingen in uw omgeving moet wijzigen, moet u het poortnummer expliciet vermelden wanneer u verbinding maakt met RMT Server. Als u de agent registreert via de webinterface, moet u expliciet het poortnummer opgeven om verbinding te maken met de RMT-server.
- Poort 80 wordt gebruikt voor niet-SSL-verkeer en kan worden gewijzigd tijdens de eerste installatie of na de installatie.
- De RMT-server maakt rechtstreeks verbinding met de Tableau Server-gateway voor REST API-aanroepen.
- De RMT-server neemt rechtstreeks contact op met de Tableau Server-opslagplaats om informatie op te vragen als PostgreSQL-informatie is verstrekt (optioneel). Zie [Controlelijst vóór installatie: Resource Monitoring Tool van Tableau](https://help.tableau.com/current/server/nl-nl/rmt-install-checklist.htm) voor informatie over het configureren van SSL tussen de RMT-server en de Tableau Server-opslagplaats.

### RabbitMQ

RabbitMQ is het onderdeel (berichtenwachtrij) dat wordt gebruikt om informatie te bemiddelen tussen agents en de RMT-server.

Gebruikte poorten: 5671, 5672

- RabbitMQ is geïnstalleerd en luistert naar poort 5671 (TLS), 5672 (niet-TLS).
- TLS-communicatie voor RabbitMQ is standaard ingeschakeld.

### PostgreSQL-database

Gebruikte poort: 5555

- De PostgreSQL-database is geïnstalleerd en luistert naar poort 5555. Dit kan niet worden gewijzigd.
- PostgreSQL heeft een `admin` gebruiker die wordt gebruikt door de Resource Monitoring Tool. De gebruiker voor `readonly` wordt gebruikt om verbinding te maken met de Resource Monitoring Tool PostgreSQL-database in .tds-bestanden die zijn gedownload van de Resource Monitoring Tool webinterface. Zie [Bewakingsdata verkennen met Tableau-databronbestanden](https://help.tableau.com/current/server/nl-nl/rmt-tds-files.htm) voor meer informatie over het downloaden van de .tds-bestanden.
- PostgreSQL vereist SCRAM-SHA-256-verificatie. Zie [Bewakingsdata verkennen met Tableau-databronbestanden](https://help.tableau.com/current/server/nl-nl/rmt-tds-files.htm) voor meer informatie.

## Agent

Gebruikte poorten: 9002, 443, 5672

- Tijdens de installatie opent het installatieprogramma van de agent een webbrowser die alleen wordt gebruikt voor registratie. Deze luistert op poort 9002.
- Als de agentregistratie via de webinterface wordt uitgevoerd, wordt poort 443 gebruikt voor de registratie. Als de registratie via de opdrachtregel wordt uitgevoerd, verloopt het registratieproces via RabbitMQ en wordt poort 5672 gebruikt.
- Agent verstuurt logboekbestanden en WMI-informatie via RabbitMQ via poort 5672.