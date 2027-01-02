---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 653b880bae2d9d96ff0a09e350a9ed78f83e1cbeeb3286aed6e3814b4bf382b9
title: Fichiers journaux de Tableau Server
collection: tableau
version: next
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/next/fr-ca/server-linux/rmt-admin-tableau-logs.md
canonical_url: https://help.tableau.com/v0.0/server-linux/fr-ca/rmt-admin-tableau-logs.htm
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