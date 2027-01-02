---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: eb9ecf725a82e8fce567851d0cbfce1f2a67dc0d161597df95553d7efaa5bcca
title: "Actualización de varios nodos: Ejecutar el script de actualización"
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server-linux/server-upgrade-baseline-multinode-run-script.md
canonical_url: https://help.tableau.com/current/server-linux/es-es/server-upgrade-baseline-multinode-run-script.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0c37fa72040a5d905563d301e1410260e7a3d289e2969fc44d8f99949bb0f05d
description: Run the upgrade script during a multi-node Tableau Server upgrade.
---
[Saltar al contenido principal](#main-content)

# Actualización de varios nodos: Ejecutar el script de actualización

**Nota importante:** Para los entornos que usan la autenticación de Active Directory, la cuenta que ejecuta el script de actualización debe ser un usuario de dominio. Este usuario también debe ser miembro del grupo de administradores locales en el nodo inicial. Ejecutar el script con una cuenta local que no forma parte del dominio produce un error de comunicación de Active Directory.

## Ejecutar el script de actualización

1. Una vez que haya instalado la nueva versión _en cada nodo del clúster_, ejecute el script de actualización en el nodo inicial.
    
    Si Tableau Server no se detiene cuando se ejecuta el script, el script se lo hará saber y le ofrecerá la opción de detener el servidor. También puede detener el servidor antes de ejecutar el script utilizando el comando `tsm stop`. Tableau Server debe detenerse para completar la actualización.
    
    Las opciones que debe incluir dependen de la versión a la que esté actualizando:
    
    - Versión 2019.3 o posterior:
        
        `sudo` `/opt/tableau/tableau_server/packages/scripts.<version_code>/``upgrade-tsm --accepteula`
        
        en la que `<version_code>` es la forma extendida de la nueva versión que quiere instalar, por ejemplo: `scripts.20183.18.1128.2033`
        
        A partir de la versión 2019.3.0, cuando actualice desde 2019.2.x o una versión posterior, el script se ejecutará utilizando la cuenta con la que haya iniciado sesión. Si se le solicita, introduzca su contraseña. Para obtener más información, consulte [Cambios: qué debe saber antes de actualizar](https://help.tableau.com/current/server-linux/es-es/upgrade_know_before.htm#NoPasswordUpgrade-19-3). Puede especificar un usuario diferente con permisos de administración utilizando la opción `-u` y especificando un usuario con este tipo de permisos en el equipo donde está instalado el nodo inicial. Se le pedirá la contraseña del usuario con permisos de administración.
    - De la versión 2018.1 a la versión 2019.2.x:
        
        `sudo` `/opt/tableau/tableau_server/packages/scripts.<version_code>/``upgrade-tsm -u <system_admin> --accepteula`
        
        En la que `<version_code>` es la forma extendida de la nueva versión que quiere instalar, por ejemplo: `scripts.20183.18.1128.2033` y <`system_admin`\> corresponden a un usuario con permisos de administración en el equipo en el que está instalado el nodo inicial. Se le pedirá la contraseña del usuario con permisos de administración.
        
        La opción `-u` se añadió en la versión 2018.1. Para obtener más información, consulte [Cambios: qué debe saber antes de actualizar](https://help.tableau.com/current/server-linux/es-es/upgrade_know_before.htm#2018-1-upgrade-tsm).
    
    Para ver todas las opciones del script `upgrade-tsm`, use la opción `-h`. Por ejemplo: 
    
    `sudo` `/opt/tableau/tableau_server/packages/scripts.<version_code>/``upgrade-tsm -h`
2. Cuando se haya completado la actualización, salga de la sesión de terminal y vuelva a iniciar sesión. De esta forma, se asegura de que su sesión utilice la versión actualizada de TSM.
3. Inicie Tableau Server:
    
    `tsm start`

Continuar con [Comprobar la actualización de Tableau Server](https://help.tableau.com/current/server-linux/es-es/server-upgrade-baseline-verify-ug.htm).