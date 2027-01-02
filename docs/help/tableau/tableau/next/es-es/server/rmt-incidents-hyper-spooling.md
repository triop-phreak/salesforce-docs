---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c9588dfe66e66b631dafb83bdb498d3f40e8fe391110a47c4f187cc956b2bdbd
title: Incidencias de puesta en cola de Hyper
collection: tableau
version: next
locale: es-es
portal_url: https://docs.salesforce.com/tableau/next/es-es/server/rmt-incidents-hyper-spooling.md
canonical_url: https://help.tableau.com/v0.0/server/es-es/rmt-incidents-hyper-spooling.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d85c03668eb9f5cced46205381a4b9d6d44480778f66f22c8808145f71f79ec1
description: Understand Hyper spooling incidents triggered by low memory in RMT.
products:
  - Tableau Advanced Management
---
[Saltar al contenido principal](#main-content)

# Incidencias de puesta en cola de Hyper

Los incidentes de _puesta en cola de Hyper_ se registrarán como una advertencia cuando las consultas de Hyper se envíen al disco. Por lo general, esto sucede cuando no hay suficiente memoria disponible y el proceso del motor de datos de Tableau Server cambia a cola al escribir temporalmente en el disco. El tema [Motor de datos de Tableau Server](https://help.tableau.com/v0.0/server/es-es/data_engine2_intro.htm) describe esto con más detalle en la sección de uso de memoria.

## ¿Quién puede hacer esto?

Resource Monitoring Tool Administrador o un usuario de Resource Monitoring Tool con rol de **administración del servidor/entorno**.