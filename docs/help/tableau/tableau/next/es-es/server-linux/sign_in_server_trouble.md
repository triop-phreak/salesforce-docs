---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9b908a3d81938d0c7ba9887276c849726d7965ca27a9f2fd745361b22dfffbca
title: Solucionar problemas de inicio de sesión del servidor
collection: tableau
version: next
locale: es-es
portal_url: https://docs.salesforce.com/tableau/next/es-es/server-linux/sign_in_server_trouble.md
canonical_url: https://help.tableau.com/v0.0/server-linux/es-es/sign_in_server_trouble.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d1c9b890663f99daf0e1e3b12decb0582b2ed9328e40824ccbacc4264a0db423
description: Troubleshoot sign-in problems for TSM and Tableau Server.
---
[Saltar al contenido principal](#main-content)

# Solucionar problemas de inicio de sesión del servidor

Hay varias opciones de inicio de sesión distintas entre Tableau Services Manager (TSM) y Tableau Server.

- **TSM**: si no puede iniciar sesión en TSM, asegúrese de que está usando las credenciales de un usuario con derechos de administración en el equipo donde está instalado TSM. El usuario puede ser también administrador de Tableau Server o no. Esta instrucción se aplica con independencia de que inicie sesión en la interfaz de usuario web o la CLI. Para obtener más información, consulte [Iniciar sesión en la interfaz de usuario web de Tableau Services Manager](https://help.tableau.com/v0.0/server-linux/es-es/sign_in_tsm.htm).
- **Tableau Server:**
    
    - Administradores: si va a iniciar sesión en Tableau Server como administrador, debe usar las credenciales de un usuario con el rol de administrador en Tableau Server. El administrador inicial se crea al instalar Tableau por primera vez, pero se pueden añadir otros usuarios como administradores una vez que se haya instalado Tableau y esté en ejecución. Para obtener más información, consulte [Iniciar sesión en el área de administración de Tableau Server](https://help.tableau.com/v0.0/server-linux/es-es/sign_in_server_admin.htm).
    - Usuarios no administradores: si va a iniciar sesión en Tableau Server como administrador, debe usar las credenciales de un usuario que se haya añadido a Tableau Server. Para obtener más información, consulte [Iniciar sesión en Tableau Server o Tableau Cloud](https://help.tableau.com/current/pro/desktop/es-es/sign_in_server.htm).
        
        **Nota:** Si usuarios con credenciales válidas no consiguen iniciar sesión en Tableau Server, compruebe que no haya añadido un nodo sin aplicar los cambios pendientes. Si tiene un nuevo nodo pendiente, cabe la posibilidad de que no se pueda iniciar sesión en Tableau Server.

## Situaciones de solución de problemas