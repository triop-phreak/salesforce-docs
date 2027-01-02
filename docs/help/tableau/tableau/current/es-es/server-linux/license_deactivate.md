---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 02a7b5cc7e2f8ddd244ecc7ba5f6e7fda255dba76af47188053c63c729994ee2
title: Desactivar clave de producto
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server-linux/license_deactivate.md
canonical_url: https://help.tableau.com/current/server-linux/es-es/license_deactivate.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 98128b3f1558f951ce98d5bc6a4de98ab9a80b7e432fc340d0850e3f9c28ebc7
description: Deactivate a Tableau Server product key when needed.
---
[Saltar al contenido principal](#main-content)

# Desactivar clave de producto

Hay algunos casos en los que deberá desactivar una clave de producto:

- Cambio de una configuración de hardware
- Cambio de las claves de producto
- Mover una clave de producto a una nueva instalación

## Antes de empezar

Compruebe que ha eliminado las claves de producto adecuadas. Usted puede ver los detalles de la licencia ejecutando el comando [tsm licenses list](https://help.tableau.com/current/server-linux/es-es/cli_licenses_tsm.htm#TSMLicenseList) en la CLI.

1. Abra TSM en un navegador:
    
    https://<tsm-computer-name>:8850
2. Haga clic en **Configuración** y Licencias.
    
    ![Ventana de licencia que muestra una licencia que expirará pronto.](/tableau/current/es-es/server-linux/es-es/Img/license_deactivate.png)
3. Seleccione la clave de producto que desea desactivar y, a continuación, haga clic en Desactivar licencia.
4. Después de desactivar la clave, reinicie Tableau Server.
    
    **Nota:** Si no hay otras claves de producto activadas antes de reiniciar, Tableau Server no se reiniciará en un estado utilizable. Si eso sucede, no podrá utilizar Tableau Server hasta que active una nueva clave de producto en TSM.

1. Abra un símbolo del sistema como administrador en el nodo inicial (nodo en el que TSM está instalado).
2. Ejecute los comandos siguientes:
    
    `tsm licenses deactivate --license-key <product-key>`
    
    `tsm restart`