---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: bef0b98c080306ce0147bc117ead7e80349e14e916ac9e52af0da4d340428516
title: Mover Tableau Server a otra unidad
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server-linux/server_move_location.md
canonical_url: https://help.tableau.com/current/server-linux/es-es/server_move_location.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 253e0f3abe4f36d1acc503569ee64f4da3b67ed9b9b254cc47dcb11467441b05
description: Move Tableau Server to another drive on Windows.
---
[Saltar al contenido principal](#main-content)

# Mover Tableau Server a otra unidad

Si necesita pasar Tableau Server a una unidad diferente (si una nueva directiva requiere que no tenga datos de aplicación en la unidad del sistema, por ejemplo, o si se queda sin espacio en la unidad original), puede hacerlo siguiendo el procedimiento que se describe a continuación. Estos pasos son un ejemplo para mover Tableau Server de una unidad a otra en el mismo equipo y es posible que no refleje exactamente su instalación y configuración. Para obtener instrucciones sobre cómo pasar Tableau Server a un equipo nuevo, consulte [Migrar a hardware nuevo](https://help.tableau.com/current/server-linux/es-es/upgrade_migrate.htm).

## Antes de empezar

Antes de empezar, compruebe que:

- Dispone de una copia de seguridad actual de los datos y activos de la instalación existente así como de una exportación de configuración. Los necesitará para restaurar su instalación de Tableau Server en la nueva unidad. Para obtener más información acerca de la creación de una copia de seguridad, consulte [Realizar una copia de seguridad y restauración completa de Tableau Server](https://help.tableau.com/current/server-linux/es-es/backup_restore.htm).
    
    Solo puede efectuar una restauración de copias de seguridad que tengan el mismo tipo de almacén de identidades que el servidor en ejecución. Por ejemplo, las copias de seguridad de un servidor mediante la autenticación local se pueden restaurar en un Tableau Server inicializado con la autenticación local, pero las copias de seguridad de un servidor mediante la autenticación con Active Directory no se pueden restaurar en un servidor inicializado con la autenticación local.
- Tiene acceso al equipo Tableau Server con una cuenta que pertenezca al grupo `tsmadmin` . Aquí es donde trabajará y necesita iniciar sesión en el equipo con una cuenta que pertenezca al grupo `tsmadmin` .
- Tiene una copia del programa de instalación para la versión de Tableau Server que va a mover. La necesita para instalar Tableau Server en la nueva unidad.
- Conoce los métodos de autenticación que usa su instalación actual. Por ejemplo, si Tableau Server está configurado para SSL, SAML o Kerberos, necesitará realizar una copia de seguridad del certificado relacionado o los archivos keytab por separado y, a continuación, copiarlos en la nueva unidad después de reinstalar Tableau Server.
- Conozca y comprenda cualquier configuración y configuración inicial del nodo en su instalación actual.

Cuando esté listo para pasar Tableau Server a otra unidad y hacer una copia de seguridad completa de los datos y todos los recursos y guardarlos en una ubicación segura en un equipo diferente:

1. Abra sesión de terminal en el nodo inicial con una cuenta que pertenezca al grupo `tsmadmin`.
2. Ejecute el script `tableau-server-obliterate`:
    
    sudo /opt/tableau/tableau\_server/packages/scripts.<version\_code>/tableau-server-obliterate -a -y -y -y 
    
    Si tiene una instalación de varios nodos (distribuida) de Tableau Server, ejecute el script tableau-server-obliterate en cada nodo del clúster.
3. Reinicie el equipo en el que haya ejecutado el script `tableau-server-obliterate`.
4. Instale e inicialice Tableau Server en el directorio nuevo. Para obtener más detalles, consulte [Instalar e inicializar TSM](https://help.tableau.com/current/server-linux/es-es/setup.htm).
5. [Activar y registrar Tableau Server](https://help.tableau.com/current/server-linux/es-es/activate.htm).
6. (Opcional). [Configurar el firewall local](https://help.tableau.com/current/server-linux/es-es/config_firewall_linux.htm).
7. (Opcional). Verifique LDAP.
8. Arranque Tableau Server. Consulte [Configurar los ajustes de nodo iniciales](https://help.tableau.com/current/server-linux/es-es/config_general.htm).
9. Copie el archivo de copia de seguridad _.tsbak_ en la ubicación de la carpeta especificada por la variable `basefilepath.backuprestore`. De forma predeterminada, es el siguiente: `/var/opt/tableau/tableau_server/data/tabsvc/files/backups/`
    
    **Nota:** Puede cambiar la ubicación del archivo de copia de seguridad. Para obtener más información, consulte [tsm File Paths](https://help.tableau.com/current/server-linux/es-es/cli_default_filepaths_tsm.htm).
10. Detenga Tableau Server:
    
    `tsm stop`
11. Restaure los activos y la copia de seguridad de los datos de Tableau Server guardados anteriormente. Esto incluye la restauración de la base de datos y cualquier activo que se deba restaurar manualmente.
    
    Para obtener más información, consulte [Restauración de la funcionalidad básica de Tableau Server](https://help.tableau.com/current/server-linux/es-es/backup_restore.htm#Restorin).
12. Inicie Tableau Server:
    
    tsm start

## Activación de la clave de producto de Tableau Server

Puede activar la misma clave de producto de Tableau Server hasta tres veces. Así, puede probar Tableau Server (en un entorno aislado o de garantía de calidad), así como usar Tableau en producción. Para maximizar las activaciones, debe desactivar la clave de su producto al borrar Tableau Server de un equipo, a menos que vaya a volver a instalar Tableau en el mismo equipo. Así, puede usar la activación en un equipo diferente. Por ejemplo, si mueve Tableau Server de un equipo o máquina virtual a otro, desactive la clave del producto y borre Tableau del equipo original. Al instalar Tableau en el nuevo equipo, puede activar la clave allí sin ningún problema. Si utiliza licencias basadas en roles, asegúrese de activar una clave de Creator o Explorer o podría perder el acceso de administrador a Tableau. Si va a borrar Tableau Server para volver a instalarlo en el mismo equipo, no tiene que desactivar la clave. Tableau usará la clave cuando se vuelva a instalar. Por ejemplo, si va a mover Tableau de una unidad de un equipo a otra unidad del mismo equipo. Para obtener más información sobre cómo desactivar una clave de producto, consulte la sección sobre [tsm licenses deactivate](https://help.tableau.com/current/server-linux/es-es/cli_licenses_tsm.htm#TSMDeactivate).

Cuando elimina Tableau Server mediante el script obliterate, tiene la opción de desactivar y eliminar la información de clave de producto Tableau con un conmutador "`-l`". De esta forma, se desactivará y se eliminará toda la información de licencia de Tableau, incluido Tableau Desktop, si se ha instalado. Si sabe que desea desactivar la clave, se recomienda desactivarla _antes_ de ejecutar el script. Para obtener más información, consulte [Eliminar Tableau Server del equipo](https://help.tableau.com/current/server-linux/es-es/remove_tableau.htm).