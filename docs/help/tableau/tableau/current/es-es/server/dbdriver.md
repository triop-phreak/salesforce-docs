---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1a154d37581f35d67de04a65aa9f75af0f7e0b4c014479754624b161a0ae3cc3
title: Controladores de bases de datos
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server/dbdriver.md
canonical_url: https://help.tableau.com/current/server/es-es/dbdriver.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1e3118648020ef73c8a0e39c282b7451e85b4f86d9d6f4966214135150dc1f9b
description: Install database drivers required for Tableau Server connectors, including in multi-node setups.
---
[Saltar al contenido principal](#main-content)

# Controladores de bases de datos

Los conectores de Tableau precisan un controlador para comunicarse con la base de datos. Antes de poder conectarse a fuentes de datos desde Tableau Server, debe instalar los controladores de las fuentes de datos con las que se quiera conectar. Puede encontrar enlaces a los controladores e instrucciones de instalación para todos los conectores admitidos en la [página Descarga de controladores](https://www.tableau.com/es-es/support/drivers).

**Importante:** A partir de la versión 2023.1.0, debe instalar el controlador PostgreSQL si desea utilizar las [vistas administrativas](https://help.tableau.com/current/server/es-es/adminview.htm) integradas. Puede encontrar esto en la [Página de descarga del controlador](https://www.tableau.com/es-es/support/drivers).

## Instalación de controladores en un servidor de varios nodos

Tiene que instalar los controladores de las fuentes de datos en el nodo inicial de un clúster de Tableau Server. Si instala Tableau Server en varios nodos, también debe instalar los controladores en todos los nodos que ejecuten cualquiera de estos procesos:

- Servidor de aplicaciones (Vizportal)
- Procesador en segundo plano
- Servidor de datos
- VizQL Server

## Detener el servidor antes de actualizar los controladores

Al actualizar un controlador, se recomienda detener Tableau Server antes de instalar la nueva versión del controlador y desinstalar la antigua. Puede que esto no sea necesario para todos los controladores, pero al detener el servidor se garantiza que todas las conexiones usen el controlador actualizado sin conflictos.