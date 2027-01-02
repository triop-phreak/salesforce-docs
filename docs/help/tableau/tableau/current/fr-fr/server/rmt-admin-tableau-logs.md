---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4ebce2219ec7a94ecf7cc24ffb7a074fffc9ce5e698a6ad7c027859da3f1fcde
title: Fichiers journaux Tableau Server
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/server/rmt-admin-tableau-logs.md
canonical_url: https://help.tableau.com/current/server/fr-fr/rmt-admin-tableau-logs.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b63e493914e078c38ed9a01c31b0a45df19e155a5054e69a973ff7332554b4fc
description: Understand which Tableau Server log files the RMT Agent monitors.
products:
  - Tableau Advanced Management
---
[Passer au contenu principal](#main-content)

# Fichiers journaux Tableau Server

Les agents Tableau Resource Monitoring Tool surveillent les fichiers journaux Tableau quasiment en temps réel et envoient les messages de journal au Serveur RMT à des fins de traitement et de reporting.

Vous trouverez ci-dessous une liste des fichiers journaux Tableau spécifiques qui sont surveillés.

Tous les chemins des répertoires sont relatifs au répertoire de données de Tableau Server. Par défaut, il se trouve à cet emplacement : `%PROGRAMDATA%\Tableau\Tableau Server\data\tabsvc`

| Répertoire | Nom de fichier |
| --- | --- |
| `logs\backgrounder` | `backgrounder-*.log` |
| `logs\httpd` | `*.log` |
| `logs\vizportal` | `vizportal-*.log` |
| `logs\dataserver` | `dataserver_*.txt` |
| `logs\vizqlserver` | `vizqlserver_*.txt` |