---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3adca9c7e60758b0d7050a59fc571e149e869cf9ca86ee2f4eebad8863d4e44c
title: Iniciar sesión en el área de administración de Tableau Server
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server-linux/sign_in_server_admin.md
canonical_url: https://help.tableau.com/current/server-linux/es-es/sign_in_server_admin.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7e9623d154629e559c2b2f54975057e63f641c020e23b50dc6c3955db90d30f9
description: Sign in to the Tableau Server admin area as a server administrator.
---
[Saltar al contenido principal](#main-content)

# Iniciar sesión en el área de administración de Tableau Server

Como administrador de servidor en Tableau Server, puede acceder a configuración de administración para configurar sitios, usuarios y proyectos y llevar a cabo otras tareas relacionadas con el contenido.

Si desea cambiar ajustes del servidor, como el procesador, el almacenamiento en caché, la autenticación, la implementación distribuida y otra configuraciones relacionadas, consulte [Iniciar sesión en la interfaz de usuario web de Tableau Services Manager](https://help.tableau.com/current/server-linux/es-es/sign_in_tsm.htm).

Si ejecuta Tableau Desktop y quiere iniciar sesión en Tableau Server para publicar contenido y fuentes de datos o acceder a ellos, consulte [Iniciar sesión en Tableau Server en Tableau Desktop](https://help.tableau.com/current/pro/desktop/es-es/sign_in_server.htm).

A continuación, se detalla cómo iniciar sesión en las páginas de administración de Tableau Server:

1. Abra el navegador y escriba la URL del servidor.A continuación le mostramos algunos ejemplos de cómo puede ser la URL:
    
    `http://localhost/` (si está trabajando directamente desde el equipo servidor)
    
    `http://MarketingServer/` (si conoce el nombre del servidor)
    
    `http://10.0.0.2/` (si conoce la dirección IP del servidor)
    
    Si el servidor _no_ usa el puerto 80, deberá incluir el número de puerto correspondiente en la URL, como en estos ejemplos:
    
    `http://localhost:8000/`
    
    `http://MarketingServer:8080/`
    
    `http://10.0.0.2:8888/`
    
    ... donde `8000`, `8080` u `8888` son el puerto que haya configurado.
    
    Tableau Server muestra una de las siguientes páginas dependiendo de si se han configurado [grupos de identidad](https://help.tableau.com/current/server-linux/es-es/identity_pools.htm):
    
    - Cuando no se ha configurado ningún grupo de identidad, se muestra una página donde puede indicar un nombre de usuario y contraseña.
        
        ![La pantalla de inicio de sesión de Tableau con campos para nombre de usuario y contraseña.](/tableau/current/es-es/server-linux/es-es/Img/idpools_no_landing_page.png)
    
    - Cuando los grupos de identidades están configurados, la página de destino de Tableau Server con opciones de inicio de sesión principales (grupo inicial (TSM configurado)) y secundarias (grupos de identidades).
        
        ![La página de inicio de sesión de Tableau con opciones separadas para que los contratistas generales y consultores inicien sesión.](/tableau/current/es-es/server-linux/es-es/Img/idpools_landing_page.png)
2. Escriba las credenciales de administrador del servidor que creó al terminar de instalar Tableau Server.
    
    Se le dirigirá a la página principal del sitio Predeterminado y estará preparado para crear usuarios y sitios y administrar contenido.

## Restablecer la cuenta y la contraseña del administrador del servidor

Si ha perdido la contraseña de la cuenta de administrador del servidor inicial, ejecute los siguientes comandos:

1. [tsm reset](https://help.tableau.com/current/server-linux/es-es/cli_reset_tsm.htm).
2. `tabcmd initialuser`.Consulte [initialuser](https://help.tableau.com/current/server-linux/es-es/tabcmd_cmd.htm#initialu).

## Otros artículos de esta sección