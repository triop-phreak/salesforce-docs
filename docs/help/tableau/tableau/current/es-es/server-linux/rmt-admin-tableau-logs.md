---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b869279f6f43f02797235fb73c269b4e387e463cb9bfa5bd9cc74872b44e5fd9
title: Archivos de registro de Tableau Server
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server-linux/rmt-admin-tableau-logs.md
canonical_url: https://help.tableau.com/current/server-linux/es-es/rmt-admin-tableau-logs.htm
source_site: help.tableau.com
content_type: documentation
content_hash: fc19e3feba32accb6d55993fd9cb7b282fbf96c36e4dad10396e2d7f07470900
description: Understand which Tableau Server log files the RMT Agent monitors.
products:
  - Tableau Advanced Management
---
[Saltar al contenido principal](#main-content)

# Archivos de registro de Tableau Server

Los agentes de Resource Monitoring Tool de Tableau supervisan los archivos de registro de Tableau casi en tiempo real y envían mensajes de registro al servidor de RMT para su procesamiento y de cara a la elaboración de informes.

Abajo se enumeran los archivos de registro de Tableau específicos que se supervisan.

Todas las rutas de directorios son relativas al directorio de datos de Tableau Server. De forma predeterminada se encuentra aquí: `/var/opt/tableau/tabrmt/data/tabsvc`

| Directorio | Nombre de archivo |
| --- | --- |
| `logs\backgrounder` | `backgrounder-*.log` |
| `logs\httpd` | `*.log` |
| `logs\vizportal` | `vizportal-*.log` |
| `logs\dataserver` | `dataserver_*.txt` |
| `logs\vizqlserver` | `vizqlserver_*.txt` |