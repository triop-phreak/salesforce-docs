---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d88a753dcb1ba7efc38c601c8dd725f57d16617c3a8bde9d78daccffa35b7c8f
title: Validar la instalación
collection: tableau
version: next
locale: es-es
portal_url: https://docs.salesforce.com/tableau/next/es-es/server-linux/validate_install_linux.md
canonical_url: https://help.tableau.com/v0.0/server-linux/es-es/validate_install_linux.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8432986f931c8a4ea9ff0adcb255c1868a9643127dfe3770e1d30925f589f5d9
description: Validate a Tableau Server installation on Linux using the PostgreSQL driver.
---
[Saltar al contenido principal](#main-content)

# Validar la instalación

Para validar que Tableau Server está instalado y que se ejecuta correctamente, así como para revisar las vistas administrativas integradas, debe instalar el controlador PostgreSQL.

## Requisitos previos

Antes de continuar con el procedimiento de este tema, asegúrese de cumplir los siguientes requisitos previos como se describe en [Instalar y configurar Tableau Server](https://help.tableau.com/v0.0/server-linux/es-es/install_config_top.htm):

- [Instalar e inicializar TSM](https://help.tableau.com/v0.0/server-linux/es-es/setup.htm)
- [Activar y registrar Tableau Server](https://help.tableau.com/v0.0/server-linux/es-es/activate.htm)
- [Configurar los ajustes de nodo iniciales](https://help.tableau.com/v0.0/server-linux/es-es/config_general.htm)
- [Añadir una cuenta de administrador](https://help.tableau.com/v0.0/server-linux/es-es/startup.htm)

## Instalar el controlador PostgreSQL y validar la instalación

Para validar la instalación:

1. Descargue los controladores de PostgreSQL en la página [Descarga de controladores](https://www.tableau.com/es-es/support/drivers).
2. Copie el archivo .jar en esta carpeta (es posible que tenga que crearla manualmente): `/opt/tableau/tableau_driver/jdbc`.
3. Reinicie TSM:
    
    `tsm restart`
4. Para comprobar si los controladores se han instalado, vaya a [Vistas administrativas](https://help.tableau.com/v0.0/server-linux/es-es/adminview.htm) en Tableau Server.