---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 282467f200fdf02b74334beba1ab583d0e232db0d276eee84f35100c0d355a9e
title: Realizar una copia de seguridad y restauración completa de Tableau Server
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server-linux/backup_restore.md
canonical_url: https://help.tableau.com/current/server-linux/es-es/backup_restore.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1c586125d7b9bd652ac3170ee7df82302ee7e03a7793556b8ffb74e574433d1b
description: Perform a full backup and restore of Tableau Server topology, configuration, and repository data.
---
[Saltar al contenido principal](#main-content)

# Realizar una copia de seguridad y restauración completa de Tableau Server

Para realizar una copia de seguridad de su implementación de Tableau Server, puede llevar a cabo los siguientes pasos: En concreto, estos pasos describen cómo recuperar un clon de un servidor a partir de una colección de datos y recursos de respaldo.

**Nota:** Es posible que el proceso de realizar una copia de seguridad tarde mucho tiempo. Como no pueden llevarse a cabo otras operaciones mientras se ejecuta la copia de seguridad, se recomienda realizarla durante horas no comerciales.

## Tipos de datos de respaldo

Existen dos tipos de datos de copia de seguridad que puede generar Tableau Server. Le recomendamos que efectúe copias de seguridad periódicas de cada tipo en el caso de que deba restaurar un servidor en un escenario de recuperación:

- **Los datos administrados por** Tableau Server**:** se componen del repositorio o la base de datos PostgreSQL de Tableau y del Almacén de archivos, que contienen metadatos de libros de trabajo y de usuarios, archivos de extracción de datos y datos de configuración del sitio. Al utilizar TSM para crear una copia de seguridad, todos estos datos se guardan en un archivo con la extensión .tsbak. Se hace una copia de seguridad de estos datos con el comando `[tsm maintenance backup](https://help.tableau.com/current/server-linux/es-es/cli_maintenance_tsm.htm#tsm)`.
    
    > [!IMPORTANT]
    > 
    > **Nota:** Cuando se configura un Almacén de archivos externo, no puede usar el comando `tsm maintenance backup` para hacer una copia de seguridad de los datos de Tableau Server. Para obtener información sobre cómo realizar una copia de seguridad de estos datos, consulte [Copia de seguridad y restauración con un Almacén de archivos externo](https://help.tableau.com/current/server-linux/es-es/server_external_filestore_storage_backup_restore.htm).
    
    - Solo puede efectuar una restauración de copias de seguridad que tengan el mismo tipo de almacén de identidades que el servidor en ejecución. Por ejemplo, las copias de seguridad de un servidor mediante la autenticación local se pueden restaurar en un Tableau Server inicializado con la autenticación local, pero las copias de seguridad de un servidor mediante la autenticación con Active Directory no se pueden restaurar en un servidor inicializado con la autenticación local.
    - Solo puede restaurar un archivo de copia de seguridad a una versión de Tableau Server que sea igual o más reciente que la versión en la que se creó el archivo. No puede restaurar a una versión anterior de Tableau.
    - **Importante:** Si realiza actualizaciones Azul/Verde o actualiza manualmente Tableau Server 2021.4 (o anterior) usando el método de [tsm maintenance (backup y restore)](https://help.tableau.com/current/server-linux/es-es/cli_maintenance_tsm.htm), debe habilitar `legacy-identity-mode` antes de poder restaurar a Tableau Server 2022.1 (o posterior). Para obtener más información, consulte [Solucionar problemas con la migración de identidades](https://help.tableau.com/current/server-linux/es-es/identity_migration_troubleshoot.htm).
    - A partir de la versión 2022.3, no se admiten las copias de seguridad creadas con tabadmin ("copias de seguridad anteriores a TSM"). No puede restaurar una copia de seguridad anterior a TSM a Tableau Server 2022.3 o posterior.
- Datos de configuración y topología: incluyen la mayoría de la información de configuración del servidor necesaria para recuperar totalmente un servidor. SMTP, las alertas y algunos activos de autenticación son ejemplos de datos de configuración que se pueden exportar para hacer una copia de seguridad. Los datos de topología definen cómo están configurados los procesos de Tableau Server en las implementaciones de servidor de un solo sitio y en las implementaciones de varios nodos. Se hace una copia de seguridad de los datos de configuración y topología con el comando `[tsm settings export](https://help.tableau.com/current/server-linux/es-es/cli_settings_tsm.htm#TSMExport)`.

**Nota:** Puede cambiar el valor predeterminado de la ruta de archivo utilizada por el comando `[tsm maintenance backup](https://help.tableau.com/current/server-linux/es-es/cli_maintenance_tsm.htm#tsm)`. Para obtener más información, consulte [tsm File Paths](https://help.tableau.com/current/server-linux/es-es/cli_default_filepaths_tsm.htm).

## Copia de seguridad de los recursos que requieren un proceso manual

Algunos datos de configuración no se incluyen en el comando `tsm settings export`, por lo que se deben documentar y restaurar manualmente. Los siguientes datos de configuración se excluyen de la operación `tsm settings export`. El proceso de mantenimiento de copia de seguridad debe incluir la documentación de los siguientes datos de configuración de Tableau Server:

- Cuentas de usuario del sistema. El programa de instalación de Tableau Server crea una cuenta de usuario sin privilegios, `tableau`. Esta cuenta se usa para obtener acceso a recursos de Tableau Server. Esta cuenta se puede cambiar durante la configuración. Si no la ha modificado, no es necesario documentarla.
- Pertenencia a un grupo TSM. Tableau Server crea dos grupos: `tableau` y `tsmadmin`. Si configuró grupos alternativos en el momento de instalar Tableau Server, deberá documentar los nombres de los grupos.
    
    En todos los casos debe documentar las cuentas de usuario pertenecientes en esos grupos. Para ver la pertenencia de un grupo, ejecute el comando `grep <group_name> /etc/group`.
- Configuración de la implementación del servicio de coordinación. Si ejecuta un clúster de varios nodos, documente aquellos nodos que ejecutan el proceso Servicios de coordinación. Para ver la configuración del proceso de los nodos, ejecute `tsm topology list-nodes -v`.
- Opciones de personalización. Si su organización utiliza logotipos de inicio de sesión o de encabezado personalizados para las páginas web de Tableau Server, deberá incluir una copia de estos recursos con el portafolio de respaldo. Consulte [tsm customize](https://help.tableau.com/current/server-linux/es-es/cli_customize.htm).
- La mayoría de los activos de autenticación. Aunque las ubicaciones de los archivos pueden incluirse en un archivo exportado `settings.json` TSM no realiza copias de seguridad de la mayoría de los archivos de certificados, archivos de claves, archivos keytab u otros activos relacionados con la autenticación. Verifique que no sea necesario volver a crear ninguno de estos activos que está intentando mover.
    
    Hay tres excepciones:
    
    - Se realiza una copia de seguridad del certificado público y de la clave privada de la base de datos interna de PostgreSQL (si está activada).
    - Se realiza una copia de seguridad del certificado y la clave del SSL externo y se incluyen en los datos de configuración.
    - Se realiza una copia de seguridad del certificado personalizado instalado por [tsm security custom-cert add](https://help.tableau.com/current/server-linux/es-es/cli_security_tsm.htm#custom-cert-add) (si se ha añadido).
    
    No obstante, no se efectúa una copia de seguridad de los demás recursos relativos a la autenticación. Por ejemplo, si ha habilitado el acceso a la base de datos PostgreSQL con el comando [tsm data-access repository-access enable](https://help.tableau.com/current/server-linux/es-es/cli_data-access.htm#repository-access-enable), recuerde documentar los pares de nombre/contraseña de cada cuenta que haya configurado, ya que no se realiza ninguna copia de seguridad de estas credenciales. El certificado y la clave para SSL mutua no se incluyen en la copia de seguridad.
- Recursos de LDAP. TSM no hace ninguna copia de seguridad de archivos keytab, archivos de configuración u otros recursos relativos a LDAP.

Los secretos del servidor interno y las contraseñas de repositorios son configuraciones de cifrado que no se exportan. No obstante, no es necesario documentar los valores de configuración. Se crearán secretos nuevos como parte del proceso de restauración al inicializar la instancia nueva.

## Respaldo de Tableau Server para la recuperación

Tableau Server incluye comandos que se ejecutan para generar datos de respaldo para Tableau Server.

**Nota:** Al realizar una copia de seguridad de Tableau Server en Linux, el usuario sin privilegios debe tener acceso de escritura al recurso compartido de la red en el que se escriben los archivos de copia de seguridad. De lo contrario, el proceso de creación de la copia de seguridad no se realizará correctamente.

Para realizar una copia de seguridad de los datos de topología y configuración del servidor, use el comando [tsm settings](https://help.tableau.com/current/server-linux/es-es/cli_settings_tsm.htm).

1. Tanto los datos de topología como de configuración se incluyen al ejecutar el comando `[tsm settings export](https://help.tableau.com/current/server-linux/es-es/cli_settings_tsm.htm#TSMExport)`. Los datos se exportan en un archivo JSON. Especifique el nombre y la ubicación del archivo JSON ejecutando el siguiente comando:
    
    `tsm settings export -f <filename>.json`
    
    **Nota:** Como la copia de seguridad contiene secretos, se recomienda cifrarla y almacenarla en una ubicación segura. Para obtener más información sobre los secretos de Tableau Server, consulte [Administrar secretos del servidor](https://help.tableau.com/current/server-linux/es-es/security_secret_storage.htm).
2. Haga una copia de seguridad de los datos del repositorio y del almacén de archivos. Se hace una copia de seguridad de los datos de repositorio con el comando `[tsm maintenance backup](https://help.tableau.com/current/server-linux/es-es/cli_maintenance_tsm.htm#tsm)`. Especifique el nombre y la ubicación del archivo de respaldo ejecutando el siguiente comando:
    
    `tsm maintenance backup -f <filename>.tsbak -d`
    
    El archivo de copia de seguridad se ensambla en una ubicación temporal en el directorio de datos y, a continuación, se escribe en el directorio definido en la variable TSM `basefilepath.backuprestore` :
    
    `` `/var/opt/tableau/tableau_server/data/tabsvc/files/backups/` ```<filename>.tsbak`
    
    Para obtener más información sobre los directorios en los que se guardan las copias de seguridad, consulte [tsm File Paths](https://help.tableau.com/current/server-linux/es-es/cli_default_filepaths_tsm.htm). **Nota:** Incluso cuando se cambia la ubicación de copia de seguridad, el proceso de copia de seguridad utiliza una ubicación temporal en el directorio de datos para ensamblar el archivo de copia de seguridad.
    
    > [!IMPORTANT]
    > 
    > **Nota:** Cuando el Almacén de archivos está configurado como externo a Tableau Server, no puede utilizar el comando de copia de seguridad tsm maintenance backup para realizar una copia de seguridad de los datos de Tableau Server. Para obtener más información sobre cómo realizar una copia de seguridad de estos datos, consulte [Copia de seguridad y restauración con un Almacén de archivos externo](https://help.tableau.com/current/server-linux/es-es/server_external_filestore_storage_backup_restore.htm).

## Restauración de la funcionalidad básica de Tableau Server

En el siguiente procedimiento se utilizan los recursos de las dos secciones anteriores para volver a generar un servidor de Tableau Server en un escenario de recuperación.

**Nota**: si necesita restaurar únicamente el repositorio en un servidor de Tableau Server funcional, consulte [Restaurar a partir de una copia de seguridad](https://help.tableau.com/current/server-linux/es-es/db_restore.htm#db). Si ejecuta una implementación distribuida y se ha producido un error en el nodo inicial, consulte [Recuperación a partir de un error de un nodo inicial](https://help.tableau.com/current/server-linux/es-es/distrib_ha_init_node_fail.htm).

Los datos de la copia de respaldo de la configuración y topología deben ser de Tableau Server en Linux. No puede restaurar datos de configuración de un archivo de copia de seguridad que se generase en Tableau Server en Windows. Para restaurar una copia de seguridad de Tableau Server en Windows en Tableau Server en Linux, consulte [Migrar Tableau Server de Windows a Linux](https://help.tableau.com/current/server-linux/es-es/restore_from_backup_linux.htm).

Debe tener los siguientes recursos preparados:

- Datos de topología y de configuración: se trata del archivo JSON generado mediante el comando `tsm settings export`.
- Archivo de respaldo de repositorio: se trata del archivo con la extensión .tsbak generado mediante el comando `tsm maintenance backup`.
    
    Solo puede efectuar una restauración de copias de seguridad que tengan el mismo tipo de almacén de identidades que el servidor en ejecución. Por ejemplo, las copias de seguridad de un servidor mediante la autenticación local se pueden restaurar en un Tableau Server inicializado con la autenticación local, pero las copias de seguridad de un servidor mediante la autenticación con Active Directory no se pueden restaurar en un servidor inicializado con la autenticación local.
    
    Si usa `tsm maintenance restore` para restaurar los datos de Tableau, los archivos de extracción de datos y el contenido de la base de datos PostgreSQL se sobrescribirán con el contenido del archivo de copia de seguridad (`.tsbak`). Si ejecuta una instalación distribuida de Tableau Server, realice la restauración en el nodo que ejecuta TSM Controller (este suele ser el nodo inicial).
- Recursos de respaldo: estos recursos incluyen la lista de configuraciones documentadas, tal y como se detalla en la sección anterior.

Para restaurar una versión de Tableau Server independiente

1. En el equipo en el que desea restaurar Tableau Server, [Instalar e inicializar TSM](https://help.tableau.com/current/server-linux/es-es/setup.htm). Si su organización ha utilizado cuentas de usuario del sistema no predeterminadas, como se describe en una sección anterior de este tema, deberá especificar los usuarios en este paso.
2. [Activar y registrar Tableau Server](https://help.tableau.com/current/server-linux/es-es/activate.htm).
3. (Opcional). [Configurar el firewall local](https://help.tableau.com/current/server-linux/es-es/config_firewall_linux.htm).
4. (Opcional). Verifique LDAP.
5. Arranque Tableau Server. Consulte [Configurar los ajustes de nodo iniciales](https://help.tableau.com/current/server-linux/es-es/config_general.htm).
6. Importe los datos de topología y de configuración. Copie el archivo JSON de respaldo de topología y configuración en el equipo. Importe el archivo JSON ejecutando el siguiente comando:
    
    `tsm settings import -f <filename>.json`
7. (Opcional). Aplique los cambios pendientes. En una línea de comandos, ejecute:
    
    `tsm pending-changes apply`
8. Reinicie Tableau Server. En una línea de comandos, ejecute:
    
    `tsm restart`
9. Restaure los datos de repositorio. Consulte [Restaurar a partir de una copia de seguridad](https://help.tableau.com/current/server-linux/es-es/db_restore.htm#db).
10. (Opcional). Vuelva a rellenar la pertenencia a un grupo TSM. Añada usuarios a los grupos con este comando:
    
    `sudo usermod -G <group_name> -a <username>`

Para restaurar un clúster de Tableau Server

1. En el nodo inicial, [Instalar e inicializar TSM](https://help.tableau.com/current/server-linux/es-es/setup.htm). Si su organización ha utilizado cuentas de usuario del sistema no predeterminadas, como se describe en una sección anterior de este tema, deberá especificar los usuarios en este paso.
2. En el nodo inicial, [Activar y registrar Tableau Server](https://help.tableau.com/current/server-linux/es-es/activate.htm).
3. (Opcional). En el nodo inicial, [Configurar el firewall local](https://help.tableau.com/current/server-linux/es-es/config_firewall_linux.htm).
4. En el nodo inicial verifique LDAP (opcional) e inicialice Tableau Server. Consulte [Configurar los ajustes de nodo iniciales](https://help.tableau.com/current/server-linux/es-es/config_general.htm).
5. En el nodo inicial, ejecute `tsm topology nodes get-bootstrap-file --file <path\file>.json`.
6. Copie el archivo bootstrap.json en todos los nodos adicionales del clúster.
7. En cada nodo adicional del clúster:

1. Instale el paquete Tableau Server.
2. Vaya al directorio de scripts.
3. Inicie la comunicación entre el nodo inicial y el nodo adicional:
    
    `sudo ./initialize-tsm -b <path-to-bootstrap>.json -u <admin-user-on-first-node> --accepteula`

9. En el nodo inicial, ejecute `tsm topology list-nodes -v` y compruebe que los nombres de los nodos no han cambiado en la configuración de topología exportada. _Si han cambiado los nombres de los nodos, actualice manualmente la configuración de topología con los nuevos nombres, o configure manualmente los procesos._
10. El proceso de Controlador de clúster es necesario en todos los nodos y debe agregarse explícitamente. Desde el nodo inicial, agregue una instancia del Controlador de clúster a cada nodo adicional, donde `<nodeID>` es el ID de uno de los nodos adicionales. Agregue el proceso a cada nodo por separado. En este ejemplo, estamos agregando el Controlador de clúster a los nodos 2 y 3:
    
    tsm topology set-process -n node2 -pr clustercontroller -c 1
    tsm topology set-process -n node3 -pr clustercontroller -c 1
    tsm pending-changes apply
11. En el nodo inicial, [Implementar un conjunto de Servicio de coordinación.](https://help.tableau.com/current/server-linux/es-es/distrib_ha_zk.htm). La configuración del conjunto debe coincidir con la configuración anterior.
12. En el nodo inicial, importe la topología y los datos de configuración. Copie el archivo JSON de respaldo de topología y configuración en el equipo. Importe el archivo JSON ejecutando el siguiente comando:
    
    `tsm settings import -f <filename>.json`
13. En el nodo inicial, aplique los cambios pendientes. En una línea de comandos, ejecute:
    
    `tsm pending-changes apply`
14. En el nodo inicial, restaure Tableau Server. En una línea de comandos, ejecute:
    
    `tsm restart`
15. En el nodo inicial, restaure los datos de repositorio. Consulte [Restaurar a partir de una copia de seguridad](https://help.tableau.com/current/server-linux/es-es/db_restore.htm#db).
16. En el nodo inicial, vuelva a rellenar la pertenencia a un grupo TSM. Añada usuarios a los grupos con este comando:
    
    `sudo usermod -G <group_name> -a <username>`

## Restauración de otras funcionalidades

Si el servidor anterior estaba configurado con las siguientes funcionalidades, deberá volver a habilitarlas y configurarlas en el servidor restaurado:

- **Soluciones de autenticación:** SSL externo, OpenID, SAML (a nivel de servidor y de sitio) y autenticación de confianza. Consulte [Autenticación](https://help.tableau.com/current/server-linux/es-es/security_auth.htm). Los archivos de certificado, los archivos de clave y otros activos para estas soluciones no se incluyen en la copia de seguridad y deben reconfigurarse en el servidor restaurado.
    
    - **Más información sobre SSL externo:** El certificado y la clave para SSL externo se incluyen en los datos de configuración de la copia de seguridad y se restauran automáticamente. Sin embargo, debe volver a habilitar y configurar SSL externo en el servidor restaurado. Consulte [Configurar SSL para tráfico HTTP externo a y desde Tableau Server](https://help.tableau.com/current/server-linux/es-es/ssl_config.htm).
    - **Más información sobre SAML:** Consulte el artículo de conocimientos sobre la reconfiguración de SAML después de una restauración: [“No se puede iniciar Tableau Server debido al error "No se pudo cargar la clave privada SP desde nuestra configuración SAML" después de restaurar desde una copia de seguridad completa”](https://help.salesforce.com/s/articleView?id=001475210&type=1).
- **Personalizaciones de sitios:** consulte [tsm customize](https://help.tableau.com/current/server-linux/es-es/cli_customize.htm).
- **Habilite el acceso al repositorio de PostgreSQL:** consulte [tsm data-access repository-access enable](https://help.tableau.com/current/server-linux/es-es/cli_data-access.htm#repository-access-enable).

## Volver a cifrar las extracciones una vez finalizada la restauración

Opcionalmente, si está utilizando la función de cifrado de extracciones en reposo, puede volver a cifrar las extracciones si utiliza diferentes claves de cifrado cuando haya terminado de restaurar la copia de seguridad. Consulte [Cifrado de extracciones en reposo](https://help.tableau.com/current/server-linux/es-es/security_ear.htm).

Ejecute `tabcmd reencryptextracts <site-name>` para volver a cifrar extracciones en un sitio dado. Para obtener más información, consulte [reencryptextracts](https://help.tableau.com/current/server-linux/es-es/tabcmd_cmd.htm#reencryptextracts_tabcmd). Ejecute este comando en todos los sitios en los que almacene extracciones cifradas. Dependiendo del número de extracciones cifradas en el sitio, esta operación podría consumir una importante carga de procesamiento del servidor. Considere la posibilidad de llevar a cabo esta operación fuera del horario laboral.