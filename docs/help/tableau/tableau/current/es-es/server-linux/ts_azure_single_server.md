---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8fb353d19a89bd0329609743ab71dcb8eb0edfd0b20febc7ea6495d9bb7b2e42
title: Implementar automáticamente un Tableau Server único en Microsoft Azure
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server-linux/ts_azure_single_server.md
canonical_url: https://help.tableau.com/current/server-linux/es-es/ts_azure_single_server.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 25d411d5ac84f12b610744d09e7e3629c2b992b51605e30b5caa6f5d4514c4b1
description: Se siguen admitiendo implementaciones en nubes públicas, pero el contenido para implementaciones de nubes públicas de terceros ya no se actualiza
---
[Saltar al contenido principal](#main-content)

# Implementar automáticamente un Tableau Server único en Microsoft Azure

## Este es contenido archivado

Se siguen admitiendo implementaciones en nubes públicas, pero el contenido para implementaciones de nubes públicas de terceros ya no se actualiza.

Para obtener el contenido de implementación más reciente de Tableau Server, consulte la sección [Implementación](https://help.tableau.com/current/server-linux/es-es/install.htm) de la ayuda de Tableau Server.

Para aquellos clientes que tengan acceso, recomendamos Tableau Cloud. Para obtener más detalles, consulte:

- [Guía de migración manual de Tableau Cloud](https://help.tableau.com/current/guides/migration/es-es/emg_intro.htm)
- [Prueba de Tableau Cloud para administradores](https://help.tableau.com/current/server-linux/es-es/install.htm)
- [Tableau Cloud: Primeros pasos para administradores](https://www.tableau.com/es-es/learn/get-started/online-admin)

## Introducción

Puede instalar y ejecutar Tableau Server en una máquina virtual de Microsoft Azure. Tableau Server es una solución en línea para compartir, distribuir y colaborar en contenido creado en Tableau.

Lleve a cabo las siguientes tareas para instalar y ejecutar Tableau Server en una máquina virtual de Microsoft Azure:

## Paso 1: configurar una máquina virtual de Azure

Cree una máquina virtual de Microsoft Azure en la que va a instalar Tableau Server.

1. Inicie sesión en el [portal de Microsoft Azure](https://portal.azure.com/) (https://portal.azure.com).
2. En el dashboard de Microsoft Azure, haga clic en **Nuevo**.
3. En **Azure Marketplace**, seleccione **Proceso** y, en la hoja **Nuevo**, haga clic en **Ver todo**.
4. En la hoja **Proceso**, seleccione una de las distribuciones Linux compatibles (por ejemplo, **Servidor de Ubuntu**) y después, en la hoja **Servidor de Ubuntu**, seleccione **Ubuntu Server 18.04 LTS** o **Ubuntu Server 20.04 LTS**.
5. En la hoja **Servidor de Ubuntu** , revise la información. En la lista desplegable **Seleccionar un modelo de implementación**, seleccione **Resource Manager** y, después, haga clic en **Crear**.
6. En la hoja **Crear máquina virtual** - **Conceptos básicos**, especifique la información siguiente:
    
    1. **Nombre:** escriba un nombre para la instancia. Debe tener 15 caracteres como máximo.
    2. **Tipo de disco de máquina virtual:** seleccione SSD.
    3. **Nombre de usuario:** escriba su nombre de usuario. Utilizará este nombre de usuario para iniciar sesión en la máquina virtual con Protocolo de escritorio remoto (RDP).
    4. **Clave pública SSH | Contraseña:** escriba su clave pública SSH o su contraseña. Las utilizará para iniciar sesión en la máquina virtual.
    5. **Suscripción:** la suscripción de Azure a la que se debe asociar esta máquina virtual.
    6. **Grupo de recursos:** seleccione **Crear nuevo** y escriba el nombre de un grupo de recursos nuevo que hospedará los recursos de la máquina virtual.
    7. **Ubicación:** la ubicación del grupo de recursos nuevo.
7. En la parte inferior de la hoja **Conceptos básicos**, haga clic en **Aceptar**.
8. En la hoja **Crear máquina virtual** - **Elegir un tamaño**, haga clic en **Ver todo** para ver todos los tamaños disponibles de las máquinas virtuales.
9. Seleccione una máquina virtual que cumpla los [requisitos del sistema](https://help.tableau.com/current/server-linux/es-es/ts_azure_virtual_machine_selection.htm) de Tableau Server. Por ejemplo, puede seleccionar el tamaño **DS13\_V2** y, luego, hacer clic en **Seleccionar**.
10. En la hoja **Crear máquina virtual** - **Opciones**, en **Almacenamiento**, establezca **Usar discos administrados** en **Sí**.
11. En la hoja **Crear máquina virtual** - **Opciones**, en **Red**, haga clic en **Grupo de seguridad de red (firewall)**.
12. A continuación creará reglas de entrada que permitirán tipos específicos de tráfico de Internet para acceder a la máquina virtual. En la hoja **Crear grupo de seguridad de red**, haga clic en **Agregar una regla de entrada**.
13. En la hoja **Agregar regla de seguridad de entrada**, en la lista desplegable **Servicio**, seleccione **HTTP**.
14. En el cuadro **Prioridad**, indique una prioridad para la regla (por ejemplo, 100). Primero se procesarán los números más bajos. Por ejemplo, una prioridad de regla de 100 se procesará antes que una prioridad de regla de 110.
15. En el cuadro **Nombre**, escriba un nombre para la regla de entrada (por ejemplo, Puerto HTTP 80) y haga clic en **Aceptar**.
16. Repita los pasos del 11 al 14 para crear otra regla para el servicio HTTPS con una prioridad de 101.
17. Cuando haya acabado, en el cuadro de diálogo **Crear grupo de seguridad de red** debería haber tres reglas para permitir el acceso SSH, HTTP y HTTPS. Haga clic en **Aceptar**.
18. En la hoja **Crear máquina virtual** - **Opciones**, revise las opciones, haga los cambios que desee y, después, haga clic en **Aceptar**.
19. En la hoja **Crear máquina virtual** - **Crear**, en **Resumen**, revise las opciones y haga clic en **Crear**.
    
    Una vez concluido el proceso de implementación de la máquina virtual y esta está en ejecución, haga clic en el mosaico de la máquina virtual en el dashboard de Azure.
20. En **Opciones**, haga clic en **Discos**.
    
    **Nota:** Su máquina virtual solo tiene un disco aprovisionado. Le recomendamos que añada otro disco y que instale Tableau Server en el disco en cuestión.
21. En la hoja **Discos**, en **Discos de datos**, haga clic en **Agregar disco de datos**. En la columna **Nombre**, en la lista desplegable **No hay ningún disco administrado disponible**, seleccione **Crear disco**.
22. En la hoja **Crear disco administrado**, en el campo **Nombre**, escriba un nombre para el disco.
23. Establezca el campo **Tamaño (GiB)** en **128**, **512** o **1024** y, después, haga clic en **Crear**.
    
    **Nota:** Aunque el campo **Tamaño** admite cualquier número, Azure redondeará el almacenamiento aprovisionado a uno de esos valores según las tres opciones actuales del tamaño en disco de Premium Storage. Le recomendamos que seleccione al menos **512** GiB, con lo que dispondrá de un rendimiento y de una cantidad de IOPS mínimamente aceptables.
24. En la columna **Almacenamiento en caché de host**, seleccione **Ninguno** y, después, haga clic en **Guardar**.

## Paso 2: conectarse a la máquina virtual de Azure

Utilice Secure Shell (SSH) desde un equipo Linux para conectarse a la máquina virtual de Azure que ejecuta Linux. Si se conecta desde un equipo Microsoft Windows, tiene que instalar un cliente de SSH, como [PuTTY](http://www.putty.org/), o un cliente de Protocolo de escritorio remoto (RDP), como [xrdp](http://www.xrdp.org/), para conectarse a la máquina virtual de Azure que ejecuta Linux. Para obtener más información, consulte [Instalar y configurar un Escritorio remoto para que se conecte a una máquina virtual Linux en Azure](https://docs.microsoft.com/es-es/azure/virtual-machines/linux/use-remote-desktop) en el sitio web de Microsoft Azure.

## Paso 3: añadir un segundo disco a la máquina virtual de Azure

Debe configurar el disco de datos que ha añadido antes de que Linux lo reconozca. Se instalará Tableau Server en este disco en [Implementar automáticamente un Tableau Server único en Microsoft Azure](#Step4).

1. En la máquina virtual de Azure que ejecuta Linux, abra un símbolo del sistema.
2. Muestre todos los discos conectados. Escriba `sudo fdisk -ls`.
3. Cree una partición. Escriba `sudo fdisk /dev/sdc`.
4. En el símbolo del sistema fdisk, escriba `n` y pulse `Enter`.
5. Para crear una partición primaria, escriba `p` y pulse `Enter`.
6. Para especificar el número de partición, indique un número. En caso contrario, pulse `Enter` para aceptar el número predeterminado.
7. Para especificar el primer sector de la partición, indique un número. En caso contrario, pulse `Enter` para aceptar el sector predeterminado, que es el primer sector libre del disco.
8. Para especificar el último sector de la partición, indique un número. En caso contrario, pulse `Enter` para que la partición ocupe todo el disco.
9. Para guardar los cambios en el disco, escriba `w`.
10. Para formatear el disco, escriba `sudo mkfs.ext4 /dev/sdc`.
11. Para crear un directorio para el disco, escriba `sudo mkdir /data`.
12. Para ver una lista de todos los controladores y sus UUID, escriba `sudo ls -l /dev/disk/by-uuid`.
    
    Anote el UUID del disco que acaba de añadir. Lo necesitará en el paso 12.
13. Para montar el disco de forma permanente, edite el archivo fstab. Escriba `sudo nano /etc/fstab`.
14. Al final del archivo fstab, añada la siguiente línea:
    
    `UUID=_<uuid of the disk you're adding>_ /data ext4 defaults 0 1`
    
    donde:
    
    `/data` es el punto de montaje que se ha creado en el paso 11.
    
    `defaults` establece las opciones predeterminadas de `rw`, `suid`, `dev`, `exec`, `auto`, `nouser` y `async`. Para obtener más información, consulte [Linux filesystem mount options](http://man7.org/linux/man-pages/man8/mount.8.html#FILESYSTEM-INDEPENDENT_MOUNT_OPTIONS) (Opciones de montaje filesystem de Linux).
    
    `0` deshabilita las copias de seguridad del dispositivo/partición (comando dump).
    
    `2` especifica que fsck busca errores en el volumen raíz durante el arranque antes de comprobar este volumen de datos.
15. Para guardar y cerrar el archivo, pulse `ESC`, `CTRL + X`, `Y` y, luego, `Enter`.
16. Reinicie la máquina virtual.

## Paso 4: instalar Tableau Server en la máquina virtual de Azure

La instalación de Tableau Server en la máquina virtual de Microsoft Azure es similar a la instalación en cualquier otro servidor.

**Nota:**

- Puede seleccionar la autenticación local o la autenticación de Active Directory. No obstante, si selecciona la autenticación de Active Directory, deberá configurar Active Directory en Azure. Para obtener más información, consulte [Install a replica Active Directory domain controller in an Azure virtual network](https://azure.microsoft.com/en-us/documentation/articles/virtual-networks-install-replica-active-directory-domain-controller/) (Instalar un controlador de dominio de Active Directory de réplica en una red virtual de Azure) en la documentación de Microsoft Azure.
- Ejecutar como usuario debe ser un usuario local de la instancia del servidor.

1. Para copiar el programa de instalación de Tableau Server en el disco de datos que ha añadido a la máquina virtual, siga uno de estos pasos:
    
    - Para copiar el programa de instalación de Tableau Server en el disco de datos que ha añadido a la máquina virtual, siga uno de estos pasos:
        
        - **Descargue el instalador directamente**. Con la sesión iniciada en la máquina virtual, abra un navegador, vaya a la [página de descarga de Tableau Server](https://www.tableau.com/es-es/products/server/download) y descargue la versión de 64 bits de Tableau Server.
        - **Copie el instalador en la máquina virtual**. Si ya dispone de una copia del instalador de Tableau Server en su equipo, cópiela en el disco que ha añadido a la máquina virtual. Cree una carpeta en la máquina virtual en la que desea colocar el instalador. En el equipo, cargue el archivo instalador de Tableau Server (por ejemplo, TableauServer-64bit-10.5.exe) en la máquina virtual.
            
            **Nota:** Instale Tableau Server en el directorio /data del disco que ha añadido en [Implementar automáticamente un Tableau Server único en Microsoft Azure](#Step3).
    - **Copie el instalador en la máquina virtual**. Si ya dispone de una copia del instalador de Tableau Server en su equipo, cópiela en la máquina virtual. Cree una carpeta en la máquina virtual en la que desea colocar el instalador. En el equipo, cargue el archivo instalador de Tableau Server (por ejemplo, TableauServer-64bit-10.5.exe) en la máquina virtual.
2. Ejecute el instalador de Tableau Server en la máquina virtual para iniciar el proceso de instalación del servidor. El proceso de instalación funciona igual que en cualquier otro servidor. Para obtener más información, consulte [Instalar y configurar Tableau Server](https://help.tableau.com/current/server-linux/es-es/install_config_top.htm).

## Paso 5: acceder a la máquina virtual de Azure desde un navegador remoto

Asegúrese de que los usuarios pueden acceder a la máquina virtual de Azure en la que ha instalado Tableau Server.

1. En el portal de Microsoft Azure, vaya a la página **Información general** de la máquina virtual. Anote la dirección IP pública asociada a la máquina virtual.
2. (Opcional) Para asignar un nombre de host público a la máquina virtual, haga clic en la dirección IP pública.
3. Abra un navegador en otro equipo (no en la máquina virtual).
4. En el navegador, escriba la dirección IP o el nombre DNS del Tableau Server que ha instalado en la máquina virtual.
    
    Ejemplos:
    
    `http://13.64.47.61` o `http://tableauonazure.westus.cloudapp.azure.com`
5. Si no puede conectarse a la instancia, consulte [Solución de problemas de Tableau Server en Microsoft Azure](https://help.tableau.com/current/server-linux/es-es/ts_azure_troubleshooting.htm).

## Paso 6: publicar los datos en Tableau Server en la máquina virtual de Azure

Después de configurar Tableau Server en la máquina virtual de Microsoft Azure, los usuarios de su organización podrán publicar libros de trabajo y fuentes de datos en Tableau Server en la máquina virtual. El proceso es el mismo que si se instala Tableau Server de forma local, salvo que los usuarios deben iniciar sesión en el servidor que se ejecuta en la máquina virtual.

Antes de conceder permiso a los usuarios para que publiquen, debe asegurarse de que todos los usuarios se hayan creado con el rol en el sitio Publicador en Tableau Server y de que tengan los permisos de Publicador. Para obtener más información, consulte [Añadir usuarios a Tableau Server](https://help.tableau.com/current/server-linux/es-es/users_add.htm).

Para publicar libros de trabajo y fuentes de datos en Tableau Server, los usuarios deben iniciar sesión en el servidor con la dirección IP (o el nombre de host DNS opcional) que ha creado para la máquina virtual (por ejemplo, `http://13.64.47.61` o `http://tableauonazure.westus.cloudapp.azure.com`) y deben utilizar el nombre de usuario y la contraseña que se les ha asignado. Para obtener más información, consulte [Cómo publicar libros de trabajo en Tableau Server](https://help.tableau.com/current/pro/desktop/es-es/help.htm) en la documentación de Tableau.

## Paso 7: gestionar las licencias de Tableau Server al apagar o eliminar la máquina virtual de Microsoft Azure

Asegúrese de que su máquina virtual (VM) de Microsoft Azure utiliza una dirección MAC estática o un ID de VM estático. Si su VM de Microsoft Azure no utiliza una dirección MAC estática o una ID de VM estática, debe desactivar su licencia de Tableau Server antes de detener la instancia. De lo contrario, Tableau Server puede quedarse sin licencia al apagar la máquina virtual de Microsoft Azure, lo que requiere que reactive su licencia al reiniciar la máquina virtual. Además, al detener la máquina virtual con el portal de Azure, se anularán los recursos y dejarán de aplicársele gastos, salvo los correspondientes al almacenamiento. No obstante, si detiene la máquina virtual apagando el sistema operativo, Azure no anulará los recursos y se le seguirán cargando gastos.

La eliminación de una máquina virtual comporta la anulación de todos los recursos, incluido el almacenamiento externo. Puede eliminar su máquina virtual cuando ya no la necesite más. Desactive siempre la licencia de Tableau Server antes de apagar y eliminar la máquina virtual.

Siga estos pasos antes de eliminar la máquina virtual:

1. Inicie sesión en la máquina virtual.
2. Cree una copia de seguridad de Tableau Server y copie el archivo `.tsbak` en otra ubicación a la que se pueda acceder cuando la máquina virtual deje de estar disponible. Para obtener más información, consulte [Realizar una copia de seguridad y restauración completa de Tableau Server](https://help.tableau.com/current/server-linux/es-es/backup_restore.htm).
3. Utilice el comando [tsm licenses deactivate](https://help.tableau.com/current/server-linux/es-es/cli_licenses_tsm.htm#TSMDeactivate) para desactivar la clave de producto de Tableau Server. Ahora puede cerrar y eliminar la máquina virtual.