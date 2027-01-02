---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0fac520ac140fa65a08c649dc6a239848e3b80edeed2e80f1d1c23d5544293f9
title: Incidencias de puesta en cola de Hyper
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server-linux/rmt-incidents-hyper-spooling.md
canonical_url: https://help.tableau.com/current/server-linux/es-es/rmt-incidents-hyper-spooling.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 744e265cac71f94141723a98dd587d3f55cc41060ed4110ee734955516896a28
description: Understand Hyper spooling incidents triggered by low memory in RMT.
products:
  - Tableau Advanced Management
---
[Saltar al contenido principal](#main-content)

# Incidencias de puesta en cola de Hyper

Los incidentes de _puesta en cola de Hyper_ se registrarán como una advertencia cuando las consultas de Hyper se envíen al disco. Por lo general, esto sucede cuando no hay suficiente memoria disponible y el proceso del motor de datos de Tableau Server cambia a cola al escribir temporalmente en el disco. El tema [Motor de datos de Tableau Server](https://help.tableau.com/current/server-linux/es-es/data_engine2_intro.htm) describe esto con más detalle en la sección de uso de memoria.

## ¿Quién puede hacer esto?

Resource Monitoring Tool Administrador o un usuario de Resource Monitoring Tool con rol de **administración del servidor/entorno**.