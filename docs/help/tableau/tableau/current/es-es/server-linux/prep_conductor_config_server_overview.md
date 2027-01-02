---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e77ca72a54f0526911b445f60ba8acdd37a4283c55790b0e9ab519dcfc3db577
title: Habilitar y configurar Tableau Prep Conductor en Tableau Server
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server-linux/prep_conductor_config_server_overview.md
canonical_url: https://help.tableau.com/current/server-linux/es-es/prep_conductor_config_server_overview.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5e571094a19b47982d944159d426cb8eb0b3f1ea6e544b65ddf77078f2224320
description: Enable and configure Tableau Prep Conductor on Tableau Server with Data Management.
products:
  - Tableau Prep
  - Tableau Data Management
---
[Saltar al contenido principal](#main-content)

# Habilitar y configurar Tableau Prep Conductor en Tableau Server

_Compatible con Tableau Server versión 2019.1 y posteriores._

La licencia de Tableau Prep Conductor se concede mediante Data Management implementación a implementación, la cual está basada en usuarios o en núcleos. En cada implementación, se incluye una instalación de Tableau Server de producción con licencia e instalaciones de Tableau Server que no sean de producción con licencia y que complementen a la instalación de producción. Para obtener más información sobre la implementación, consulte la [Guía de implementación de Tableau](https://help.tableau.com/current/desktopdeploy/es-es/desktop_deploy_welcome.htm).

Para obtener más información sobre cómo funciona la licencia de Tableau Prep Conductor, consulte [Licencia de Data Management](https://help.tableau.com/current/server-linux/es-es/dm_license.htm).

### Topología del servidor

Cuando se instala Tableau Server y se habilita Tableau Prep Conductor utilizando la clave de producto Data Management, de forma predeterminada el programa de instalación habilita automáticamente Tableau Prep Conductor.

En las instalaciones distribuidas, de forma predeterminada se habilita una instancia de Tableau Prep Conductor en cualquier nodo que tenga instalado un procesador en segundo plano. En el siguiente ejemplo, Tableau Prep Conductor se habilita en los nodos 2 y 3, que cuentan con procesadores en segundo plano habilitados, pero no en los nodos 1, 4 y 5.

![La página Estado de Tableau Server que muestra que Tableau Prep Conductor está habilitado en los nodos 2 y 3, que cuentan con procesadores en segundo plano habilitados, pero no en los nodos 1, 4 y 5.](/tableau/current/es-es/server-linux/es-es/Img/prep_conductor_multinode.png)

A continuación se ofrece una representación visual de este flujo de trabajo:

![Un diagrama de flujo que lo guía a través del proceso de instalación y configuración de un nuevo Tableau Server, así como de la actualización de uno existente.](/tableau/current/es-es/server-linux/es-es/Img/prep_conductor_config_server_workflow.png)

## Siguiente paso:

Instalaciones nuevas de Tableau Server: [Paso 1 (nueva instalación): instalar Tableau Server con Tableau Prep Conductor](https://help.tableau.com/current/server-linux/es-es/prep_conductor_new_install.htm)

Instalaciones existentes de Tableau Server: [Paso 1 (instalación existente): habilitar Tableau Prep Conductor](https://help.tableau.com/current/server-linux/es-es/prep_conductor_add_to_existing_install.htm)

### ¿Quién puede hacer esto?

Los administradores de servidor pueden instalar Tableau Server y habilitar Tableau Prep Conductor.

La configuración en el nivel de servidor pueden realizarla los administradores de Tableau Server, mientras que la configuración en el nivel de sitio pueden realizarla los administradores de Tableau Server y los de sitio.

## Otros artículos de esta sección