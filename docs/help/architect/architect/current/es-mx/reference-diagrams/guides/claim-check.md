---
schema_version: "1"
llms_txt: https://docs.salesforce.com/architect/llms.txt
id: 88d4999e2c73f0aafbab4d8da4c59ec1c881a412d3ce0c7dc39fdad7df242c5c
title: Comprobación de reclamación
collection: architect
version: current
locale: es-mx
portal_url: https://docs.salesforce.com/architect/current/es-mx/reference-diagrams/guides/claim-check.md
canonical_url: https://architect.salesforce.com/docs/architect/es-mx/reference-diagrams/guide/claim-check.html
source_site: architect.salesforce.com
content_type: documentation
content_hash: 51dcd7adad17cd8f9c1123d8fcdbe03e087a2f8c5f1e4da6442db1fea9affb0f
products:
  - Diagramas de referencia
  - Architect Site Content Repo
---
# Comprobación de reclamación

<img style="border:1px solid #e5e5e5;margin:2rem 0rem" src="https://architect.salesforce.com/ns-assets/reference-architectures/claim-check.webp" alt="Comprobación de reclamación: muestra un evento que se está publicando cuando se modifica un registro. El cuerpo del mensaje del evento se almacena en un almacén de datos separado mientras el encabezado, que contiene una comprobación de reclamación, se pasa a un suscriptor. A continuación, el suscriptor utiliza la comprobación de reclamación para recuperar el cuerpo del mensaje cuando está listo para procesar la información cuando sea necesario.">

## Descripción

Este diagrama muestra el patrón de comprobación de reclamaciones. Este patrón publica y realiza un evento en un bus de eventos cuando se modifica un registro. El cuerpo del mensaje del evento se almacena en un almacén de datos separado mientras que el encabezado, que contiene una comprobación de reclamación, se pasa a un suscriptor. El suscriptor utiliza a continuación la comprobación de reclamación para recuperar el cuerpo del mensaje cuando está listo para procesar la información.

## Vínculos descargables

- [Lucid](https://lucid.app/lucidchart/editNewOrRegister/0699a470-11ca-4291-88d6-a6399142a1ca)
- [Imagen](https://architect.salesforce.com/ns-assets/reference-architectures/claim-check.webp)
