---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 093547d6acab0738141537d2acc975ec018b0e194a148773b513af8234220596
title: Fichiers journaux de Tableau Server
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/server-linux/rmt-admin-tableau-logs.md
canonical_url: https://help.tableau.com/current/server-linux/fr-ca/rmt-admin-tableau-logs.htm
source_site: help.tableau.com
content_type: documentation
content_hash: de90a7631931816129661b03dea5ecd17f0d69b8671fa8d7e861173a7c15a10c
description: Understand which Tableau Server log files the RMT Agent monitors.
products:
  - Tableau Advanced Management
---
[Passer au contenu principal](#main-content)

# Fichiers journaux de Tableau Server

Les agents Tableau Resource Monitoring Tool surveillent les fichiers journaux Tableau quasiment en temps réel et envoient les messages de fichiers journaux au Serveur RMT à des fins de traitement et de génération de rapports.

Vous trouverez ci-dessous une liste des fichiers journaux Tableau spécifiques qui sont surveillés.

Tous les chemins des répertoires sont relatifs au répertoire de données de Tableau Server. Par défaut, il se trouve à cet emplacement : `/var/opt/tableau/tabrmt/data/tabsvc`

| Répertoire | Nom de fichier |
| --- | --- |
| `logs\backgrounder` | `backgrounder-*.log` |
| `logs\httpd` | `*.log` |
| `logs\vizportal` | `vizportal-*.log` |
| `logs\dataserver` | `dataserver_*.txt` |
| `logs\vizqlserver` | `vizqlserver_*.txt` |