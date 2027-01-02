---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2a30dbc382ad9f42ea46e33c91f5047988d03d81ecd9385f4a384bb661bf783b
title: Borrar las contraseñas de conexión de datos guardadas
collection: tableau
version: next
locale: es-es
portal_url: https://docs.salesforce.com/tableau/next/es-es/server-linux/maintenance_clearpw.md
canonical_url: https://help.tableau.com/v0.0/server-linux/es-es/maintenance_clearpw.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1a348aa51657072b57c74d71b16a5e35a3f9e99de2f4f8b9ba02c5cb6e305df4
description: Clear saved data connection passwords for all Tableau Server users.
---
[Saltar al contenido principal](#main-content)

# Borrar las contraseñas de conexión de datos guardadas

Como administrador de servidor, si permite que los usuarios guarden contraseñas de fuentes de datos, los usuarios del servidor podrán guardar contraseñas de fuentes de datos en varias vistas y navegadores (es decir, que no se le solicitarán sus credenciales cada vez que se conecten a una fuente de datos).

Se pueden restablecer las contraseñas de fuentes de datos de todos los usuarios de Tableau Server. Esto les obligará a iniciar sesión en las fuentes de datos la próxima vez que visiten una vista que requiera autenticación de base de datos. Los usuarios del servidor también pueden borrar las contraseñas guardadas de conexión de datos una a una desde la página [Preferencias de usuario](https://help.tableau.com/current/pro/desktop/es-es/useracct.htm).

### Para borrar las contraseñas guardadas de conexión de datos de todos los usuarios del servidor:

1. En un servidor de un solo sitio, haga clic en Configuración \> General. En un servidor multisitio, seleccione Administrar todos los sitios y luego Configuración > General.
    
    ![Pestaña General de la página de configuración del sitio de Tableau.](/tableau/next/es-es/server-linux/es-es/Img/maintenance1a.png)
2. En Credenciales guardadas, haga clic en Borrar todas las credenciales guardadas.
    
    ![Configuración de credenciales guardadas con el botón para borrar todas las credenciales guardadas resaltado.](/tableau/next/es-es/server-linux/es-es/Img/maintenance5.png)