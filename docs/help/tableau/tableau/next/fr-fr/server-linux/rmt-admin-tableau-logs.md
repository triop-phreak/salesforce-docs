---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: cc7119a6dabc0ff5ba0658082b480e89ce40b6916dd876cd77284c6039b6c50a
title: Fichiers journaux Tableau Server
collection: tableau
version: next
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/next/fr-fr/server-linux/rmt-admin-tableau-logs.md
canonical_url: https://help.tableau.com/v0.0/server-linux/fr-fr/rmt-admin-tableau-logs.htm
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