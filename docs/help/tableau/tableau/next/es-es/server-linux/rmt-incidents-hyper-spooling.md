---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a2484c92a07c3a74f06e065f5341465ef3298fca1c1aeba6de11bbd19dba1eb9
title: Incidencias de puesta en cola de Hyper
collection: tableau
version: next
locale: es-es
portal_url: https://docs.salesforce.com/tableau/next/es-es/server-linux/rmt-incidents-hyper-spooling.md
canonical_url: https://help.tableau.com/v0.0/server-linux/es-es/rmt-incidents-hyper-spooling.htm
source_site: help.tableau.com
content_type: documentation
content_hash: fa3da7a6ddf0ae7bb18f951b4959759ddfbeaf242cf70bee88ee1d56275f61d2
description: Understand Hyper spooling incidents triggered by low memory in RMT.
products:
  - Tableau Advanced Management
---
[Saltar al contenido principal](#main-content)

# Incidencias de puesta en cola de Hyper

Los incidentes de _puesta en cola de Hyper_ se registrarán como una advertencia cuando las consultas de Hyper se envíen al disco. Por lo general, esto sucede cuando no hay suficiente memoria disponible y el proceso del motor de datos de Tableau Server cambia a cola al escribir temporalmente en el disco. El tema [Motor de datos de Tableau Server](https://help.tableau.com/v0.0/server-linux/es-es/data_engine2_intro.htm) describe esto con más detalle en la sección de uso de memoria.

## ¿Quién puede hacer esto?

Resource Monitoring Tool Administrador o un usuario de Resource Monitoring Tool con rol de **administración del servidor/entorno**.