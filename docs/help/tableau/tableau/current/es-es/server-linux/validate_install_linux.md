---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: eed71aa7a543a107f151a66a0c007084bdb4f74a7146be1ba421889bbe6414a7
title: Validar la instalación
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server-linux/validate_install_linux.md
canonical_url: https://help.tableau.com/current/server-linux/es-es/validate_install_linux.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 73f37226fd58ef648c864eab1b233edc70f792e7aac3da8f15edbe900fcfd4d5
description: Validate a Tableau Server installation on Linux using the PostgreSQL driver.
---
[Saltar al contenido principal](#main-content)

# Validar la instalación

Para validar que Tableau Server está instalado y que se ejecuta correctamente, así como para revisar las vistas administrativas integradas, debe instalar el controlador PostgreSQL.

## Requisitos previos

Antes de continuar con el procedimiento de este tema, asegúrese de cumplir los siguientes requisitos previos como se describe en [Instalar y configurar Tableau Server](https://help.tableau.com/current/server-linux/es-es/install_config_top.htm):

- [Instalar e inicializar TSM](https://help.tableau.com/current/server-linux/es-es/setup.htm)
- [Activar y registrar Tableau Server](https://help.tableau.com/current/server-linux/es-es/activate.htm)
- [Configurar los ajustes de nodo iniciales](https://help.tableau.com/current/server-linux/es-es/config_general.htm)
- [Añadir una cuenta de administrador](https://help.tableau.com/current/server-linux/es-es/startup.htm)

## Instalar el controlador PostgreSQL y validar la instalación

Para validar la instalación:

1. Descargue los controladores de PostgreSQL en la página [Descarga de controladores](https://www.tableau.com/es-es/support/drivers).
2. Copie el archivo .jar en esta carpeta (es posible que tenga que crearla manualmente): `/opt/tableau/tableau_driver/jdbc`.
3. Reinicie TSM:
    
    `tsm restart`
4. Para comprobar si los controladores se han instalado, vaya a [Vistas administrativas](https://help.tableau.com/current/server-linux/es-es/adminview.htm) en Tableau Server.