---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c6441f48fba94d8632a82c14a042227c55a4f567a07e3c9f5f1777d413f69619
title: Mover Tableau Server a otra unidad
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server/server_move_location.md
canonical_url: https://help.tableau.com/current/server/es-es/server_move_location.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9caf6b0b4ebe376af2ef277799ea0d619cb6af4e710949dc420e24d917e4dc02
description: Move Tableau Server to another drive on Windows.
---
[Saltar al contenido principal](#main-content)

# Mover Tableau Server a otra unidad

De forma predeterminada, Tableau Server está instalado en la unidad del sistema de Windows (normalmente, C:\\). Esto quiere decir que todos los archivos de datos y programas se instalan en esa unidad. Si necesita pasar Tableau Server a una unidad diferente (si una nueva directiva requiere que no tenga datos de aplicación en la unidad del sistema, por ejemplo, o si se queda sin espacio en la unidad original), puede hacerlo siguiendo el procedimiento que se describe a continuación. Estos pasos son un ejemplo para mover Tableau Server de una unidad a otra en el mismo equipo y es posible que no refleje exactamente su instalación y configuración. Para obtener instrucciones sobre cómo pasar Tableau Server a un equipo nuevo, consulte [Migrar a hardware nuevo](https://help.tableau.com/current/server/es-es/upgrade_migrate.htm).

## Antes de empezar

Antes de empezar, compruebe que:

- Dispone de una copia de seguridad actual de los datos y activos de la instalación existente así como de una exportación de configuración. Los necesitará para restaurar su instalación de Tableau Server en la nueva unidad. Para obtener más información acerca de la creación de una copia de seguridad, consulte [Realizar una copia de seguridad y restauración completa de Tableau Server](https://help.tableau.com/current/server/es-es/backup_restore.htm).
    
    Solo puede efectuar una restauración de copias de seguridad que tengan el mismo tipo de almacén de identidades que el servidor en ejecución. Por ejemplo, las copias de seguridad de un servidor mediante la autenticación local se pueden restaurar en un Tableau Server inicializado con la autenticación local, pero las copias de seguridad de un servidor mediante la autenticación con Active Directory no se pueden restaurar en un servidor inicializado con la autenticación local.
- Tiene credenciales administrativas en el equipo de Tableau Server. Aquí es donde trabajará y necesita iniciar sesión en el equipo como administrador.
- Tiene una copia del programa de instalación para la versión de Tableau Server que va a mover. La necesita para instalar Tableau Server en la nueva unidad.
- Conoce los métodos de autenticación que usa su instalación actual. Por ejemplo, si Tableau Server está configurado para SSL, SAML o Kerberos, necesitará realizar una copia de seguridad del certificado relacionado o los archivos keytab por separado y, a continuación, copiarlos en la nueva unidad después de reinstalar Tableau Server.
- Conozca y comprenda cualquier configuración y configuración inicial del nodo en su instalación actual.

Cuando esté listo para pasar Tableau Server a otra unidad y hacer una copia de seguridad completa de los datos y todos los recursos y guardarlos en una ubicación segura en un equipo diferente:

1. Abra símbolo del sistema como administrador en el equipo inicial de Tableau Server.
2. Cambie al directorio de scripts (El directorio predeterminado es:`C:\Program Files\Tableau\Tableau Server\packages\scripts.<version_code>\`) y ejecute el script obliterate para eliminar completamente Tableau Server del equipo:
    
    tableau-server-obliterate.cmd -a -y -y -y
3. Reinicie el equipo.
4. Instale Tableau Server en la nueva unidad. Puede hacerlo ejecutando el programa de configuración. Para obtener más detalles, consulte [Instalar TSM](https://help.tableau.com/current/server/es-es/setup.htm).
5. Active y registre Tableau Server. Consulte [Activar y registrar Tableau Server](https://help.tableau.com/current/server/es-es/activate.htm).
    
    Cuando finalice el proceso de instalación, se abrirá una ventana del navegador y se le solicitará que cree un usuario administrativo inicial. Cierre la ventana sin crear el usuario.
6. Configurar los ajustes de nodo iniciales. Consulte [Configurar los ajustes de nodo iniciales](https://help.tableau.com/current/server/es-es/config_general.htm)
7. Copie el archivo de copia de seguridad _.tsbak_ en la ubicación de la carpeta especificada por la variable `basefilepath.backuprestore`. De forma predeterminada, es el siguiente: `` `C:\ProgramData\Tableau\Tableau Server\data\tabsvc\files\backups\` ``
    
    **Nota:** Puede cambiar la ubicación del archivo de copia de seguridad. Para obtener más información, consulte [tsm File Paths](https://help.tableau.com/current/server/es-es/cli_default_filepaths_tsm.htm).
8. Abra una línea de comando como administrador.
9. Detenga Tableau Server:
    
    `tsm stop`
10. Restaure los activos y la copia de seguridad de los datos de Tableau Server guardados anteriormente. Esto incluye restaurar su base de datos y cualquier recurso que deba restaurarse manualmente, e importar la configuración que exportó desde la instalación original.
    
    Para obtener más información, consulte [Restauración de la funcionalidad básica de Tableau Server](https://help.tableau.com/current/server/es-es/backup_restore.htm#Restorin).
11. Inicie Tableau Server:
    
    tsm start

## Activación de la clave de producto de Tableau Server

Puede activar la misma clave de producto de Tableau Server hasta tres veces. Así, puede probar Tableau Server (en un entorno aislado o de garantía de calidad), así como usar Tableau en producción. Para maximizar las activaciones, debe desactivar la clave de su producto al borrar Tableau Server de un equipo, a menos que vaya a volver a instalar Tableau en el mismo equipo. Así, puede usar la activación en un equipo diferente. Por ejemplo, si mueve Tableau Server de un equipo o máquina virtual a otro, desactive la clave del producto y borre Tableau del equipo original. Al instalar Tableau en el nuevo equipo, puede activar la clave allí sin ningún problema. Si utiliza licencias basadas en roles, asegúrese de activar una clave de Creator o Explorer o podría perder el acceso de administrador a Tableau. Si va a borrar Tableau Server para volver a instalarlo en el mismo equipo, no tiene que desactivar la clave. Tableau usará la clave cuando se vuelva a instalar. Por ejemplo, si va a mover Tableau de una unidad de un equipo a otra unidad del mismo equipo. Para obtener más información sobre cómo desactivar una clave de producto, consulte la sección sobre [tsm licenses deactivate](https://help.tableau.com/current/server/es-es/cli_licenses_tsm.htm#TSMDeactivate).

Cuando elimina Tableau Server mediante el script obliterate, tiene la opción de desactivar y eliminar la información de clave de producto Tableau con un conmutador "`-l`". De esta forma, se desactivará y se eliminará toda la información de licencia de Tableau, incluido Tableau Desktop, si se ha instalado. Si sabe que desea desactivar la clave, se recomienda desactivarla _antes_ de ejecutar el script. Para obtener más información, consulte [Eliminar Tableau Server del equipo](https://help.tableau.com/current/server/es-es/remove_tableau.htm).