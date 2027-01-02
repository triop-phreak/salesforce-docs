---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: beb68a9a9724bf34e59881edcd649053ed706de1089027b70dfa419b72de62ad
title: "Actualización de un solo servidor: Ejecutar instalación"
collection: tableau
version: next
locale: es-es
portal_url: https://docs.salesforce.com/tableau/next/es-es/server-linux/server-upgrade-baseline-singlenode-setup.md
canonical_url: https://help.tableau.com/v0.0/server-linux/es-es/server-upgrade-baseline-singlenode-setup.htm
source_site: help.tableau.com
content_type: documentation
content_hash: fe9b1a922724012c4483944529121c2ebd3a89bdf9f66d89aadce27000e3d577
description: Run Setup to upgrade a single-node Tableau Server installation.
---
[Saltar al contenido principal](#main-content)

# Actualización de un solo servidor: Ejecutar instalación

## Ejecutar la configuración

Siga estos pasos para actualizar una instalación de un único nodo de Tableau Server.

1. Inicie sesión como usuario con acceso sudo en el equipo que esté actualizando.
2. Vaya al directorio en el que copió el paquete `.rpm` o `.deb` Tableau Server.
3. Utilice el gestor de paquetes para instalar el paquete de Tableau Server.
    
    Debe instalar la nueva versión en la misma ubicación que la versión existente. La ubicación de instalación debe ser la misma en todos los nodos. No lo instale en una ubicación que utilice un enlace simbólico o en un directorio de un volumen del Sistema de archivos en red (NFS).
    
    - En las distribuciones tipo RHEL, incluida CentOS, tiene la opción de instalar Tableau en una ubicación no predeterminada.
        
        - **Ubicación predeterminada**: Para instalar la función en la ubicación predeterminada (`/opt/tableau/tableau_server`), ejecute los siguientes comandos, en los que `<version>` debe tener el formato mayor-menor-mantenimiento (ejemplo: `2025-3-5`):
            
            `sudo yum update`
            
            `sudo yum install tableau-server-<version>.x86_64.rpm`
        - **Ubicación no predeterminada**: para instalar en una ubicación no predeterminada, debe utilizar `rpm -i`. También deberá instalar todos los paquetes dependientes. Consulte la nota siguiente.
            
            Ejecute el comando siguiente:
            
            sudo rpm -i --prefix /preferred/install/path tableau-server.rpm
        
        **Nota:** Cuando utiliza `yum` para instalar Tableau Server, todos los paquetes dependientes se descargan e instalan automáticamente. Este es el método preferido para instalar Tableau. Si desea instalar en una ubicación no predeterminada o su organización no le permite utilizar `yum` y debe realizar la instalación empleando `rpm -i`, también debe instalar todos los paquetes dependientes por separado. Para obtener información acerca de la instalación de paquetes dependientes, consulte [Instalación de Tableau Server en un equipo aislado con Linux](https://help.tableau.com/v0.0/server-linux/es-es/install_air_gapped.htm#InstallAirgap).
    - En Ubuntu, ejecute los siguientes comandos, en los que la `<version>` tiene el formato mayor-menor-mantenimiento (ejemplo: `2019-2-5`):
        
        sudo apt-get update
        sudo apt-get upgrade
        sudo apt-get -y install gdebi-core
        sudo gdebi -n tableau-server-<version>\_amd64.deb
4. Ejecute el script de actualización.
    
    Si Tableau Server no se detiene cuando se ejecuta el script, el script se lo hará saber y le ofrecerá la opción de detener el servidor. También puede detener el servidor antes de ejecutar el script utilizando el comando `tsm stop`. Tableau Server debe detenerse para completar la actualización.
    
    sudo /opt/tableau/tableau\_server/packages/scripts.<version\_code>/upgrade-tsm --accepteula
    
    en la que `<version_code>` es la forma extendida de la nueva versión que quiere instalar, por ejemplo: `scripts.20183.18.1128.2033`
    
    Cuando actualiza, el script se ejecuta utilizando la cuenta con la que ha iniciado sesión. Si se le solicita, introduzca su contraseña. Para obtener más información, consulte [Cambios: qué debe saber antes de actualizar](https://help.tableau.com/v0.0/server-linux/es-es/upgrade_know_before.htm#NoPasswordUpgrade-19-3). Puede especificar un usuario diferente con permisos de administración utilizando la opción `-u` y especificando un usuario con este tipo de permisos en el equipo donde está instalado el nodo inicial. Se le pedirá la contraseña del usuario con permisos de administración.
    
    Para ver todas las opciones del script `upgrade-tsm`, use la opción `-h`. Por ejemplo: 
    
    sudo /opt/tableau/tableau\_server/packages/scripts.<version\_code>/upgrade-tsm -h
5. Cuando se haya completado la actualización, salga de la sesión de terminal y vuelva a iniciar sesión. De esta forma, se asegura de que su sesión utilice la versión actualizada de TSM.
6. Inicie Tableau Server:
    
    `tsm start`

Continuar con [Comprobar la actualización de Tableau Server](https://help.tableau.com/v0.0/server-linux/es-es/server-upgrade-baseline-verify-ug.htm).