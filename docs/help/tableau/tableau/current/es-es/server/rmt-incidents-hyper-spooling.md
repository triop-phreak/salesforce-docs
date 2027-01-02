---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 94be24c4e45d88dc385f590562f1af30ffc5192ce59a63291b1e0d09f2483af8
title: Incidencias de puesta en cola de Hyper
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server/rmt-incidents-hyper-spooling.md
canonical_url: https://help.tableau.com/current/server/es-es/rmt-incidents-hyper-spooling.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c4b99c67e5f377d40cb86efd47c86ef2927db96c8acdfddb9e1b5cd39ffcb1e9
description: Understand Hyper spooling incidents triggered by low memory in RMT.
products:
  - Tableau Advanced Management
---
[Saltar al contenido principal](#main-content)

# Incidencias de puesta en cola de Hyper

Los incidentes de _puesta en cola de Hyper_ se registrarán como una advertencia cuando las consultas de Hyper se envíen al disco. Por lo general, esto sucede cuando no hay suficiente memoria disponible y el proceso del motor de datos de Tableau Server cambia a cola al escribir temporalmente en el disco. El tema [Motor de datos de Tableau Server](https://help.tableau.com/current/server/es-es/data_engine2_intro.htm) describe esto con más detalle en la sección de uso de memoria.

## ¿Quién puede hacer esto?

Resource Monitoring Tool Administrador o un usuario de Resource Monitoring Tool con rol de **administración del servidor/entorno**.