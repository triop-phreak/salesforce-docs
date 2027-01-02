---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 034ccc4a39976f0d03cbf14bff1884cfb77eb848506e13d4480465622ed536bb
title: "Recursos de desarrollador: API de REST"
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server-linux/prep_conductor_developer_resources.md
canonical_url: https://help.tableau.com/current/server-linux/es-es/prep_conductor_developer_resources.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4c3f75eb96a9410a2e962732d0c0337af67be22b90f562e1127cd35bb8fd1ce8
description: Use Tableau Server REST APIs to automate flow management and integration.
products:
  - Tableau Prep
  - Tableau Data Management
---
[Saltar al contenido principal](#main-content)

# Recursos de desarrollador: API de REST

Utilice las API de REST de Tableau Server para automatizar e integrar sin problemas Tableau en los flujos de trabajo existentes. La API de REST de Tableau Server le permite trabajar mediante programación con su contenido, sus usuarios y sus sitios, y, ahora, con sus flujos. Administre el aprovisionamiento, los permisos y la publicación en Tableau Server o Tableau Cloud mediante HTTP. La API de REST le proporciona acceso a la funcionalidad que hay tras las fuentes de datos, los proyectos, los libros de trabajo, los usuarios de sitios, los sitios y los flujos. Puede usar este acceso para crear aplicaciones personalizadas o para crear scripts de interacción con recursos del servidor.

La API de REST de Tableau admite la siguiente funcionalidad de flujo:

Se han agregado nuevos extremos de flujo para permitir flujos de publicación, programación y descarga, flujos en ejecución a petición, administración de permisos, etc. Para obtener una lista completa de los nuevos extremos de API de REST para flujos, consulte [Métodos de flujo](https://help.tableau.com/current/api/rest_api/en-us/REST/rest_api_ref_flow.htm).

Además, se han actualizado los [extremos existentes](https://help.tableau.com/current/api/rest_api/en-us/REST/rest_api_ref.htm) para admitir funcionalidades de flujo como la creación de nuevos programas para flujos, la creación de nuevos sitios, la actualización de sitios existentes y la administración de permisos predeterminados.

**Nota**: Se necesita una licencia de Data Management cuando se usa la API de REST para ejecutar flujos.