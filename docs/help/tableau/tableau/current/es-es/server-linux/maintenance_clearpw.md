---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4aad8a3b01dc70f6e47ff6c253668e2982b14b35a4ee130d51a5d6219c45f271
title: Borrar las contraseñas de conexión de datos guardadas
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server-linux/maintenance_clearpw.md
canonical_url: https://help.tableau.com/current/server-linux/es-es/maintenance_clearpw.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2274e87b5d5c58e54553d8f0c21a1be48b20a1fa95d5c3a56fc8287a5b45d0d7
description: Clear saved data connection passwords for all Tableau Server users.
---
[Saltar al contenido principal](#main-content)

# Borrar las contraseñas de conexión de datos guardadas

Como administrador de servidor, si permite que los usuarios guarden contraseñas de fuentes de datos, los usuarios del servidor podrán guardar contraseñas de fuentes de datos en varias vistas y navegadores (es decir, que no se le solicitarán sus credenciales cada vez que se conecten a una fuente de datos).

Se pueden restablecer las contraseñas de fuentes de datos de todos los usuarios de Tableau Server. Esto les obligará a iniciar sesión en las fuentes de datos la próxima vez que visiten una vista que requiera autenticación de base de datos. Los usuarios del servidor también pueden borrar las contraseñas guardadas de conexión de datos una a una desde la página [Preferencias de usuario](https://help.tableau.com/current/pro/desktop/es-es/useracct.htm).

### Para borrar las contraseñas guardadas de conexión de datos de todos los usuarios del servidor:

1. En un servidor de un solo sitio, haga clic en Configuración \> General. En un servidor multisitio, seleccione Administrar todos los sitios y luego Configuración > General.
    
    ![Pestaña General de la página de configuración del sitio de Tableau.](/tableau/current/es-es/server-linux/es-es/Img/maintenance1a.png)
2. En Credenciales guardadas, haga clic en Borrar todas las credenciales guardadas.
    
    ![Configuración de credenciales guardadas con el botón para borrar todas las credenciales guardadas resaltado.](/tableau/current/es-es/server-linux/es-es/Img/maintenance5.png)