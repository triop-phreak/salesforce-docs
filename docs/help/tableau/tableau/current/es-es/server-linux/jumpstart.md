---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 09d9db755f0b42dd9ce030e7666f655bb9fc0c22abe111df8d349ea3d134d957
title: Instalación inicial
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server-linux/jumpstart.md
canonical_url: https://help.tableau.com/current/server-linux/es-es/jumpstart.htm
source_site: help.tableau.com
content_type: documentation
content_hash: eb903f75b1df5368639a9df9448818933b15046696fec443d3779e757da86edd
description: Perform a basic, quick-start installation of Tableau Server.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Saltar al contenido principal](#main-content)

# Instalación inicial

En este tema se indican todos los pasos necesarios para realizar una instalación básica que permita comenzar a usar Tableau Server rápidamente con la línea de comandos. El objetivo de la configuración que aquí se describe es instalar Tableau Server de la forma más rápida y sencilla en un equipo con CentOS o una distribución Ubuntu de Linux admitida. Utilice este procedimiento a modo de práctica, para probar la instalación, la administración y la experiencia de usuario de Tableau Server antes de la implementación real del servidor.

**Importante:** No utilice este procedimiento como un recurso independiente para implementar Tableau Server en un entorno de producción. Para implementar Tableau Server en un entorno de producción, consulte el contenido de [Instalar y configurar Tableau Server](https://help.tableau.com/current/server-linux/es-es/install_config_top.htm).

Los procedimientos de este tema sirven para instalar una instancia de Tableau Server para Linux con las siguientes características:

- Sistema operativo: se admite la distribución Linux de tipo RHEL o Ubuntu. (A partir de julio de 2022, Tableau ya no es compatible con las distribuciones de Debian. Para obtener más información, consulte [esta publicación de la Comunidad de Tableau](https://community.tableau.com/s/news/a0A4T0000011xDOUAY/debian-end-of-life).
- Almacén de identidades: autenticación local
- Puerto de la puerta de enlace: 80
- Cuenta de administrador de Tableau Server: admin

## Antes de empezar

Revise el tema, [Antes de instalar…](https://help.tableau.com/current/server-linux/es-es/requ.htm). En el procedimiento mostrado a continuación se presupone que se ha instalado Linux en un hardware compatible y de acuerdo con los requisitos de entorno que se especifican en el tema correspondiente.

Tenga en cuenta que el equipo en el que se realice la instalación debe cumplir los requisitos mínimos de hardware que se indican en [Recomendaciones y requisitos de hardware mínimos para Tableau Server](https://help.tableau.com/current/server-linux/es-es/server_hardware_min.htm). El programa de configuración no instalará Tableau Server en sistemas que no cumplan los requisitos mínimos de hardware.

## Paso 1: instalar el paquete de Tableau Server e iniciar Tableau Services Manager

Instale Tableau Server con el administrador del paquete de su distribución; a continuación, ejecute un script para inicializar Tableau Services Manager (TSM). Tableau Services Manager es el conjunto de herramientas de administración que se utiliza para instalar, configurar y administrar los servicios de Tableau.

El script de inicialización se incluye junto con el paquete instalado. Para obtener más información, consulte [Instalar e inicializar TSM](https://help.tableau.com/current/server-linux/es-es/setup.htm).

1. Inicie sesión con un usuario que tenga acceso `sudo` en el equipo donde quiere instalar Tableau Server.
2. Vaya al directorio donde copió el paquete de instalación de Tableau Server.
3. Utilice el gestor de paquetes para instalar el paquete de Tableau Server.
    
    No lo instale en una ubicación que utilice un enlace simbólico o en un directorio de un volumen del Sistema de archivos en red (NFS).
    
    - En distribuciones de tipo RHEL, como CentOS, ejecute los siguientes comandos, en los que `<version>` tiene el formato mayor-menor-mantenimiento (ejemplo: `2019-2-5`):
        
        `sudo yum update`
        
        `sudo yum install tableau-server-<version>.x86_64.rpm`
        
        **Nota:** Cuando utiliza `yum` para instalar Tableau Server, todos los paquetes dependientes se descargan e instalan automáticamente. Este es el método preferido para instalar Tableau. Si su organización no le permite utilizar `yum` y debe realizar la instalación empleando `rpm -i`, debe también instalar todos los paquetes dependientes por separado.
    - En Ubuntu, ejecute los siguientes comandos, en los que la `<version>` tiene el formato mayor-menor-mantenimiento (ejemplo: `2019-2-5`):
        
        sudo apt-get update
        sudo apt-get upgrade
        sudo apt-get -y install gdebi-core
        sudo gdebi -n tableau-server-<version>\_amd64.deb
4. Vaya al directorio `scripts`:
    
    cd /opt/tableau/tableau\_server/packages/scripts.<version\_code>/
    
    : actualiza la configuración del entorno.
5. Ejecute el siguiente script para iniciar TSM:
    
    `sudo ./initialize-tsm --accepteula`
6. Una vez finalizada la inicialización, cierre la sesión de terminal:
    
    `exit` o `logout`

## Paso 2: activar y registrar Tableau Server

Antes de que pueda configurar Tableau Server, debe activar una licencia y un registro. Para obtener más información, consulte [Activar y registrar Tableau Server](https://help.tableau.com/current/server-linux/es-es/activate.htm).

1. Abra una sesión de Bash e inicie sesión con la misma cuenta que usó antes para ejecutar `initialize-tsm`.
2. Active la licencia de Tableau Server. Ejecute el comando siguiente:
    
    `[tsm licenses](https://help.tableau.com/current/server-linux/es-es/cli_licenses_tsm.htm) activate -k <license_key>`
3. Registre Tableau Server. Genere una plantilla que pueda editar ejecutando el siguiente comando:
    
    `[tsm register](https://help.tableau.com/current/server-linux/es-es/cli_register_tsm.htm) --template > /path/to/registration_file.json`
4. Abra un programa de edición de texto, rellene el archivo de registro, guárdelo y, a continuación, páselo con el siguiente comando:
    
    `[tsm register](https://help.tableau.com/current/server-linux/es-es/cli_register_tsm.htm) --file /path/to/registration_file.json`

## Paso 3: configurar el almacén de identidades local

Debe configurar los ajustes de almacén de identidades. Este procedimiento simplifica el ajuste de instalación del almacén de identidades en autenticación local. Los ejemplos de libro de trabajo se instalan de forma predeterminada. Para más información sobre la personalización de estos valores predeterminados, consulte [Configurar los ajustes de nodo iniciales](https://help.tableau.com/current/server-linux/es-es/config_general.htm).

- Pase el archivo de configuración con el siguiente comando:
    
    ``[tsm settings](https://help.tableau.com/current/server-linux/es-es/cli_settings_tsm.htm) import -f `/opt/tableau/tableau_server/packages/scripts.<version_code>/`config.json``

## Paso 4: finalizar la instalación

Los últimos pasos de la instalación consisten en aplicar los cambios, arrancar y e iniciar el TSM, y crear la cuenta de administración. En [Configurar los ajustes de nodo iniciales](https://help.tableau.com/current/server-linux/es-es/config_general.htm) encontrará más información acerca de estos pasos.

1. Aplique las configuraciones efectuadas en los pasos anteriores. Ejecute el comando siguiente:

`[tsm pending-changes](https://help.tableau.com/current/server-linux/es-es/cli_pending-changes.htm) apply`

3. Arranque e inicie Tableau Server. Ejecute el comando siguiente:

`[tsm initialize](https://help.tableau.com/current/server-linux/es-es/cli_initialize_tsm.htm) --start-server --request-timeout 1800`

5. Cree la cuenta de administrador de Tableau Server. Ejecute el comando siguiente:
    
    `tabcmd [initialuser](https://help.tableau.com/current/server-linux/es-es/tabcmd_cmd.htm#initialu) --server 'localhost:80' --username 'admin' --password '<password>'`
    
    Donde `'<password>'` es una contraseña segura. Escriba la contraseña y los otros argumentos entre comillas simples.

Utilice la cuenta `admin` que ha creado para acceder a las páginas web de administración de Tableau Server. Consulte [Iniciar sesión en el área de administración de Tableau Server](https://help.tableau.com/current/server-linux/es-es/sign_in_server_admin.htm).

## Paso 5: instalar los controladores de PostgreSQL

Para validar que Tableau Server está instalado y que se ejecuta correctamente, así como para revisar las vistas administrativas integradas, debe instalar el controlador PostgreSQL.

1. Descargue los controladores de PostgreSQL en la página [Descarga de controladores](https://www.tableau.com/es-es/support/drivers).
2. Copie el archivo .jar en esta carpeta (es posible que tenga que crearla manualmente): `/opt/tableau/tableau_driver/jdbc`.
3. Reinicie TSM:
    
    `tsm restart`
4. Para comprobar si los controladores se han instalado, vaya a [Vistas administrativas](https://help.tableau.com/current/server-linux/es-es/adminview.htm) en Tableau Server.