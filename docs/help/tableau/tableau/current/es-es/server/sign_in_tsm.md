---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 04f9c086050753780d7f4f545ba66e0038164b02132db09a8dcc15aa97f6e751
title: Iniciar sesión en la interfaz de usuario web de Tableau Services Manager
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server/sign_in_tsm.md
canonical_url: https://help.tableau.com/current/server/es-es/sign_in_tsm.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 67bdf7595e8df1ff6299b3d92809121efe1246ad1e081ee0417686f4002e3b72
description: Sign in to the Tableau Services Manager (TSM) web UI.
---
[Saltar al contenido principal](#main-content)

# Iniciar sesión en la interfaz de usuario web de Tableau Services Manager

En este tema se explica cómo iniciar sesión en la interfaz de usuario web de Tableau Services Manager (TSM). Las páginas web de TSM se utilizan para configurar ajustes de Tableau Server, como la autenticación de usuario, los procesos de servidor, el almacenamiento en caché y otros ajustes relacionados con el servidor. También puede configurar TSM desde un shell de línea de comandos. Consulte [Referencia de la línea de comandos de tsm](https://help.tableau.com/current/server/es-es/tsm.htm).

> [!IMPORTANT]
> 
> **Importante:** Iniciar sesión en TSM _no_ es lo mismo que iniciar sesión en Tableau Server. TSM se utiliza para configurar el servidor y requiere una cuenta con privilegios administrativos en el equipo que ejecuta TSM. Dependiendo de cómo esté organizada su empresa, el administrador de TSM puede ser un usuario que no tenga una cuenta de servidor de Tableau. Un administrador de Tableau Server tiene acceso a páginas administrativas para crear y editar sitios, usuarios y productos, y para realizar otras tareas relacionadas con el contenido. Para obtener información sobre cómo iniciar sesión en Tableau Server como administrador de Tableau Server, consulte [Iniciar sesión en el área de administración de Tableau Server](https://help.tableau.com/current/server/es-es/sign_in_server_admin.htm).

Si ejecuta Tableau Desktop y quiere iniciar sesión en Tableau Server para publicar contenido y fuentes de datos o acceder a ellos, consulte [Iniciar sesión en Tableau Server o Tableau Online en Desktop](https://help.tableau.com/current/pro/desktop/es-es/sign_in_server.htm).

## Requisitos

- La cuenta que utilice para iniciar sesión en TSM debe estar autorizada para hacer cambios en equipo local en el que esté instalado Tableau Server.
    
    De forma predeterminada, la cuenta que utilice para iniciar sesión en TSM debe ser miembro del grupo Administradores en el equipo con Windows donde esté instalado Tableau Server. Como alternativa, puede especificar un grupo de Windows para la administración de TSM. Consulte [Configurar un grupo de administración de TSM personalizado](https://help.tableau.com/current/server/es-es/security_tsm_admin_group.htm).
- Si ejecuta una implementación distribuida de Tableau Server, escriba el nombre de host o la dirección IP del equipo que ejecuta el nodo inicial. Las credenciales que indique deben tener acceso de administrador al equipo que ejecute el nodo inicial, tal como se explica arriba.
- Especifique un protocolo HTTPS en la URL del servidor. Tableau Server instala un certificado autofirmado como parte del proceso de instalación. Por lo tanto, debe especificarse el protocolo como `https`. Para obtener más información sobre el certificado autofirmado y la confianza de certificados de conexiones TSM, consulte [Conectar clientes de TSM](https://help.tableau.com/current/server/es-es/tsm_overview.htm#Connecti).
- Especifique el puerto para la interfaz de usuario web de TSM (`8850`) en la URL.
- Si está ejecutando un cortafuegos local, abra el puerto 8850.
- Debe especificar el nombre de host o la dirección IP del equipo que ejecuta TSM. Si ha configurado una solución de equilibrio de carga o de proxy delante de Tableau Server, no especifique el equilibrador de carga o la dirección de proxy.
- Como práctica recomendada de seguridad, no exponga el puerto TSM (de manera predeterminada, `8850`) a Internet.

## Iniciar sesión en la interfaz de usuario web de TSM

1. Abra un navegador, introduzca la URL de Tableau Server y añada el puerto de la interfaz web de usuario de TSM dedicado.
    
    A continuación le mostramos algunos ejemplos de cómo puede ser la URL:
    
    `https://localhost:8850/` (si está trabajando directamente desde el equipo servidor)
    
    `https://MarketingServer:8850/` (si conoce el nombre del servidor)
    
    `https://10.0.0.2:8850/` (si conoce la dirección IP del servidor)
2. En la página de inicio de sesión que aparezca, introduzca el nombre de usuario y la contraseña del administrador.
    
    **Nota**: Tableau Server crea y configura un certificado autofirmado durante el proceso de instalación. Este certificado se utiliza para cifrar el tráfico a la interfaz de usuario web de TSM. Como se trata de un certificado autofirmado, su navegador no confiará en él de forma predeterminada, Si ha iniciado sesión en la interfaz de usuario web de TSM desde un equipo remoto (es decir, uno no perteneciente al clúster de Tableau Server), su navegador mostrará una advertencia sobre la confianza en el certificado antes de permitir la conexión.
    
    ![página de inicio de sesión para Tableau Services Manager. Requiere una cuenta con derechos de administración locales](/tableau/current/es-es/server/es-es/Img/login-tsm-gui.png)