---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: cf5c5ccf1f788ac7732ef70015a2d7a1b147cead71a31bf015f6adf6e8144b64
title: Archivos de registro de Tableau Server
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server/rmt-admin-tableau-logs.md
canonical_url: https://help.tableau.com/current/server/es-es/rmt-admin-tableau-logs.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6b7bc2e9e112fc557ac7177ea8196a35639f8ea5dea80794e799d9f26bdd3d5f
description: Understand which Tableau Server log files the RMT Agent monitors.
products:
  - Tableau Advanced Management
---
[Saltar al contenido principal](#main-content)

# Archivos de registro de Tableau Server

Los agentes de Resource Monitoring Tool de Tableau supervisan los archivos de registro de Tableau casi en tiempo real y envían mensajes de registro al servidor de RMT para su procesamiento y de cara a la elaboración de informes.

Abajo se enumeran los archivos de registro de Tableau específicos que se supervisan.

Todas las rutas de directorios son relativas al directorio de datos de Tableau Server. De forma predeterminada se encuentra aquí: `%PROGRAMDATA%\Tableau\Tableau Server\data\tabsvc`

| Directorio | Nombre de archivo |
| --- | --- |
| `logs\backgrounder` | `backgrounder-*.log` |
| `logs\httpd` | `*.log` |
| `logs\vizportal` | `vizportal-*.log` |
| `logs\dataserver` | `dataserver_*.txt` |
| `logs\vizqlserver` | `vizqlserver_*.txt` |