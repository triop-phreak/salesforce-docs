---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: fff4682cf415244f70d91470edde5bbc9612663d1786d3eaa8a3b83d06ab77f8
title: Scriptopties voor initialisatie van RMT Agent
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/rmt-install-init-agent-opts.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/rmt-install-init-agent-opts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7e51a5ad29a97812a90d3eb30eae1f1bab270c429330bce74e4c096c1881e4d1
description: Reference for RMT Agent initialization script options.
products:
  - Tableau Advanced Management
---
[Doorgaan naar hoofdinhoud](#main-content)

# Scriptopties voor initialisatie van RMT Agent

Nadat u de RMT Agent hebt geïnstalleerd, moet u de agent initialiseren. Standaard is de enige vereiste markering die u moet opnemen bij het uitvoeren van het initialisatiescript: `--accepteula`. Andere opties bieden u de flexibiliteit om de installatie aan te passen op basis van uw omgeving en de vereisten inzake beveiliging van uw bedrijf.

## Initialisatie-opties voor RMT-agent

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

\--rmt-authorized-group=<value>

**Versie:** toegevoegd in versie 2023.1.0.

Optioneel.

Naam van de groep die eigenaar is van de installatiedirectory van de installatiebasis en de map `install_dir/prerequisites`. Indien opgegeven, moet `--unprivileged-user` ook worden opgegeven.

Standaardwaarde: "`rmtagentapp`" or `--default-group`

\--rmt-config-group=<value>

**Versie:** toegevoegd in versie 2023.1.0.

Optioneel.

Naam van de groep die eigenaar is van de directory `install_dir/agent/config`. Indien opgegeven, moet `--unprivileged-user` ook worden opgegeven.

Standaardwaarde: "`rmtagentconfig`" or `--default-group`

\--rmt-logs-group=<value>

**Versie:** toegevoegd in versie 2023.1.0.

Optioneel.

Naam van de groep die eigenaar is van de directory `install_dir/agent/logs`. Indien opgegeven, moet `--unprivileged-user` ook worden opgegeven.

Standaardwaarde: "`rmtagentlogs`" or `--default-group`

\--unprivileged-user=<value>

**Versie:** toegevoegd in versie 2023.1.0.

Optioneel.

Naam van het gebruikersaccount zonder machtigingen dat wordt gebruikt om Tableau RMT Agent uit te voeren. U kunt het account niet meer wijzigen nadat u RMT hebt geïnitialiseerd.

Standaard: ‘`tabrmt-agent`’.