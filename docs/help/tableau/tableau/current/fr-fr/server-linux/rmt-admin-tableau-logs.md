---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 11aab46bdc3050068f9290cfa8a398a61b81d07316c23a4423fe3fdd0f0e35ff
title: Fichiers journaux Tableau Server
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/server-linux/rmt-admin-tableau-logs.md
canonical_url: https://help.tableau.com/current/server-linux/fr-fr/rmt-admin-tableau-logs.htm
source_site: help.tableau.com
content_type: documentation
content_hash: cf2d39da268198cfaa1c3724687390e8bda771ea7bc907dba1d0b5d6d81f7805
description: Understand which Tableau Server log files the RMT Agent monitors.
products:
  - Tableau Advanced Management
---
[Passer au contenu principal](#main-content)

# Fichiers journaux Tableau Server

Les agents Tableau Resource Monitoring Tool surveillent les fichiers journaux Tableau quasiment en temps réel et envoient les messages de journal au Serveur RMT à des fins de traitement et de reporting.

Vous trouverez ci-dessous une liste des fichiers journaux Tableau spécifiques qui sont surveillés.

Tous les chemins des répertoires sont relatifs au répertoire de données de Tableau Server. Par défaut, il se trouve à cet emplacement : `/var/opt/tableau/tabrmt/data/tabsvc`

| Répertoire | Nom de fichier |
| --- | --- |
| `logs\backgrounder` | `backgrounder-*.log` |
| `logs\httpd` | `*.log` |
| `logs\vizportal` | `vizportal-*.log` |
| `logs\dataserver` | `dataserver_*.txt` |
| `logs\vizqlserver` | `vizqlserver_*.txt` |