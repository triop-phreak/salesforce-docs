---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2a2d162c7849e47652b0316e15ded460f67d0bf8f0fab7b30a95fadfc9126816
title: Implementar automáticamente un Tableau Server único en el Alibaba Cloud
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server/ts_alibaba_single_server.md
canonical_url: https://help.tableau.com/current/server/es-es/ts_alibaba_single_server.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 31b380160e0d2ca161a17e52cee4de81c768c322557a2a4a5c506fbd81d5a3b8
description: Se siguen admitiendo implementaciones en nubes públicas, pero el contenido para implementaciones de nubes públicas de terceros ya no se actualiza
---
[Saltar al contenido principal](#main-content)

# Implementar automáticamente un Tableau Server único en el Alibaba Cloud

## Este es contenido archivado

Se siguen admitiendo implementaciones en nubes públicas, pero el contenido para implementaciones de nubes públicas de terceros ya no se actualiza.

Para obtener el contenido de implementación más reciente de Tableau Server, consulte la sección [Implementación](https://help.tableau.com/current/server/es-es/install.htm) de la ayuda de Tableau Server.

Para aquellos clientes que tengan acceso, recomendamos Tableau Cloud. Para obtener más detalles, consulte:

- [Guía de migración manual de Tableau Cloud](https://help.tableau.com/current/guides/migration/es-es/emg_intro.htm)
- [Prueba de Tableau Cloud para administradores](https://help.tableau.com/current/server-linux/es-es/install.htm)
- [Tableau Cloud: Primeros pasos para administradores](https://www.tableau.com/es-es/learn/get-started/online-admin)

## Introducción

Puede instalar y ejecutar Tableau Server en una instancia de Alibaba Cloud Elastic Compute Service (ECS). Realice las tareas siguientes para instalar y configurar Tableau Server en una instancia de ECS.

## Paso 1: configurar una VPC

Cree una nube privada virtual (VPC) donde iniciará su instancia de ECS e instalará Tableau Server. También creará un conmutador virtual (VSwitch) que facilita la comunicación entre sus instancias de ECS.

1. Inicie sesión en la [consola de Alibaba Cloud](https://account.alibabacloud.com/login/login.htm) (https://account.alibabacloud.com/login/login.htm).
2. En el panel de control de Alibaba Cloud, en **Redes**, haga clic en **Virtual Private Cloud**.
3. En la lista desplegable de regiones, seleccione aquella en la que desea crear recursos.
4. En la consola **VPC**, haga clic en **Crear VPC**.
5. En la página **Crear VPC**, especifique lo siguiente:
    
    1. **Nombre**: introduzca un nombre (de hasta 128 caracteres) para su VPC.
    2. **Bloque CIDR IPv4**: elija un intervalo CIDR IPv4 privado.
        
        **Nota:** El bloque CIDR IPv4 no se puede cambiar una vez creada la VPC.
    3. **Descripción**: introduzca una descripción (hasta 256 caracteres) para describir su VPC.
6. En VSwitch especifique lo siguiente:
    
    1. **Nombre**: introduzca un nombre (hasta 128 caracteres) para el conmutador virtual (VSwitch).
    2. **Zona**: seleccione una zona de disponibilidad.
    3. **Bloque CIDR IPv4**: elija un intervalo CIDR IPv4 privado.
    4. **Descripción**: introduzca una descripción (hasta 256 caracteres) para describir su VSwitch.
7. Cuando haya terminado, revise las opciones seleccionadas y haga clic en **Aceptar**.

## Paso 2: crear un grupo de seguridad

Cree un grupo de seguridad para utilizarlo con su instancia de ECS. El grupo de seguridad es un firewall virtual que permite o deniega el acceso a su instancia de ECS desde Internet.

1. En el dashboard de Alibaba Cloud, en **Productos y servicios**, haga clic en **Elastic Compute Service**.
2. En la página **Elastic Compute Service**, en Red y seguridad, haga clic en **Grupos de seguridad**.
3. En la página Grupos de seguridad, haga clic en Crear grupo de seguridad.
4. En la página **Crear grupo de seguridad**, especifique lo siguiente:
    
    1. **Plantilla**: seleccione Servidor web Windows.
    2. **Nombre del grupo de seguridad**: introduzca un nombre (de hasta 128 caracteres) para su grupo de seguridad.
    3. **Descripción**: introduzca una descripción (de hasta 256 caracteres) para su grupo de seguridad.
    4. **Tipo de red**: seleccione VPC.
    5. **VPC**: seleccione el VPC que creó anteriormente.
    6. **Categoría**: introduzca un par clave/valor para categorizar el grupo de seguridad y así facilitar la búsqueda/filtrado más adelante.
5. Haga clic en **Aceptar**y, a continuación, en el cuadro de diálogo Notas , haga clic en Crear reglas ahora.
6. Para cada uno de los puertos enumerados en la pestaña Ingreso, haga clic en Modificar y, a continuación, en el campo Objetos de autorización, cambie el intervalo de direcciones IP para que corresponda a su red, de modo que solo el tráfico de su red pueda conectarse a su instancia ECS.

## Paso 3: configurar una instancia de ECS

Cree una instancia de ECS donde instalará Tableau Server.

1. En el dashboard de Alibaba Cloud, en **Productos y servicios**, haga clic en **Elastic Compute Service**.
2. En la página **Elastic Compute Service**, haga clic en **Instancias**.
3. En la página **Instancias**, haga clic en Crear instancia.
4. En la página Elastic Compute Service (ECS), haga clic en Personalizado.
5. En Método de facturación, haga clic en Suscripción.
6. En Región, seleccione la región y la zona de disponibilidad donde creó su VPC.
7. En Tipo de instancia, seleccione Generación actual y Arquitectura X86 y, a continuación, en la lista de instancias, seleccione ecs.g5.4xlarge.
    
    **Nota:** Algunos tipos de instancia pueden no estar disponibles en todas las regiones.
8. En Imagen, seleccione Imagen pública y, en la lista de sistemas operativos, seleccione Windows Server y una de las versiones admitidas, como 2012 R2 Data Center Edition 64bit English Edition.
9. En Almacenamiento, en Disco de sistema, seleccione Disco SSD en nube y, a continuación, establezca el tamaño en 50 GiB.
10. En Disco de datos, en Agregar disco, seleccione Disco SSD en nube y, a continuación, establezca el tamaño en 100 GiB.
11. En Duración, seleccione el período de tiempo durante el que desea alquilar la instancia y, a continuación, haga clic en Siguiente: Redes.
12. En Red, seleccione el VPC y el VSwitch que creó anteriormente.
13. En Grupo de seguridad, seleccione el grupo de seguridad que creó anteriormente.
14. Haga clic en Siguiente: Configuraciones del sistemay especifique la contraseña de administrador y el nombre de la instancia.
15. Haga clic en Siguiente: Agrupación, especifique cualquier categoría o conjunto de implementación y, a continuación, haga clic en Siguiente: Vista previa.
16. Revise sus selecciones, revise los Términos de servicio y, a continuación, haga clic en **Crear pedido**.

## Paso 4: conectarse a la instancia de ECS

Tras crear su instancia de ECS, debe conectarse a ella y prepararla para instalar Tableau Server. Para obtener más información sobre cómo conectarse a una instancia de ECS, consulte [Connecting to Instances](https://www.alibabacloud.com/help/doc-detail/71529.htm) (Conexión a instancias) en el sitio web de Alibaba.

1. En el dashboard de Alibaba Cloud, en **Productos y servicios**, haga clic en **Elastic Compute Service**.
2. En la página **Elastic Compute Service**, haga clic en **Instancias**.
3. En la lista de instancias, seleccione la suya y, a continuación, haga clic en **Conectar**.
4. Si se le solicita, introduzca su contraseña de VNC.
5. Introduzca el nombre y la contraseña de inicio de sesión de Microsoft Windows y, a continuación, presione Intro.

## Paso 5: instalar Tableau Server en su instancia de ECS

La instalación de Tableau Server en una instancia de ECS es similar a la instalación en cualquier otro servidor.

1. Copie el programa de instalación de Tableau Server en su MV siguiendo uno de estos dos pasos:
    
    - **Descargue el instalador directamente**. Con la sesión iniciada en la máquina virtual, abra un navegador, vaya a la [página de descarga de Tableau Server](https://www.tableau.com/es-es/products/server/download) y descargue la versión de 64 bits de Tableau Server.
        
        **Nota:** La configuración de seguridad predeterminada mejorada de Windows Server establece que Internet Explorer esté siempre definido en Alto para la zona de Internet y no se puede modificar para dicha zona. Así pues, si navega por sitios públicos con Internet Explorer, deberá añadirlos a la lista de sitios de confianza.
    - **Copie el instalador en la máquina virtual**. Si ya dispone de una copia del instalador de Tableau Server en su equipo, cópiela en la máquina virtual. Cree una carpeta en la máquina virtual en la que desea colocar el instalador. Desde el equipo, cargue el archivo instalador de Tableau Server (por ejemplo, TableauServer-64bit-10.5.exe) en la instancia.
2. Ejecute el instalador de Tableau Server en la máquina virtual para iniciar el proceso de instalación del servidor. El proceso de instalación funciona igual que en cualquier otro servidor. Para obtener más información, consulte [Instalar y configurar Tableau Server](https://help.tableau.com/current/server/es-es/install_config_top.htm).

## Paso 6: acceder a Tableau Server desde un navegador remoto

Asegúrese de que los usuarios pueden acceder a la instancia ECS de Alibaba Cloud en la que ha instalado Tableau Server.

1. En la consola Elastic Compute Services, haga clic en **Instancias**, seleccione su instancia en la lista y, a continuación, busque la dirección IP externa.
2. Abra un navegador en otro equipo (no en la instancia).
3. En el navegador, escriba la dirección IP externa del Tableau Server que ha instalado en la instancia. Por ejemplo, `http://13.64.47.61`.
4. Inicie sesión con las credenciales del usuario administrador que creó al final del proceso de instalación. Cuando haya iniciado sesión, verá la página de contenido de Tableau Server.

## Paso 7: publicar los datos en Tableau Server en la instancia de ECS

Una vez que configure Tableau Server en una instancia de ECS, los usuarios de su organización podrán publicar libros de trabajo y fuentes de datos en el servidor. El proceso funciona del mismo modo que cuando Tableau Server se ha instalado localmente, con la excepción de que los usuarios deben iniciar sesión en el servidor que se ejecuta en la instancia de ECS.

Antes de conceder permiso a los usuarios para que publiquen, debe asegurarse de que todos los usuarios se hayan creado con el rol en el sitio Publicador en Tableau Server y de que tengan los permisos de Publicador. Para obtener más información, consulte [Añadir usuarios a Tableau Server](https://help.tableau.com/current/server/es-es/users_add.htm).

Para publicar libros de trabajo y fuentes de datos en Tableau Server, los usuarios deben iniciar sesión en el servidor usando la dirección IP del servidor en la nube con las credenciales que se les ha asignado. Para obtener más información, consulte [cómo publicar libros de trabajo en Tableau Server](https://help.tableau.com/current/pro/desktop/es-es/help.htm).

## Paso 8: administrar las licencias de Tableau Server

No tiene que administrar su licencia de Tableau Server si apaga la instancia de ECS con la consola del Alibaba Cloud o desde la propia instancia. Cuando [detiene una instancia](https://www.alibabacloud.com/help/doc-detail/25441.htm) usando la consola ECS, la instancia aún puede incurrir en cargos.

La eliminación de una instancia comporta la anulación de todos sus recursos, incluido el almacenamiento externo. Puede eliminar su instancia cuando ya no la necesite más. Desactive siempre la licencia de Tableau Server antes de apagar y eliminar la instancia.

Siga estos pasos antes de eliminar la instancia:

1. Inicie sesión en la instancia.
2. Cree una copia de seguridad de Tableau Server y, después, copie el archivo `.tsbak` en otra ubicación, como [Alibaba Cloud Object Storage Service](https://www.alibabacloud.com/help/doc-detail/31817.htm), a la que se pueda acceder una vez que la instancia deje de estar disponible. Para obtener más información, consulte [Realizar una copia de seguridad y restauración completa de Tableau Server](https://help.tableau.com/current/server/es-es/backup_restore.htm).
3. Utilice el comando [tsm licenses deactivate](https://help.tableau.com/current/server-linux/es-es/cli_licenses_tsm.htm#TSMDeactivate) para desactivar la clave de producto de Tableau Server. Ahora puede cerrar y eliminar la máquina virtual.