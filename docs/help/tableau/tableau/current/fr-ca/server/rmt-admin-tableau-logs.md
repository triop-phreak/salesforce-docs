---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2c9d97cd79896dd28c58179297ac978163e1887c7e7c0e629aadbf7d80358c67
title: Fichiers journaux de Tableau Server
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/server/rmt-admin-tableau-logs.md
canonical_url: https://help.tableau.com/current/server/fr-ca/rmt-admin-tableau-logs.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3612c4e5259b1ebe4bfeb10d6269b2d1b375e4bf04653cecbb584439138ff435
description: Understand which Tableau Server log files the RMT Agent monitors.
products:
  - Tableau Advanced Management
---
[Passer au contenu principal](#main-content)

# Fichiers journaux de Tableau Server

Les agents Tableau Resource Monitoring Tool surveillent les fichiers journaux Tableau quasiment en temps réel et envoient les messages de fichiers journaux au Serveur RMT à des fins de traitement et de génération de rapports.

Vous trouverez ci-dessous une liste des fichiers journaux Tableau spécifiques qui sont surveillés.

Tous les chemins des répertoires sont relatifs au répertoire de données de Tableau Server. Par défaut, il se trouve à cet emplacement : `%PROGRAMDATA%\Tableau\Tableau Server\data\tabsvc`

| Répertoire | Nom de fichier |
| --- | --- |
| `logs\backgrounder` | `backgrounder-*.log` |
| `logs\httpd` | `*.log` |
| `logs\vizportal` | `vizportal-*.log` |
| `logs\dataserver` | `dataserver_*.txt` |
| `logs\vizqlserver` | `vizqlserver_*.txt` |