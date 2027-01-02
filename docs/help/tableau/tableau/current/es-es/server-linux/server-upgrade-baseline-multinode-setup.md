---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 588deb8e491f20b362a0376d12d7a0d42beef5ef31a2d3c886ee08722ca9cadd
title: "Actualización de varios nodos: Ejecutar instalación"
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server-linux/server-upgrade-baseline-multinode-setup.md
canonical_url: https://help.tableau.com/current/server-linux/es-es/server-upgrade-baseline-multinode-setup.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4e33b719e0380c13895a24db767167ba8d2d5c52268ddf4d8728e377964d0ae0
description: Run Setup on the initial node during a multi-node Tableau Server upgrade.
---
[Saltar al contenido principal](#main-content)

# Actualización de varios nodos: Ejecutar instalación

## Ejecutar la configuración

1. Inicie sesión como usuario con acceso sudo en el nodo inicial del clúster.
2. Vaya al directorio en el que ha copiado el paquete `.rpm` o `.deb` de Tableau Server.
3. Utilice el gestor de paquetes para instalar el paquete de Tableau Server.
    
    Debe instalar la nueva versión en la misma ubicación que la versión existente. La ubicación de instalación debe ser la misma en todos los nodos. No lo instale en una ubicación que utilice un enlace simbólico o en un directorio de un volumen del Sistema de archivos en red (NFS).
    
    - En las distribuciones tipo RHEL, incluida CentOS, tiene la opción de instalar Tableau en una ubicación no predeterminada.
        
        - **Ubicación predeterminada**: Para instalar la función en la ubicación predeterminada (`/opt/tableau/tableau_server`), ejecute los siguientes comandos, en los que `<version>` debe tener el formato mayor-menor-mantenimiento (ejemplo: `2025-3-5`):
            
            `sudo yum update`
            
            `sudo yum install tableau-server-<version>.x86_64.rpm`
        - **Ubicación no predeterminada**: para instalar en una ubicación no predeterminada, debe utilizar `rpm -i`. También deberá instalar todos los paquetes dependientes. Consulte la nota siguiente.
            
            Ejecute el comando siguiente:
            
            sudo rpm -i --prefix /preferred/install/path tableau-server.rpm
        
        **Nota:** Cuando utiliza `yum` para instalar Tableau Server, todos los paquetes dependientes se descargan e instalan automáticamente. Este es el método preferido para instalar Tableau. Si desea instalar en una ubicación no predeterminada o su organización no le permite utilizar `yum` y debe realizar la instalación empleando `rpm -i`, también debe instalar todos los paquetes dependientes por separado. Para obtener información acerca de la instalación de paquetes dependientes, consulte [Instalación de Tableau Server en un equipo aislado con Linux](https://help.tableau.com/current/server-linux/es-es/install_air_gapped.htm#InstallAirgap).
    - En Ubuntu, ejecute los siguientes comandos, en los que la `<version>` tiene el formato mayor-menor-mantenimiento (ejemplo: `2019-2-5`):
        
        sudo apt-get update
        sudo apt-get upgrade
        sudo apt-get -y install gdebi-core
        sudo gdebi -n tableau-server-<version>\_amd64.deb

Continuar con [Actualización de varios nodos: Ejecutar la instalación en cada nodo](https://help.tableau.com/current/server-linux/es-es/server-upgrade-baseline-multinode-setup-add-nodes.htm).