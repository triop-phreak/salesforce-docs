---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2498aa43e3b9d0c8039b2e1e50685dd90d3bfc969b7e840b0b6081dabd9313fb
title: Descripción general de la actualización de Tableau Server
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server/upgrade.md
canonical_url: https://help.tableau.com/current/server/es-es/upgrade.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f4e7f4c045f5665a7ab4989b8d623b0ccb5d485ce907e59993ce548bc144e4f7
description: Overview of upgrading Tableau Server on Windows.
---
[Saltar al contenido principal](#main-content)

# Descripción general de la actualización de Tableau Server

Los temas de este apartado le ayudan a actualizar una instalación existente de Tableau Server en Windows. Se describen los pasos recomendados de planificación y pruebas antes de realizar la actualización. Se incluye información de prácticas recomendadas y, cuando esté preparado para realizar la actualización, los pasos para actualizar un servidor de un nodo y una instalación distribuida. Siempre que sea posible, indicamos posibles problemas y le ayudamos a evitarlos.

**Nota:** Utilice [Explorador de versiones de Tableau](https://public.tableau.com/shared/Q4WS56RKP?:display_count=n&:origin=viz_share_link) para buscar funciones en Tableau Desktop, Server y Prep, o para ver una lista completa de funcionalidades al comparar su versión actual de Tableau con una posterior.

¿Busca Tableau Server en Linux? Consulte [Actualización de Tableau Server en Linux](https://help.tableau.com/current/server-linux/es-es/upgrade.htm "Abre el tema en una nueva pestaña del navegador").

### Actualización de los sistemas operativos de los equipos

**Importante:** Cualquier actualización de la versión principal del sistema operativo o actualización del kernel del sistema Linux (por ejemplo: de Windows 2019 a Windows 2022) debe realizarse utilizando las pautas Azul/Verde. **No realice una actualización de versión principal directamente en un equipo que ya ejecuta Tableau Server.** Incluso si sigue los pasos a continuación, Tableau Server estará en un estado inestable si se inicia.  
  
**Realizar una actualización de la versión principal del sistema operativo directamente en un equipo que ejecuta Tableau Server hará que la instalación de Tableau Server no sea compatible.**  
  
Para obtener más información sobre las actualizaciones azul/verde, consulte [Usar un enfoque azul/verde para actualizar Tableau Server](https://help.tableau.com/current/server/es-es/server-upgrade-blue-green.htm).

Si está actualizando el sistema operativo del equipo de Tableau Server o de los nodos de un clúster, asegúrese de revisar y seguir las prácticas recomendadas para las actualizaciones. **Las actualizaciones importantes (por ejemplo:** **de Windows 2019 a Windows 2022****) debe realizarse utilizando las pautas Azul/Verde.** Para obtener más información, consulte [Prácticas recomendadas para actualizar su equipo de Tableau Server](https://help.tableau.com/current/server/es-es/upgrade_best_practices_server.htm) y [Usar un enfoque azul/verde para actualizar Tableau Server](https://help.tableau.com/current/server/es-es/server-upgrade-blue-green.htm).

**Importante:** A partir de la versión 2026.3, Tableau Server instala servicios que requieren la extensión pgvector en la base de datos PostgreSQL (repositorio).Esto ya está instalado a partir de Tableau Server la versión 2026.2, pero si utiliza un repositorio externo, es posible que deba instalar y configurar la extensión pgvector por separado.Para obtener más información, consulte [Acerca de Tableau Server y la extensión pgvector en PostgreSQL](https://help.tableau.com/current/server/es-es/server_repository_pgvector.htm).

## Elija la ruta de actualización

### Actualizaciones azul/verde

Las actualizaciones azul/verde son un tipo especial de enfoque de actualización que proporciona un tiempo de inactividad mínimo, pero requiere un equipo de TI experto y recursos para implementarlo. Estos no son apropiados para todas las organizaciones, pero pueden ser la solución de actualización adecuada para aquellos con el conocimiento técnico y el personal apropiado. Para obtener más información, consulte [Usar un enfoque azul/verde para actualizar Tableau Server](https://help.tableau.com/current/server/es-es/server-upgrade-blue-green.htm).

### Actualización en contexto

Para saber cómo actualizar Tableau Server en Windows, consulte [Actualización de Tableau Server (Windows)](https://help.tableau.com/current/server/es-es/sug_plan.htm).

## Otros artículos de esta sección