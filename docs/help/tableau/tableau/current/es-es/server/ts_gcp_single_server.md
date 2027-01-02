---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 46195b693380e31e14ad5e76331f704e2a958c834e65f0550464bd61103b300f
title: Implementar automáticamente un Tableau Server único en Google Cloud Platform
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server/ts_gcp_single_server.md
canonical_url: https://help.tableau.com/current/server/es-es/ts_gcp_single_server.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8e3e1b3b7c941beb7e2566be8ba2452eb883226e4685f96d39d20c78753650be
description: Se siguen admitiendo implementaciones en nubes públicas, pero el contenido para implementaciones de nubes públicas de terceros ya no se actualiza
---
[Saltar al contenido principal](#main-content)

# Implementar automáticamente un Tableau Server único en Google Cloud Platform

## Este es contenido archivado

Se siguen admitiendo implementaciones en nubes públicas, pero el contenido para implementaciones de nubes públicas de terceros ya no se actualiza.

Para obtener el contenido de implementación más reciente de Tableau Server, consulte la sección [Implementación](https://help.tableau.com/current/server/es-es/install.htm) de la ayuda de Tableau Server.

Para aquellos clientes que tengan acceso, recomendamos Tableau Cloud. Para obtener más detalles, consulte:

- [Guía de migración manual de Tableau Cloud](https://help.tableau.com/current/guides/migration/es-es/emg_intro.htm)
- [Prueba de Tableau Cloud para administradores](https://help.tableau.com/current/server-linux/es-es/install.htm)
- [Tableau Cloud: Primeros pasos para administradores](https://www.tableau.com/es-es/learn/get-started/online-admin)

## Introducción

Puede instalar y ejecutar Tableau Server en una máquina virtual (MV) de Google Compute Engine (GCE). Realice las tareas siguientes para instalar y configurar Tableau Server en una MV de Google Compute Engine.

## Paso 1: configurar una MV de Google Compute Engine

Cree una máquina virtual (MV) de Google Compute Engine en la que instalará Tableau Server.

1. Inicie sesión en la [consola de Google Cloud Platform](https://console.cloud.google.com/) (https://console.cloud.google.com/).
2. Si no lo ha hecho aún, cree un nuevo proyecto y configure la facturación. Para obtener más información, consulte [Creating and Managing Projects](https://cloud.google.com/resource-manager/docs/creating-managing-projects) (Creación y administración de proyectos) en el sitio web de Google.
3. En el dashboard de Google Cloud Platform, en el panel de navegación, debajo de **Computación**, haga clic en **Compute Engine**.
4. En el cuadro de diálogo **Instancias de MV de Compute Engine**, haga clic en **Crear**.
5. En la página **Crear una instancia**, especifique las siguientes propiedades de la instancia:
    
    1. **Nombre:** escriba un nombre para la máquina virtual (MV).
    2. **Zona:** para ayudar a reducir la latencia, elija la zona que esté más cerca de su fuente de datos y sus usuarios.
    3. **Tipo de máquina:** seleccione una MV que cumpla los [requisitos del sistema](https://help.tableau.com/current/server/es-es/ts_gcp_virtual_machine_selection.htm) de Tableau Server. Por ejemplo, seleccione el tipo de máquina **n1-standard-16**, haga clic en **Personalizar** y, después, aumente el valor de memoria hasta **64 GB**.
    4. **Contenedor:** si se selecciona esta opción, desmarque la casilla de verificación **Implementar una imagen de contenedor en esta instancia de MV** (el valor predeterminado).
    5. **Disco de arranque:** haga clic en **Cambiar** y, después, seleccione **Centro de datos de Windows Server 2016** con un disco persistente SSD de 128 GB y, luego, haga clic en **Seleccionar**.
    6. **Identidad y acceso a API:** use la configuración predeterminada.
    7. **Firewall:** seleccione **Permitir tráfico HTTP** y **Permitir tráfico HTTPS**.
6. Cuando haya terminado de ajustar la configuración, revise las opciones seleccionadas y, después, haga clic en **Crear**.

## Paso 2: conectarse a su MV de Google Compute Engine

Tras crear su máquina virtual (MV) de Google Compute Engine (GCE) debe conectarse a ella y prepararla para instalar Tableau Server.

1. En la consola de **Compute Engine**, haga clic en **Instancias de MV**.
2. En la lista de instancias de MV, seleccione la instancia.
3. En la columna **Conectar**, haga clic en el menú emergente **RDP** y, después, en **Establecer contraseña de Windows**.
4. En el cuadro de diálogo **Establecer nueva contraseña de Windows**, en el campo **Nombre de usuario**, especifique un nombre de usuario (o deje el predeterminado). Guarde el nombre de usuario en un lugar seguro.
5. Haga clic en **Configurar** para generar una contraseña. Puede que pasen unos segundos hasta que aparezca el cuadro de diálogo **Nueva contraseña de Windows**. Guarde la contraseña en un lugar seguro.
    
    **Importante:** Esta es su única oportunidad de copiar la contraseña.
6. En la página **Instancias de MV**, en la columna **Conectar**, haga clic en el menú emergente **RDP** y, después, seleccione **Descargar el archivo RDP**. Guarde el archivo .rdp en su equipo.
7. Conéctese a la MV con el archivo .rdp que ha guardado. Especifique el nombre de usuario y la contraseña que generó antes para la MV de Google Compute Engine. (Si ya ha iniciado sesión en una red de Windows, como la red de su organización, elija **Otro usuario** e introduzca sus credenciales en esos cuadros).
    
    Verá uno o varios mensajes que le indican que no se puede identificar conexión remota. Se trata de algo normal.
    
    **Nota:** El archivo RDP hace referencia a la instancia mediante una dirección IP externa. De forma predeterminada, se trata de una dirección IP efímera que se podría renovar cuando detenga o reinicie el servidor. En ese caso, tendrá que obtener una nueva copia del archivo RDP. Para un uso más a largo plazo, GCP proporciona directrices IP estáticas con un coste adicional.
    
    El escritorio remoto inicia sesión en la MV de Google Compute Engine.

Para obtener más información sobre cómo conectarse a las MV de Google Compute Engine, consulte [Connecting to Instances](https://cloud.google.com/compute/docs/instances/connecting-to-instance) (Conexión a instancias) en el sitio web de Google.

## Paso 3: instalar Tableau Server en su MV de Google Compute Engine

El proceso de instalación de Tableau Server en una máquina virtual (MV) de Google Compute Engine (GCE) es similar al que se sigue para instalarlo en cualquier otro servidor.

**Notas:**

- Solo puede seleccionar la autenticación local o de Active Directory (AD) durante la instalación inicial. AD solo se requiere en el caso de configuraciones de varios trabajadores. Para obtener más información, consulte [Setting up Active Directory on Google Compute Engine](https://cloud.google.com/compute/docs/tutorials/setup-active-directory) (Configuración de Active Directory en Google Compute Engine) en el sitio web de Google.
- Ejecutar como usuario debe ser un usuario local de la instancia del servidor.

1. Copie el programa de instalación de Tableau Server en su MV siguiendo uno de estos dos pasos:
    
    - **Descargue el instalador directamente**. Con la sesión iniciada en la máquina virtual, abra un navegador, vaya a la [página de descarga de Tableau Server](https://www.tableau.com/es-es/products/server/download) y descargue la versión de Tableau Server adecuada para su sistema operativo.
        
        **Nota:** La configuración de seguridad predeterminada mejorada de Windows Server establece que Internet Explorer esté siempre definido en Alto para la zona de Internet y no se puede modificar para dicha zona. Así pues, si navega por sitios públicos con Internet Explorer, deberá añadirlos a la lista de sitios de confianza.
    - **Copie el instalador en la máquina virtual**. Si ya dispone de una copia del instalador de Tableau Server en su equipo, cópiela en la máquina virtual. Cree una carpeta en la máquina virtual en la que desea colocar el instalador. En el equipo, cargue el archivo instalador de Tableau Server (por ejemplo, tableau-server-2020-2-3.x86\_64.rpm) en la máquina virtual. Para obtener más información sobre cómo copiar archivos en una MV de Google Compute Engine, consulte [Transferring Files to Instances](https://cloud.google.com/compute/docs/instances/transfer-files) (Transferencia de archivos a instancias) en el sitio web de Google.
2. Ejecute el instalador de Tableau Server en la máquina virtual para iniciar el proceso de instalación del servidor. El proceso de instalación funciona igual que en cualquier otro servidor. Para obtener más información, consulte [Instalar y configurar Tableau Server](https://help.tableau.com/current/server/es-es/install_config_top.htm).

## Paso 4: acceder a Tableau Server desde un navegador remoto

Asegúrese de que solo los usuarios autorizados pueden acceder a la máquina virtual (MV) de Google Compute Platform en la que haya instalado Tableau Server.

1. En la consola de Google Compute Platform, bajo **Computación**, haga clic en **Compute Engine** y, después, en **Instancias de MV**. Encuentre la dirección IP externa asociada con la MV.
2. Abra un navegador en otro equipo (no en la máquina virtual).
3. En el navegador, escriba la dirección IP externa de la instancia de Tableau Server que ha instalado en la MV. Por ejemplo, `http://13.64.47.61`.
    
    **Nota:** La IP externa es una dirección efímera. Se libera cuando detiene la instancia y se asigna una IP externa nueva al reiniciarla. Si detiene su instancia, es posible que deba recuperar la nueva dirección IP externa para acceder al servidor con el navegador. GCP proporciona direcciones IP estáticas persistentes. En esta ocasión, la URL se resuelve correctamente y llega a la página de inicio de sesión de su instancia de Tableau Server.
4. Inicie sesión con las credenciales del usuario administrador que creó al final del proceso de instalación. Cuando haya iniciado sesión, verá la página de contenido de Tableau Server.

Para obtener más información sobre cómo controlar el acceso a Tableau Server, consulte cómo configurar un [almacén de identidades](https://help.tableau.com/current/server-linux/es-es/plan_identity_store.htm).

## Paso 5: publicar datos en Tableau Server en su MV de Google Compute Engine

Una vez que configure Tableau Server en una máquina virtual (MV) de Google Compute Engine (GCE), los usuarios autorizados de su organización podrán publicar libros de trabajo y fuentes de datos en el servidor. El proceso funciona del mismo modo que cuando Tableau Server se ha instalado localmente, con la excepción de que los usuarios deben iniciar sesión en el servidor que se ejecuta en la MV.

Antes de conceder permiso a los usuarios para que publiquen, debe asegurarse de que todos los usuarios se hayan creado con el rol en el sitio Publicador en Tableau Server y de que tengan los permisos de Publicador. Para obtener más información, consulte [Añadir usuarios a Tableau Server](https://help.tableau.com/current/server/es-es/users_add.htm).

Para publicar libros de trabajo y fuentes de datos en Tableau Server, los usuarios deben iniciar sesión en el servidor usando la dirección IP del servidor en la nube con las credenciales que se les ha asignado. Para obtener más información, consulte [cómo publicar libros de trabajo en Tableau Server](https://help.tableau.com/current/pro/desktop/es-es/help.htm).

## Paso 6: administrar las licencias de Tableau Server

No tiene que administrar su licencia de Tableau Server si apaga la máquina virtual (MV) de Google Compute Engine (GCE) con la consola de Google Cloud Platform o desde la propia MV. Al [detener una MV de Google Compute Engine](https://cloud.google.com/compute/docs/instances/stopping-or-deleting-an-instance) con disco persistente SSD mediante la consola de Compute Engine de GCP, [no se produce ningún cambio](https://cloud.google.com/compute/docs/instances/stopping-or-deleting-an-instance) en la MV, pero sí en los recursos destinados a ella.

La eliminación de una máquina virtual comporta la anulación de todos los recursos, incluido el almacenamiento externo. Puede eliminar su máquina virtual cuando ya no la necesite más. Desactive siempre la licencia de Tableau Server antes de apagar y eliminar la máquina virtual.

Siga estos pasos antes de eliminar la máquina virtual:

1. Inicie sesión en la máquina virtual.
2. Cree una copia de seguridad de Tableau Server y, después, copie el archivo `.tsbak` en otra ubicación, como [Google Cloud Storage](https://cloud.google.com/compute/docs/instances/transfer-files), a la que se pueda acceder una vez que la MV deje de estar disponible. Para obtener más información, consulte [Realizar una copia de seguridad y restauración completa de Tableau Server](https://help.tableau.com/current/server/es-es/backup_restore.htm).
3. Utilice el comando [tsm licenses deactivate](https://help.tableau.com/current/server-linux/es-es/cli_licenses_tsm.htm#TSMDeactivate) para desactivar la clave de producto de Tableau Server. Ahora puede cerrar y eliminar la máquina virtual.