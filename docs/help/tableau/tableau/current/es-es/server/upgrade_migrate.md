---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 654a52882acff9ae33f2801c753a838eab90732e8f7c83700d33c4a1df911852
title: Migrar a hardware nuevo
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server/upgrade_migrate.md
canonical_url: https://help.tableau.com/current/server/es-es/upgrade_migrate.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e3d88a6fc0cee88238015815ce5fa3638471f0330814768e7bf2bba33a5d21f1
description: Migrate Tableau Server to new hardware.
---
[Saltar al contenido principal](#main-content)

# Migrar a hardware nuevo

Siga este procedimiento para migrar Tableau Server de un equipo a otro. Puede hacer esto si va a actualizar el hardware del equipo en el que se ejecuta Tableau.

En concreto, estos pasos describen cómo mover los datos de Tableau Server desde el equipo en producción a un nuevo equipo donde esté instalado Tableau Server. Antes de comenzar, asegúrese de que ha seguido los pasos de [Preparar la actualización](https://help.tableau.com/current/server/es-es/server-upgrade-prepare.htm), incluida la creación de una copia de seguridad y la recopilación de activos que requieren acciones manuales. Para obtener más información, consulte [Realizar una copia de seguridad y restauración completa de Tableau Server](https://help.tableau.com/current/server/es-es/backup_restore.htm). Necesitará estas opciones para restaurar los datos y la configuración de Tableau Server.

Solo puede efectuar una restauración de copias de seguridad que tengan el mismo tipo de almacén de identidades que el servidor en ejecución. Por ejemplo, las copias de seguridad de un servidor mediante la autenticación local se pueden restaurar en un Tableau Server inicializado con la autenticación local, pero las copias de seguridad de un servidor mediante la autenticación con Active Directory no se pueden restaurar en un servidor inicializado con la autenticación local.

**Nota:** Esta operación está formada por pasos que tal vez deba seguir con la línea de comandos de TSM. Para usar la interfaz de línea de comandos de TSM, necesita acceso de administrador a la línea de comandos en uno de los nodos de su instalación y las credenciales de administrador de TSM para ejecutar comandos de TSM.

1. Desactive la clave de producto en la instalación original de Tableau Server. Debe hacerlo para poder activarla en el nuevo equipo. Para obtener más información, consulte "Activación de clave de producto de Tableau Server" más adelante.
2. Instale Tableau Server en el equipo nuevo, active su licencia, configure los parámetros iniciales y cree su usuario administrador. Para más información, consulte [Instalar y configurar Tableau Server](https://help.tableau.com/current/server/es-es/install_config_top.htm).
3. Copie el archivo de copia de seguridad _.tsbak_ en la ubicación de la carpeta especificada por la variable `basefilepath.backuprestore`. De forma predeterminada, es el siguiente: `C:\ProgramData\Tableau\Tableau Server\data\tabsvc\files\backups\`.
    
    **Nota:** Puede cambiar la ubicación del archivo de copia de seguridad. Para obtener más información, consulte [tsm File Paths](https://help.tableau.com/current/server/es-es/cli_default_filepaths_tsm.htm).
4. A continuación, detenga Tableau Server:
    
    `tsm stop`
5. Restaure los datos en producción en la nueva instalación de Tableau Server mediante el comando `[tsm maintenance restore](https://help.tableau.com/current/server/es-es/cli_maintenance_tsm.htm#tsm3)`:
    
    `tsm maintenance restore -f <filename>`
    
    donde `<filename>` es el nombre del archivo _.tsbak_ que copió en el paso 3.
    
    Para obtener más información sobre la restauración de los datos de Tableau Server, consulte [Restaurar a partir de una copia de seguridad](https://help.tableau.com/current/server/es-es/db_restore.htm).
6. Inicie el servidor:
    
    `tsm start`
7. **Instalaciones distribuidas solamente**: instale Tableau Server en los nuevos equipos que desee añadir al nuevo clúster de Tableau Server. Consulte [Instalar y configurar nodos adicionales](https://help.tableau.com/current/server/es-es/install_additional_nodes.htm) para ver los pasos que se deben seguir.
8. Si no ha desactivado la clave de producto en el equipo antiguo, hágalo después de probar la nueva instalación de Tableau Server y confirme que está listo para la producción. Para obtener más información, consulte "Activación de clave de producto de Tableau Server" más adelante.
    
    **Nota**: si no tiene conexión a Internet, se le solicitará que cree un archivo de activación sin conexión para completar el proceso de desactivación. Consulte [Activar Tableau Server sin conexión](https://help.tableau.com/current/server/es-es/activate_off.htm) para conocer los pasos que se deben seguir.

## Activación de la clave de producto de Tableau Server

Puede activar la misma clave de producto de Tableau Server hasta tres veces. Así, puede probar Tableau Server (en un entorno aislado o de garantía de calidad), así como usar Tableau en producción. Para maximizar las activaciones, debe desactivar la clave de su producto al borrar Tableau Server de un equipo, a menos que vaya a volver a instalar Tableau en el mismo equipo. Así, puede usar la activación en un equipo diferente. Por ejemplo, si mueve Tableau Server de un equipo o máquina virtual a otro, desactive la clave del producto y borre Tableau del equipo original. Al instalar Tableau en el nuevo equipo, puede activar la clave allí sin ningún problema. Si utiliza licencias basadas en roles, asegúrese de activar una clave de Creator o Explorer o podría perder el acceso de administrador a Tableau. Si va a borrar Tableau Server para volver a instalarlo en el mismo equipo, no tiene que desactivar la clave. Tableau usará la clave cuando se vuelva a instalar. Por ejemplo, si va a mover Tableau de una unidad de un equipo a otra unidad del mismo equipo. Para obtener más información sobre cómo desactivar una clave de producto, consulte la sección sobre [tsm licenses deactivate](https://help.tableau.com/current/server/es-es/cli_licenses_tsm.htm#TSMDeactivate).