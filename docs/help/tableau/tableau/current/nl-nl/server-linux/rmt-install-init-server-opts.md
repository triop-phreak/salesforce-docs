---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9043fc66b18671c603f2269bd250795a110592c41088a10889022f89c557971a
title: Opties voor initialisatiescript van RMT-server
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/rmt-install-init-server-opts.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/rmt-install-init-server-opts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 03bfd49a71086615c157b50e64d125e5302d62635cbca43e2dd21dc1969cb771
description: Reference for RMT Server initialization script options.
products:
  - Tableau Advanced Management
---
[Doorgaan naar hoofdinhoud](#main-content)

# Opties voor initialisatiescript van RMT-server

Nadat u de RMT-server hebt geïnstalleerd, moet u de server initialiseren. Standaard is de enige vereiste markering die u moet opnemen bij het uitvoeren van het initialisatiescript: `--accepteula`. Andere opties bieden u de flexibiliteit om de installatie aan te passen op basis van uw omgeving en de vereisten inzake beveiliging van uw bedrijf.

\--accepteula

Vereist.

Geeft aan dat u de voorwaarden van de End User License Agreement (EULA) hebt gelezen en geaccepteerd.

\-a <gebruikersnaam>

Optioneel.

Voeg de opgegeven gebruikersnaam toe aan de juiste groepen, in plaats van dat de gebruiker het initialisatiescript uitvoert. Hiermee krijgt de gebruiker toegang tot de bronnen die eigendom zijn van de groepen. Dit is niet hetzelfde als het Uitvoeren als service-account.

Standaard: de gebruiker die het initialisatiescript uitvoert

\-f

Optioneel.

Omzeil waarschuwingsberichten of controle van de distributieversie.

\-h | -?

Optioneel.

Geeft de helptekst van het script weer.

\-q

Optioneel.

Stil. Onderdruk uitvoer, behalve bij fouten en waarschuwingen.

\--debug

Optioneel.

Geef elke opdracht weer zoals deze wordt uitgevoerd voor foutenopsporing. Produceert een uitgebreide uitvoer.

\--default-group=<value>

**Versie:** toegevoegd in versie 2023.1.0.

Optioneel.

Naam van de groep die toegang verleent tot Tableau RMT Agent. Indien opgegeven, moet `--unprivileged-user` ook worden opgegeven.

\---disable-account-creation

**Versie:** toegevoegd in versie 2023.1.0.

Optioneel.

Accounts/groepen die niet bestaan, worden niet aangemaakt. Indien opgegeven, moet u ook de `--unprivileged-user` parameter en een combinatie van de `--default-group` en/of andere `--rmt-<...>-group` parameters opgegeven. De gebruikers-ID en groepen waarnaar die parameters verwijzen, moeten al bestaan.

\--enable-fips

**Versie:** toegevoegd in versie 2025.3.0. Alleen RHEL 8 Linux. Zie [FIPS-naleving in Resource Monitoring Tool van Tableau](https://help.tableau.com/current/server-linux/nl-nl/rmt-fips-compliance.htm) voor meer informatie.

Optioneel.

Schakel de FIPS-modus in RMT in bij installatie op RHEL 8-computers.

\--rmt-authorized-group=<value>

**Versie:** toegevoegd in versie 2023.1.0.

Optioneel.

Naam van de groep die eigenaar is van de installatiedirectory van de installatiebasis en de map `install_dir/prerequisites`. Indien opgegeven, moet `--unprivileged-user` ook worden opgegeven.

Standaardwaarde: "`rmtmasterapp`" or `--default-group`

\--rmt-config-group=<value>

**Versie:** toegevoegd in versie 2023.1.0.

Optioneel.

Naam van de groep die eigenaar is van de directory `install_dir/master/config`. Indien opgegeven, moet `--unprivileged-user` ook worden opgegeven.

Standaardwaarde: "`rmtmasterconfig`" or `--default-group`

\--rmt-logs-group=<value>

**Versie:** toegevoegd in versie 2023.1.0.

Optioneel.

Naam van de groep die eigenaar is van de directory `install_dir/master/logs`. Indien opgegeven, moet `--unprivileged-user` ook worden opgegeven.

Standaardwaarde: "`rmtmasterlogs`" or `--default-group`

\--rmt-openssl-group=<value>

**Versie:** toegevoegd in versie 2023.1.0.

Optioneel.

Naam van de groep die eigenaar is van de directory `install_dir/prerequisites/openssl`.

Standaardwaarde: "`rmtopenssl`" or `--default-group`

\--rmt-postgres-app-group=<value>

**Versie:** toegevoegd in versie 2023.1.0.

Optioneel.

Naam van de groep die eigenaar is van de directory `install_dir/prerequisites/postgresql13`.

Standaardwaarde: "`rmtpostgresapp`" or `--default-group`

\--rmt-postgres-data-group=<value>

**Versie:** toegevoegd in versie 2023.1.0.

Optioneel.

Naam van de groep die eigenaar is van de map install\_dir/master/logs. Indien opgegeven, moet `--unprivileged-user` ook worden opgegeven.

Standaardwaarde: "`rmtmasterlogs`" or `--default-group`

\--rmt-rabbitmq-app-group=<value>

**Versie:** toegevoegd in versie 2023.1.0.

Optioneel.

Naam van de groep die eigenaar is van de directory `install_dir/prerequisites/rabbitmq`.

Standaardwaarde: "`rmtrabbitmqapp`" or `--default-group`

\--rmt-rabbitmq-data-group=<value>

**Versie:** toegevoegd in versie 2023.1.0.

Optioneel.

Naam van de groep die eigenaar is van de directory `install_dir/data/rabbitmq`.

Standaardwaarde: "`rmtrabbitmqdata`" or `--default-group`

\--unprivileged-user=<value>

**Versie:** toegevoegd in versie 2023.1.0.

Optioneel.

Naam van het gebruikersaccount zonder machtigingen dat Tableau RMT Agent uitvoert. U kunt het account niet meer wijzigen nadat u RMT hebt geïnitialiseerd.

Standaard: ‘`tabrmt-master`’.