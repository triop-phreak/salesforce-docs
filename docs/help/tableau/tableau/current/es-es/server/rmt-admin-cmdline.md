---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3b070541b700df1c950fec6a06f9b1690cd1d4bcf0c767fab36dfa9f04529538
title: Utilidad de línea de comandos rmtadmin
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server/rmt-admin-cmdline.md
canonical_url: https://help.tableau.com/current/server/es-es/rmt-admin-cmdline.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 42075a2441482a160a63c975477511879174eb15770d0f1fcc45678e18e766fe
description: Reference for the rmtadmin command line utility in the Resource Monitoring Tool.
products:
  - Tableau Advanced Management
---
[Saltar al contenido principal](#main-content)

# Utilidad de línea de comandos rmtadmin

Resource Monitoring Tool incluye una interfaz de línea de comandos `rmtadmin.cmd`, ubicada en la carpeta de instalación. La carpeta de instalación predeterminada es:

- Servidor de RMT: `%PROGRAMFILES%\Tableau\Tableau Resource Monitoring Tool\Master`
- Agente: `%PROGRAMFILES%\Tableau\Tableau Resource Monitoring Tool\agent`

**Nota:** Debe ejecutar la línea de comandos como administrador para que estos comandos se ejecuten correctamente.

> `rmtadmin` se incluye tanto en la instalación del **servidor de RMT** como en la del **agente**. Algunos comandos pueden variar en función de si emplea la utilidad de línea de comandos `rmtadmin` del servidor de RMT o del agente. Por ejemplo, el comando `users` solo funciona desde el _servidor de RMT_. El comando `ziplogs` está disponible en todas partes, pero solo incluye los archivos de registro de la aplicación en la que se ejecuta el comando.

A continuación se muestran los comandos que se pueden usar con la línea de comandos `rmtadmin`:

**Nota:** Los comandos `rmtadmin` utilizan parámetros de posición y opciones.  
Los parámetros posicionales deben especificarse utilizando solo los valores. No es necesario especificar la palabra clave real. La palabra clave de opción y el valor deben especificarse con un signo igual.  
Ejemplo:  
`rmtadmin <command> <positional parameter value> --<option keyword>**=**<value>`

- [rmtadmin add-user](#rmtadmin_add-user)
- [rmtadmin agents](#rmtadmin_agents)
- [rmtadmin bootstrap-file](#rmtadmin_bootstrap_file)
- [rmtadmin cleanup](#rmtadmin-cleanup)
- [rmtadmin create-admin-user](#rmtadmin-create-admin-user)
- [rmtadmin create-env](#rmtadmin-create-env)
- [rmtadmin delete-env](#rmtadmin-delete-env)
- [](#rmtadmin-data-access)[rmtadmin data-access](#rmtadmin-data-access)
- [rmtadmin delete-env-data](#rmtadmin_delete_env_data)
- [rmtadmin delete-server](#rmtadmin-delete-server)
- [rmtadmin delete-server-data](#rmtadmin-delete-server-data)
- [rmtadmin delete-user](#rmtadmin_delete-user)
- [rmtadmin deregister-agent](#rmtadmin-deregister-agent)
- [rmtadmin environments](#rmtadmin-environments)
- [rmtadmin get](#rmtadmin_get)
- [rmtadmin get-user](#rmtadmin_get-user)
- [rmtadmin help](#rmtadmin_help)
- [](#rmtadmin_master_setup)[rmtadmin master-setup](#rmtadmin_master_setup)
- [rmtadmin passwd](#rmtadmin_passwd)
- [rmtadmin query](#rmtadmin_query)
- [rmtadmin register](#rmtadmin_register)
- [rmtadmin restart](#rmt_restart)
- [rmtadmin rotate-mq-certificate](#rmtadmin_rotate_mq_cert-agent)
- [rmtadmin rotate-mq-certificates](#rmtadmin_rotate_mq_certs)
- [rmtadmin servers](#rmtadmin-servers)
- [rmtadmin service-setup](#rmtadmin-service-setup)
- [rmtadmin set](#rmtadmin_set)
- [rmtadmin start](#rmtadmin_start)
- [rmtadmin stop](#rmtadmin_stop)
- [rmtadmin status](#rmtadmin_status)
- [rmtadmin test-env](#rmtadmin_test_env)
- [rmtadmin update-baseline](#rmtadmin-update-baseline)
- [rmtadmin update-env](#rmtadmin-update-env)
- [rmtadmin users](#rmtadmin_users)
- [rmtadmin version](#rmtadmin_version)
- [rmtadmin ziplogs](#rmtadmin_ziplogs)

En un esfuerzo por alinearnos con los valores de igualdad de nuestra empresa, hemos cambiado la terminología no inclusiva siempre que sea posible. Debido a que el cambio de términos en ciertos lugares puede causar un cambio radical, mantenemos la terminología existente. Por lo tanto, puede seguir viendo los términos en los comandos y opciones de la CLI, las carpetas de instalación y los archivos de configuración y otras instancias. Para obtener más información, consulte [Acerca de la ayuda de Tableau](https://help.tableau.com/current/tableau/es-es/about-tableau-help.htm).

## rmtadmin add-user

**Nota:** se ha añadido en la versión 2024.2

Crea una cuenta de usuario con el nombre de usuario indicado si no existe ninguno.

**Este comando solo funciona en el servidor de RMT.**

### Sinopsis

`rmtadmin add-user [options][global option]`

### Opciones

\--username

El nombre de usuario de la cuenta del nuevo usuario que se va a añadir.

\--auth-mode

El modo de autenticación para la nueva cuenta de usuario. El valor puede ser `Local` o `Delegated`.

\--password

La contraseña de la cuenta del usuario. Solo es necesario si el modo de autenticación es `Local`.

\--password-file

La ruta al archivo que contiene la contraseña de la cuenta de usuario. Puede usar esto si no desea escribir la contraseña directamente y tener la contraseña almacenada en un archivo al que se puede acceder. Solo es necesario si el modo de autenticación es local.

Roles

\--download-log-bundles

Opcional. Otorga al usuario el privilegio de descargar paquetes de registros.

\--download-tds-files

Opcional. Otorga al usuario el privilegio de descargar archivos TDS.

\--generate-chargeback-report

Opcional. Otorga al usuario el privilegio de generar un informe de devolución de cargo.

\--environment-management

Opcional. Otorga al usuario el privilegio de administrar el entorno.

\--user-management

Opcional. Otorga al usuario el privilegio de administrar usuarios.

\--webhook-management

Opcional. Otorga al usuario el privilegio de administrar webhook.

**Ejemplo:**

rmtadmin add-user --username=<username> --password=<password> --auth-mode=<Local|Delegated> --download-log-bundles=\[T|F\] --download-tds-files=\[T|F\] --generate-chargeback-report=\[T|F\] --environment-management=\[T|F\] --user-management=\[T|F\] --webhook-management=\[T|F\]

**Nota**: El modo de autenticación local está deshabilitado si la clave de configuración `DisableLocalAuthentication` se establece como True.

## rmtadmin agents

**Nota:** Se ha añadido en la versión 2021.2

Enumera todos los agentes registrados en los nodos de Tableau Server para todos los entornos.

Esto es útil para ver dónde está instalado el agente de Resource Monitoring Tool en Tableau Server.

**Este comando solo funciona en el servidor de RMT.**

### Sinopsis

`rmtadmin agents [options][global option]`

### Opciones

\--env

Opcional: use esta opción para ver la lista de agentes para el entorno específico. Este es el identificador generado por el sistema. Puede encontrar esto en **Admin** >**Environments** **\>** **Edit Environment**. En esta página, en la sección **Environment Details**, verá el identificador del entorno.

\--keys

Opcional: incluye la clave del agente en la salida.

**Ejemplo:**`rmtadmin agents --env=<myenvironmentidentifier> --keys`

## rmtadmin bootstrap-file

**Nota:** Se ha añadido en la versión 2021.2

Crea y guarda el archivo bootstrap utilizado para registrar agentes en los nodos de Tableau Server.

El archivo bootstrap se creará y guardará en la ruta absoluta o relativa especificada. Las rutas relativas se resuelven en el directorio de trabajo actual.

**Este comando solo funciona en el servidor de RMT.**

### Sinopsis

`rmtadmin bootstrap-file [options][global option]`

### Opciones

\--env

Requerido. Este es el identificador generado por el sistema. Puede encontrar esto en **Admin** >**Environments** **\>** **Edit Environment**. En esta página, en la sección **Environment Details**, verá el identificador del entorno.  
El agente en un nodo de Tableau Server solo puede registrarse en un entorno a la vez.

\--filename

Opcional. La ruta absoluta o relativa, incluido el nombre del archivo. Las rutas relativas se resuelven en el directorio de trabajo actual. Si no se especifica, se utiliza el nombre de archivo de salida predeterminado.

\--force

Opcional. Sobrescribe el archivo existente del mismo nombre.

**Ejemplo:**`rmtadmin bootstrap-file --env=<myenvironmentidentifier>`

## rmtadmin cleanup

**Nota:** Se ha añadido en la versión 2021.2

Elimina los archivos de registro que tienen más de un cierto número de días. De forma predeterminada, elimina los archivos de registro de más de 31 días.

**Este comando funciona tanto en el servidor de RMT como en el agente.**

**Nota:** Si el los procesos de Resource Monitoring Tool se están ejecutando, el comando no limpiará los archivos de registro activos. Si desea asegurarse de que se eliminen todos los archivos, deberá detener RMT con el comando [rmtadmin\_stop](#rmtadmin_stop) y luego ejecutar la limpieza con el siguiente comando: `rmtadmin cleanup --log-files-retention=0` y, por último, reiniciar los procesos con el comando [rmtadmin\_start.](#rmtadmin_start)

### Sinopsis

`rmtadmin cleanup [option][global option]`

### Opción

\--log-files-retention

Opcional. Elimina los archivos de registro anteriores al número de días especificado.

**Ejemplo:**`rmtadmin cleanup --log-files-retention=<number of days>`

## rmtadmin create-admin-user

**Versión**: se añadió en la versión 2022.1

Crea un usuario administrador inicial si no existen otros usuarios.

**Nota:** A partir de la versión 2023.1, puede crear varios usuarios administradores.

**Este comando solo funciona en el servidor de RMT.**

### Sinopsis

`rmtadmin create-admin-user [options][global option]`

### Opciones

\--username

Opcional. El nombre de usuario de la cuenta del usuario administrador. Si no se especifica, el valor predeterminado es "admin"

\--password

Requerido. La contraseña de la cuenta del usuario administrador.

\--password-file

Opcional. La ruta al archivo que contiene la contraseña de la cuenta de usuario del administrador. Puede usar esto si no desea escribir la contraseña directamente y tener la contraseña almacenada en un archivo al que se puede acceder.

**Ejemplo:**`rmtadmin create-admin-user --username<admin user name> --password <password for the admin user account>`

## rmtadmin create-env

**Nota:** Se ha añadido en la versión 2021.2

Crea un nuevo entorno.

**Este comando solo funciona en el servidor de RMT.**

### Sinopsis

`rmtadmin create-env [options][global option]`

### Opciones

<table style="width: 100%;" class="simple-table"><colgroup><col style="width: 115px;"><col><col><col style="width: 234px;"></colgroup><thead><tr><th>Opción</th><th>¿Obligatorio?</th><th>Predeterminado</th><th>Descripción</th></tr></thead><tbody><tr><td>--name</td><td>Sí</td><td>n/d</td><td>El nombre del entorno.</td></tr><tr><td>--gateway-url</td><td><p>Sí</p><p>&nbsp;</p></td><td>n/d</td><td><p>URL utilizada para acceder a la puerta de enlace de Tableau Server.</p></td></tr><tr><td>--version</td><td>Sí</td><td>n/d</td><td>Versión de Tableau Server que este entorno supervisará.</td></tr><tr><td>--non-interactive</td><td><p>No</p><p></p></td><td>Las indicaciones interactivas están habilitadas de forma predeterminada.</td><td>Desactiva todas las indicaciones interactivas.</td></tr><tr><td>--no-test</td><td><p>No</p><p></p></td><td>La prueba de conexión de API y repositorio está habilitada de forma predeterminada.</td><td>Desactiva las conexiones de repositorio y API de prueba.</td></tr><tr><td>--api-username</td><td>No</td><td>Nulo</td><td>Nombre de usuario de la cuenta utilizada para conectarse a las API de Tableau Server. La cuenta de usuario debe ser un administrador de Tableau Server con acceso a todos los sitios de Tableau Server.</td></tr><tr><td>--api-password</td><td><p>No</p><p>(Si especifica el nombre de usuario de la API de Tableau, deberá proporcionar la contraseña o especificar la ruta del archivo y el archivo que tiene la contraseña).</p></td><td><p>Nulo</p></td><td><p>Contraseña de la cuenta de usuario de la API de Tableau Server utilizada para conectarse a las API de Tableau Server.</p></td></tr><tr><td>--api-password-file</td><td>No</td><td>Nulo</td><td>La ruta al archivo y el nombre del archivo que contiene la contraseña de la cuenta de usuario de la API de Tableau Server.</td></tr><tr><td>--repository-server</td><td>Sí</td><td><p>Nulo</p></td><td>Este es el nombre del servidor para la base de datos PostgreSQL que se instala con Tableau Server.</td></tr><tr><td>--repository-database</td><td>Sí</td><td>Nulo</td><td>Este es el nombre de la base de datos PostgreSQL que se instala con Tableau Server.</td></tr><tr><td>--repository-port</td><td>Sí</td><td>Nulo</td><td>El número de puerto de la base de datos del repositorio de Tableau Server.</td></tr><tr><td>--repository-username</td><td>Sí</td><td>Nulo</td><td><p>Nombre de usuario utilizado para conectarse a la base de datos PostgreSQL instalada con el repositorio de Tableau Server.</p><p><span class="mc-variable Variables.PT_server variable">Resource Monitoring Tool</span> accede al repositorio de Tableau Server directamente por razones de rendimiento. Para hacerlo posible, el acceso al repositorio debe estar habilitado y debe establecerse una contraseña para el usuario <b>readonly</b> de la base de datos. Para obtener información detallada, consulte <a href="https://help.tableau.com/current/server/es-es/perf_collect_server_repo.htm#Get" class="xref">Habilitar acceso al repositorio de Tableau Server</a>.</p></td></tr><tr><td>--repository-password</td><td>Sí</td><td>Nulo</td><td><p>Contraseña de la cuenta de usuario utilizada para conectarse a la base de datos PostgreSQL que se instala con Tableau Server.</p><p><span class="mc-variable Variables.PT_server variable">Resource Monitoring Tool</span> accede al repositorio de Tableau Server directamente por razones de rendimiento. Para hacerlo posible, el acceso al repositorio debe estar habilitado y debe establecerse una contraseña para el usuario <b>readonly</b> de la base de datos. Para obtener información detallada, consulte <a href="https://help.tableau.com/current/server/es-es/perf_collect_server_repo.htm#Get" class="xref">Habilitar acceso al repositorio de Tableau Server</a>.</p></td></tr><tr><td>--repository-password-file</td><td>No, pero es obligatorio si no proporciona la contraseña en el símbolo del sistema o en un script directamente.</td><td>Nulo</td><td>La ruta que incluye el nombre del archivo donde se usa la contraseña de la cuenta de usuario para conectarse a la base de datos PostgreSQL que está instalada con Tableau Server.</td></tr><tr><td>--repository-ssl-mode</td><td><p>No</p></td><td>Prefer</td><td><p>Modo SSL del repositorio de Tableau Server:</p><p><b>Prefer</b> SSL o <b>Require</b> SSL para configurar conexiones SSL al repositorio de Tableau.</p><p><b>Disable</b> para no utilizar nunca SSL para establecer conexiones con el repositorio de Tableau Server.</p></td></tr><tr><td>--repository-ssl-thumbprint</td><td><p>No</p></td><td>Nulo</td><td>Al configurar Tableau Server PostgreSQL para permitir conexiones directas, Tableau Server crea un certificado y claves. Puede elegir proporcionar la huella digital generada por Tableau Server para el certificado o copiar el archivo <b>server.crt</b> en el equipo del servidor de Resource Monitoring Tool. Si decide copiar el archivo de certificado, no tiene que proporcionar la huella digital. Para obtener más información, consulte <a href="https://help.tableau.com/current/server/es-es/ssl_config_direct_cx.htm" class="xref">Configurar la SSL de Postgres para permitir las conexiones directas desde los clientes</a>.</td></tr></tbody></table>

**Ejemplo:**`rmtadmin create-env --name=<myenvironment> --api-username=<TableauServer API user name> --api-password=<password for the Tableau Server API user account> --gateway-url <Tableau Server Gateway URL> --version <Tableau Server version>`

## rmtadmin data-access

**Nota:** Se ha añadido en la versión 2022.3

Habilita o deshabilita el acceso a la base de datos PostgreSQL. Nota: Se requiere acceso a la base de datos PostgreSQL a partir de la versión 2022.3 para Resource Monitoring Tool para recopilar con éxito todos los datos de supervisión de Tableau Server.

**Este comando solo funciona en el servidor de RMT**

**Nota:** La base de datos PostgreSQL debe reiniciarse para que esta configuración surta efecto.

### Sinopsis

`rmtadmin data-access [positional parameter][options] [global option]`

### Parámetro de posición

mode

Requerido. El modo que debe usarse para el acceso remoto a datos a la base de datos PostgreSQL. Los valores deben ser uno de: _None_, _ReadOnly_, _Admin_. Cuando se establece en _None_, el acceso a los datos está deshabilitado. ReadOnly y Admin especifican qué cuenta de usuario usar para acceder a la base de datos.

### Opciones

\--

**Ejemplo:**

`rmtadmin data-access ReadOnly`

`rmtadmin restart --db`

## rmtadmin delete-env

**Nota:** Se ha añadido en la versión 2021.2

Elimina un entorno específico y todos los datos que se han recopilado para ese entorno. También elimina la conexión y la información de topología sobre Tableau Server que el entorno está supervisando y cancela el registro de todos los agentes de Resource Monitoring Tool.

**Este comando solo funciona en el servidor de RMT.**

### Sinopsis

`rmtadmin delete-env [positional parameter][options] [global option]`

### Parámetro de posición

env

Requerido. Este es el identificador generado por el sistema. Este es el identificador generado por el sistema. Puede encontrar esto en **Admin** >**Environments** **\>** **Edit Environment**. En esta página, en la sección **Environment Details**, verá el identificador del entorno.

### Opciones

\--confirm

Opcional. Confirme que desea eliminar el entorno. Si no proporciona esta opción, se le solicitará que confirme la acción.

\--skip-agent-disconnect

Opcional. Omite la desconexión del agente y continúa cancelando el registro del agente. Utilice esta opción si cree que el agente es inaccesible; por ejemplo, si se eliminó el nodo de Tableau Server o si se desinstaló el agente en ese nodo.

**Ejemplo:**`rmtadmin delete-env <myenvironmentidentifier>`

## rmtadmin delete-env-data

Elimina permanentemente todos los datos relacionados con Tableau Server recopilados para un entorno concreto. La configuración del entorno, la información de Tableau Server y los registros de los agentes no se eliminan.

Es útil para borrar todos los datos en un entorno sin eliminar el propio entorno. Una vez eliminados los datos existentes, se seguirán procesando los nuevos datos enviados por los agentes.

**Este comando solo funciona en el servidor de RMT.**

### Sinopsis

`rmtadmin delete-env-data [positional parameter][option][global option]`

### Parámetro de posición

env

El identificador del entorno para el que se deben eliminar los datos. Este es el identificador generado por el sistema. Puede encontrar esto en **Admin** >**Environments** **\>** **Edit Environment**. En esta página, en la sección **Environment Details**, verá el identificador del entorno.

### Opción

\--confirm

Opcional. Confirme que desea eliminar los datos del entorno. Si no proporciona esta opción, se le solicitará que confirme la acción.

**Ejemplo:**`rmtadmin delete-env-data <myenvironmentidentifier>`

## rmtadmin delete-server

**Nota:** Se ha añadido en la versión 2021.2

Elimina la información de configuración del nodo de Tableau Server del entorno, cancela el registro del agente en ese nodo y elimina todos los datos de supervisión recopilados específicamente para ese nodo.

**Este comando solo funciona en el servidor de RMT.**

### Sinopsis

`rmtadmin delete-server [options][global option]`

### Opciones

\--env

Requerido. El identificador del entorno al que está conectado el nodo de Tableau Server. Este es el identificador generado por el sistema. Puede encontrar esto en **Admin** >**Environments** **\>** **Edit Environment**. En esta página, en la sección **Environment Details**, verá el identificador del entorno.

\--hostname

Necesario para eliminar información sobre un host o más conectados al entorno, si no se especifica **\--all.**

Este es el nombre del equipo del nodo de Tableau Server. Utilice comas para separar varios valores si especifica más de un nombre de host.

\--all

Opcional, pero obligatorio si no se especifica **\--hostname.**

Elimina la información de todos los nodos de Tableau Server conectados al entorno.

\--skip-agent-disconnect

Opcional. Omite la desconexión del agente y continúa cancelando el registro del agente. Utilice esta opción si el agente es inaccesible, por ejemplo, si el nodo se eliminó de Tableau Server o si el agente se desinstaló en ese nodo.

\--confirm

Confirme que desea eliminar toda la información sobre el nodo de Tableau Server. Si no proporciona esta opción, se le solicitará que confirme la acción.

**Ejemplo:**`rmtadmin delete-server --hostname=<machine name of the Tableau Server node>`

## rmtadmin delete-server-data

**Nota:** Se ha añadido en la versión 2021.2

Elimina los datos recopilados de uno o más nodos de Tableau Server. Los datos eliminados solo pertenecen a los nodos que se especifican. Si especifica _all_, se eliminarán todos los datos recopilados de todos los nodos. La configuración del entorno, la información de Tableau Server y los registros de agentes no se eliminarán.

**Este comando solo funciona en el servidor de RMT.**

### Sinopsis

`rmtadmin delete-server-data [options][global option]`

### Opciones

\--env

Requerido. El identificador del entorno al que está conectado el nodo de Tableau Server. Este es el identificador generado por el sistema. Puede encontrar esto en **Admin** >**Environments** **\>** **Edit Environment**. En esta página, en la sección **Environment Details**, verá el identificador del entorno.

\--hostname

Necesario para eliminar información sobre un host o más conectados al entorno, si no se especifica **\--all.**

Este es el nombre del equipo del nodo de Tableau Server. Utilice comas para separar varios valores si especifica más de un nombre de host.

\--all

Opcional, pero obligatorio si no se especifica **\--hostname.**

Elimina los datos de supervisión de todos los nodos de Tableau Server conectados al entorno.

\--confirm

Confirme que desea eliminar todos los datos de supervisión de los nodos de Tableau Server. Si no proporciona esta opción, se le solicitará que confirme la acción.

**Ejemplo:**`rmtadmin delete-server-data --env=<myenvironmentidentifier> --all`

## rmtadmin delete-user

**Nota:** se ha añadido en la versión 2024.2

Elimina la cuenta de usuario con el nombre de usuario indicado si existe.

**Este comando solo funciona en el servidor de RMT.**

### Sinopsis

`rmtadmin delete-user [options][global option]`

### Opciones

\--username

El nombre de usuario de la cuenta de usuario que se va a eliminar

**Ejemplo:**

rmtadmin delete-user --username=<username> 

## Anular el registro de rmtadmin

**Nota:** Se ha añadido en la versión 2021.2

Anula el registro del agente del entorno. Ya no se recopilarán los datos de supervisión de este nodo. Los datos existentes se conservarán y no se eliminarán.

**Este comando solo funciona cuando se ejecuta en el agente de RMT. Ejecútelo en el agente cuyo registro desea anular.**

### Sinopsis

`rmtadmin deregister [options]`

### Opciones

\--confirm

Opcional. Confirme que desea anular el registro del agente. Esto omite el mensaje de confirmación.

\--ignore-master-errors

Opcional. Ignora cualquier error que ocurra al comunicarse con el servidor RTM durante este proceso.

**Ejemplo:**`rmtadmin deregister --confirm`

## rmtadmin deregister-agent

**Nota:** Se ha añadido en la versión 2021.2

Anula el registro del agente especificado en el entorno. Ya no se recopilarán los datos de supervisión de este nodo. Los datos existentes se conservarán y no se eliminarán.

**Este comando solo funciona cuando se ejecuta en el servidor RMT.**

### Sinopsis

`rmtadmin deregister-agent [options][global option]`

### Opciones

\--env

Obligatorio si no se especifica **\--key.**

Este es el identificador del entorno donde el agente está registrado actualmente. Este es el identificador generado por el sistema. Este es el identificador generado por el sistema. Puede encontrar esto en **Admin** >**Environments** **\>** **Edit Environment**. En esta página, en la sección **Environment Details**, verá el identificador del entorno.

\--key

Opcional si se especifica --env.

Esta es la clave del agente. Use comas para separar varios valores. Puede obtener los valores clave ejecutando el comando [rmtadmin agents.](#rmtadmin_agents)

\--hostname

Opcional. El nombre del equipo del nodo de Tableau Server en el que está instalado el agente. Use comas para separar varios valores.

\--all

Opcional. Utilice esta opción para anular el registro de agentes en todos los nodos.

\--ignore-agent-errors

Opcional. Ignora cualquier error que ocurra si no puede conectarse con los agentes durante este proceso.

\--skip-agent-disconnect

Opcional. Omite la desconexión del agente y sigue anulando el registro del agente. Utilice esta opción si el agente es inaccesible, por ejemplo, si el nodo se eliminó de Tableau Server o si el agente se desinstaló en ese nodo.

\--confirm

Opcional. Confirme que desea anular el registro de los agentes. Si no proporciona esta opción, se le solicitará que confirme la acción.

**Ejemplo:**`rmtadmin deregister-agent --env=<myenvironmentidentifier> --all`

## rmtadmin environments

**Nota:** Se ha añadido en la versión 2021.2

Enumera todos los entornos en el servidor Resource Monitoring Tool.

**Este comando solo funciona en el servidor de RMT.**

### Sinopsis

`rmtadmin environments [global option]`

## rmtadmin get

Obtiene el valor actual de una clave de configuración especificada.

Este comando se puede utilizar tanto en el servidor de RMT como en el agente.

### Sinopsis

`rmtadmin get <config.key> [global option]`

### Parámetro de posición

clave

Nombre de la clave de configuración.

**Ejemplo:** `rmtadmin get db:database`

### Claves de configuración admitidas

<table><colgroup><col><col><col><col><col></colgroup><thead><tr class="header"><th>Clave</th><th>Tipos de datos</th><th>Se aplica a</th><th>DEFAULT</th><th>Descripción</th></tr></thead><tbody><tr class="even"><td><code>auth:disableLocalAuthentication</code></td><td>Booleano</td><td>Servidor de RMT</td><td>FALSE</td><td>Si es TRUE, no se permite la creación de usuarios con modo de autenticación como local. Añadido en la versión 2024.2</td></tr><tr class="even"><td><code>auth:disableUserManagementUI</code></td><td>Booleano</td><td>Servidor de RMT</td><td>FALSE</td><td>Si se establece en TRUE, no se permite la administración de usuarios desde la interfaz de usuario. Añadido en la versión 2024.2</td></tr><tr class="even"><td><code>db:cleanup:batchSize</code><p>&nbsp;</p></td><td>Entero</td><td>Servidor de RMT</td><td>100&nbsp;000</td><td>El número máximo de filas eliminadas por lote durante las operaciones de limpieza de PostgreSQL. Añadido en la versión 2025.3.4</td></tr><tr class="even"><td><code>db:database</code></td><td>Cadena</td><td>Servidor de RMT</td><td>tabrmtdb</td><td>Nombre de la base de datos de PostgreSQL que utiliza RMT.</td></tr><tr class="even"><td><code>db:readOnlyUsername</code></td><td>Cadena</td><td>Servidor de RMT</td><td>readonly</td><td>Nombre de usuario de una cuenta de usuario de PostgreSQL que solo tiene acceso de solo lectura a los datos de RMT.</td></tr><tr class="even"><td><code>db:readOnlyPassword</code></td><td>Cadena</td><td>Servidor de RMT</td><td>Generado por el programa de instalación.</td><td>Contraseña del usuario de solo lectura de PostgreSQL.</td></tr><tr class="even"><td><code>monitoring:antiDomainLockoutEnabled</code></td><td>Booleano</td><td>Servidor de RMT</td><td>TRUE</td><td>Cuando se establece en TRUE (el valor predeterminado), la función antibloqueo de dominio está habilitada. Añadido en la versión 2025.1.1. Esta funcionalidad le permite configurar RMT para que deje de intentar iniciar sesión antes de que se bloquee el dominio.</td></tr><tr class="even"><td><code>monitoring:antiDomainLockoutTimeSeconds</code></td><td>Entero</td><td>Servidor de RMT</td><td>600</td><td>El tiempo durante el cual se limitarán todos los intentos de Tableau Server antes de intentar la conexión de nuevo. Añadido en la versión 2025.1.1.</td></tr><tr class="even"><td><code>monitoring:antiDomainMaxFailedLoginAttempts</code></td><td>Entero</td><td>Servidor de RMT</td><td>3</td><td>El umbral de intentos de inicio de sesión consecutivos fallidos en Tableau Server para que se active el antibloqueo de dominio. Añadido en la versión 2025.1.1.</td></tr><tr class="even"><td><code>mq:tls:certificateHostName</code></td><td>Cadena</td><td>Servidor de RMT y agente</td><td>n/d</td><td>Nombre del host en el certificado que se va a utilizar al conectarse a RabbitMQ a través de TLS.</td></tr><tr class="even"><td><code>mq:tls:enabled</code></td><td>Booleano</td><td>Servidor de RMT y agente</td><td>FALSE</td><td>Habilitar o deshabilitar la conexión TLS a RabbitMQ.</td></tr><tr class="even"><td><code>mq:port</code></td><td>Entero</td><td>Servidor de RMT y agente</td><td>5672</td><td>Número de puerto del host de RabbitMQ.</td></tr><tr class="even"><td><code>mq:virtualHost</code></td><td>Cadena</td><td>Servidor de RMT y agente</td><td>tabrmt</td><td>Conexión al servidor de RMT o al agente. Para el agente, puede modificar esta configuración registrando el agente con un archivo de arranque. Para el servidor de RMT, el administrador es quien gestiona el valor.</td></tr><tr class="even"><td><code>server:web:responseheader</code></td><td>Cadena</td><td>Servidor de RMT</td><td>&nbsp;</td><td>Consulte un encabezado de respuesta personalizado específico.<p>Para obtener más información, consulte <a href="https://help.tableau.com/current/server/es-es/rmt-response-headers.htm" class="xref">Encabezado de respuesta de Resource Monitoring Tool de Tableau (RMT)</a>.</p></td></tr><tr class="even"><td><code>server:web:responseheaders</code></td><td>Cadena</td><td>Servidor de RMT</td><td>&nbsp;</td><td>Consulte todos los encabezados de respuesta personalizados.<p>Para obtener más información, consulte <a href="https://help.tableau.com/current/server/es-es/rmt-response-headers.htm" class="xref">Encabezado de respuesta de Resource Monitoring Tool de Tableau (RMT)</a>.</p></td></tr><tr class="even"><td><code>server.web.run</code></td><td>Booleano</td><td>Agente</td><td>TRUE</td><td>Habilitar o deshabilitar la interfaz web del agente.</td></tr></tbody></table>

Utilice el comando [set](#heading--set) para cambiar el valor de la configuración actual.

## rmtadmin get-user

**Nota:** se ha añadido en la versión 2024.2

Enumera los detalles de la cuenta de usuario para el nombre de usuario dado si la cuenta de usuario existe. Los detalles incluyen nombre de usuario, modo de autenticación y privilegios de rol.

**Este comando solo funciona en el servidor de RMT.**

### Sinopsis

`rmtadmin get-user [options][global option]`

### Opciones

\--username

El nombre de usuario de la cuenta del usuario.

**Ejemplo:**

rmtadmin get-user --username=<username> 

## rmtadmin help

Muestra ayuda general sobre la interfaz de línea de comandos y los comandos disponibles.

**Este comando se puede utilizar tanto en el servidor de RMT como en el agente.**

### Sinopsis

`rmtadmin help`

Mostrar ayuda e información de uso para un comando determinado:

**Este comando se puede utilizar tanto en el servidor de RMT como en el agente.**

`rmtadmin help [command]`

## rmtadmin master-setup

Configura el servidor de RMT con las opciones especificadas. Se utiliza durante las configuraciones de instalación y después de la instalación.

### Sinopsis

`rmtadmin master-setup [options][global option]`

Las opciones de configuración se enumeran a continuación:

<table style="width: 100%;" class="simple-table"><colgroup><col style="width: 115px;"><col><col><col style="width: 234px;"></colgroup><thead><tr><th>Opción</th><th>¿Obligatorio?</th><th>Predeterminado</th><th>Descripción</th></tr></thead><tbody><tr><td>--admin-password</td><td><p>Sí (solo necesario para la instalación inicial)</p><p>La contraseña se puede proporcionar en la línea de comandos o proporcionar un archivo con la contraseña que se va a utilizar. Si no se proporciona ninguna, se le pedirá que lo haga.</p></td><td>n/d</td><td>La contraseña del usuario administrador.</td></tr><tr><td>--admin-password-file</td><td><p>Sí (solo necesario para la instalación inicial)</p><p>La contraseña se puede proporcionar en la línea de comandos o proporcionar un archivo con la contraseña que se va a utilizar. Si no se proporciona ninguna, se le pedirá que lo haga.</p></td><td>n/d</td><td>La contraseña del usuario administrador.</td></tr><tr><td>--admin-username</td><td>No</td><td>admin</td><td>El nombre de usuario del administrador.</td></tr><tr><td>--skip-admin-creation<p><strong>Añadido:</strong> versión 2020.4.0</p><p><strong>Retirado:</strong>&nbsp;Versión 2022.3.0</p></td><td><p>No</p><p>Esta opción debe utilizarse y usarse únicamente al realizar actualizaciones de configuración después de la instalación.</p><p>En las versiones en las que esta opción es válida (2020.4.0 - 2022.2.x), si no se utiliza durante las actualizaciones de configuración posteriores a la instalación, se producirá un error en el comando y no se realizarán actualizaciones.</p><p>En las versiones 2022.3.0 y posteriores, el comando creará el administrador cuando sea necesario.</p></td><td>False</td><td><p>Omita la creación del usuario y la contraseña del administrador.</p></td></tr><tr><td>--http-port</td><td>No</td><td>80</td><td>&nbsp;</td></tr><tr><td>--require-https</td><td>No</td><td>False</td><td>Redirigir tráfico http a HTTPS.</td></tr><tr><td>--https-certificate-mode</td><td>No</td><td><p>'Default'</p><p>Opciones disponibles:</p><ul><li>Predeterminado</li><li>Tienda (solo Windows)</li><li>Local</li></ul></td><td><p>El tipo de búsqueda de certificado que se va a realizar para el certificado HTTPS.</p><p><b>Predeterminado:</b> este modo utiliza el certificado autofirmado predeterminado proporcionado por el instalador.</p><p><b>Almacenar:</b> permite introducir la huella digital de un certificado en el almacén de certificados de Windows.</p><p><b>Local:</b> permite especificar un certificado basado en archivos en la carpeta <b>config</b>.</p></td></tr><tr><td>--https-certificate-store-thumbprint</td><td>No</td><td>Nulo</td><td>El certificado HTTPS hash/thumbprint que se va a buscar en el modo de certificado 'store'.</td></tr><tr><td>--https-certificate-local-name</td><td>No</td><td><p>Nulo</p><p>Nota: Si no se especifica, <span class="mc-variable Variables.PT_server variable">Resource Monitoring Tool</span> se instala con un certificado autofirmado y utilizará ese certificado para las comunicaciones HTTPS.</p></td><td>El nombre del archivo de certificado HTTPS.</td></tr><tr><td>--https-certificate-local-password</td><td>No</td><td>Nulo</td><td>La contraseña que se usará para el certificado HTTPS.</td></tr><tr><td>--https-certificate-local-password-file</td><td>No</td><td>Nulo</td><td>La ruta de acceso al archivo que contiene la contraseña que se usará para el certificado HTTPS.</td></tr><tr><td>--confirm</td><td>No</td><td>Solicitar confirmación.</td><td>Confirma el reinicio del servidor de RMT.</td></tr><tr><td>--host</td><td><p>No</p><p class="note"><b>Nota:</b> No se recomienda cambiar este valor.</p></td><td>Valor de configuración actual o nombre del equipo.</td><td>La dirección URL preferida para acceder al servidor de Resource Monitoring Tool. El servidor escuchará todas las direcciones IP independientemente del nombre de host.</td></tr><tr><td>--db-config=external</td><td>No</td><td>Ninguno.<br>Esto solo se usa cuando el repositorio está configurado de forma externa al servidor RMT.</td><td>Use esto para configurar RMT Server para usar un repositorio externo. No necesita especificar esto si desea que la base de datos PostgreSQL se instale localmente.</td></tr><tr><td>--db-server</td><td>No</td><td>Valor de configuración actual o valor predeterminado del instalador.</td><td><p>Este es el nombre del servidor para la base de datos PostgreSQL que se instala con el <span class="mc-variable Variables.PT_server variable">Resource Monitoring Tool</span>.</p><p>Si utiliza un repositorio externo alojado en AWS RDS, este debería ser el nombre de la instancia de RDS.</p></td></tr><tr><td><p>--db-ssl-mode</p><p>Versión: se ha añadido en la versión 2023.1.0</p></td><td>No</td><td><code>Prefer</code></td><td><p>Esto determina el cifrado SSL/TLS para la conexión con la base de datos PostgreSQL que se instala con <span class="mc-variable Variables.PT_server variable">Resource Monitoring Tool</span>.</p><p>Las opciones son <code>Prefer </code> (valor predeterminado), <code>VerifyCA</code> y <code>VerifyFull</code>. Para obtener más información, consulte <a href="https://www.npgsql.org/doc/security.html?tabs=tabid-1#encryption-ssltls" target="_blank">Npgsql documentation</a>.</p></td></tr><tr><td>--db-port</td><td>No</td><td>Valor de configuración actual o valor predeterminado del instalador.</td><td>Número de puerto del servidor de la base de datos.</td></tr><tr><td>--db-username</td><td>No</td><td>Valor de configuración actual o valor predeterminado del instalador.</td><td><p>Nombre de usuario utilizado para conectarse a la base de datos PostgreSQL instalada con el <span class="mc-variable Variables.PT_server variable">Resource Monitoring Tool</span>.</p><p>Si está utilizando un repositorio externo alojado en AWS RDS, debería ser "postgres".</p></td></tr><tr><td>--db-password</td><td>No</td><td>Valor de configuración actual o valor predeterminado del instalador.</td><td><p>Contraseña de la cuenta de usuario utilizada para conectarse a la base de datos PostgreSQL que se instala con el <span class="mc-variable Variables.PT_server variable">Resource Monitoring Tool</span>.</p><p>Si utiliza un repositorio externo alojado en AWS RDS, esta es la contraseña de usuario que creó al crear la instancia de RDS.</p></td></tr><tr><td>--mq-config=external</td><td>No</td><td>Ninguno <br>Esta opción solo se especifica cuando el servicio de mensajería está alojado fuera del servidor RMT.</td><td>Esta opción configura el servidor RMT para usar un servicio de mensajería Rabbit MQ externo.</td></tr><tr><td>--mq-server</td><td>No</td><td>Valor de configuración actual o valor predeterminado del instalador.</td><td>El nombre del servidor de cola de mensajes.</td></tr><tr><td>--mq-port</td><td>No</td><td>Valor de configuración actual o valor predeterminado del instalador.</td><td>El puerto de la cola de mensajes.</td></tr><tr><td>--mq-vhost</td><td>No</td><td>Valor de configuración actual o valor predeterminado del instalador.</td><td>El host virtual de la cola de mensajes.</td></tr><tr><td>--mq-username</td><td>No</td><td>Valor de configuración actual o valor predeterminado del instalador.</td><td>El nombre de usuario utilizado para conectarse a la cola de mensajes.</td></tr><tr><td>--mq-password</td><td>No</td><td>Valor de configuración actual o valor predeterminado del instalador.</td><td>La contraseña de la cuenta de usuario utilizada se conecta a la cola de mensajes.</td></tr><tr><td>--mq-enable-tls</td><td>No</td><td>Valor de configuración actual o <b>false</b>.</td><td>Requiere conexión TLS para conectarse a la cola de mensajes.</td></tr><tr><td>--mq-tls-certificate-host</td><td>No</td><td>Valor de configuración actual o <b>null</b>.</td><td>El nombre canónico del servidor de cola de mensajes. Estedebe coincidir con el nombre del certificado.</td></tr><tr><td>--password-salt</td><td>No</td><td>Aleatorio</td><td><p>Método salt que se usará para cifrar la contraseña.</p><p>Esto se aplica a las cuentas de usuario local creadas en el <span class="mc-variable Variables.PT_server variable">Resource Monitoring Tool</span>.</p></td></tr><tr><td>--password-min-length</td><td>No</td><td>Valor de configuración actual o <b>10</b>.</td><td><p>La longitud mínima de la contraseña.</p><p>Esto se aplica a las cuentas de usuario local creadas en el <span class="mc-variable Variables.PT_server variable">Resource Monitoring Tool</span>.</p></td></tr><tr><td>--password-min-numeric</td><td>No</td><td>Valor de configuración actual o <b>1</b>.</td><td><p>Los caracteres numéricos mínimos requeridos en la contraseña.</p><p>Esto se aplica a las cuentas de usuario local creadas en el <span class="mc-variable Variables.PT_server variable">Resource Monitoring Tool</span>.</p></td></tr><tr><td>--password-min-special</td><td>No</td><td>Valor de configuración actual o <b>1</b>.</td><td><p>Los caracteres especiales mínimos requeridos en la contraseña.</p><p>Esto se aplica a las cuentas de usuario local creadas en el <span class="mc-variable Variables.PT_server variable">Resource Monitoring Tool</span>.</p></td></tr><tr><td>--password-min-latin</td><td>No</td><td>Valor de configuración actual o <b>5</b>. </td><td><p>Los caracteres latinos mínimos requeridos en la contraseña.</p><p>Esto se aplica a las cuentas de usuario local creadas en el <span class="mc-variable Variables.PT_server variable">Resource Monitoring Tool</span>.</p></td></tr><tr><td>--password-require-mixed-case</td><td>No</td><td>Valor de configuración actual o <b>true</b>.</td><td><p>Requiere caracteres de mayúsculas y minúsculas mixtos en las contraseñas.</p><p>Esto se aplica a las cuentas de usuario local creadas en el <span class="mc-variable Variables.PT_server variable">Resource Monitoring Tool</span>.</p></td></tr><tr><td>--auth-timeout-minutes</td><td>No</td><td>Valor de configuración actual o <b>240</b>.</td><td>La cantidad de minutos antes de que caduque la autenticación de usuario para la sesión.</td></tr><tr><td>--auth-sliding-expiration</td><td>No</td><td>Configuración actual o <b>true</b>.</td><td>Si se restablece o no el período de tiempo de espera de autenticación con la actividad del usuario.</td></tr></tbody></table>

**Ejemplos:**

**Para especificar la contraseña de administrador:** `rmtadmin master-setup --admin-password=<password> --skip-admin-creation`

**Para actualizar el puerto después de la instalación:** `rmtadmin master-setup --http-port=8000 --skip-admin-creation`

## rmtadmin passwd

Restablece la contraseña para una cuenta de usuario específica de Resource Monitoring Tool.

Este comando solo funciona en el servidor de RMT.

### Sinopsis

`rmtadmin passwd [positional parameter][global option]`

### Parámetro de posición

nombre de usuario

Nombre del usuario para el que desea cambiar la contraseña.

**Ejemplo:** `rmtadmin passwd <username>`

## rmtadmin query

Ejecuta una consulta SQL sin procesar en la base de datos de Resource Monitoring Tool y guarda los resultados en un archivo de salida.

**Este comando solo funciona en el servidor de RMT.**

### Sinopsis

`rmtadmin query [positional parameter][options] [global option]`

### Parámetro de posición

sql

Texto del comando SQL que se está ejecutando. Puede proporcionar varios comandos SQL. Para utilizar un archivo con los comandos SQL, utilice **@** como prefijo del nombre del archivo.

### Opciones

\--outfile=VALUE

Nombre del archivo ZIP que desea generar con los resultados de la consulta. El nombre predeterminado es _queryresults.zip_

\--force

Sobrescribe el archivo existente.

\--timeout=VALUE

Tiempo de espera para la consulta. Se debe especificar en segundos.

\--commit

Confirma los cambios realizados por el comando SQL en la base de datos. De forma predeterminada, el comando SQL se ejecuta como una transacción, pero se revierte al finalizar.

**Ejemplo:** `rmtadmin query <SQLCommand> --outfile=<path and the output file name>`

## rmtadmin register

**Nota:** Se ha añadido en la versión 2020.2

Registra el agente mediante un archivo de arranque. El archivo bootstrap se puede descargar mediante el comando [rmtadmin bootstrap-file](#rmtadmin_bootstrap_file).

Este comando solo se puede utilizar en el agente y debe ejecutarse en el equipo donde desea instalar el agente.

### Sinopsis

`rmtadmin register [options][positional parameter] [global option]`

### Parámetro de posición

bootstrap

La ruta de acceso del archivo, incluido el nombre del archivo de arranque.

### Opciones

\--username

Requerido. Nombre del usuario administrador creado durante la instalación del servidor de RMT.

\--password

Requerido. Contraseña de la cuenta de usuario.

\--password-file

Ruta que incluye el nombre del archivo que contiene la información de la contraseña. La contraseña se puede proporcionar en la línea de comandos o en un archivo que contenga la contraseña. Si no se proporciona ninguna, se le pedirá que lo haga.

\--server-name

Nombre del nodo donde se va a instalar el agente El valor predeterminado es el nombre del equipo si no se especifica ningún otro.

\--server-description

Descripción personalizada para el servidor.

**Ejemplo:** `rmtadmin register <bootstrap file name and path> --server-name=<server name>`

## rmtadmin restart

Reinicia las aplicaciones de Resource Monitoring Tool. Cuando se ejecuta desde el equipo donde está instalado el servidor de RMT, reinicia la aplicación del servidor de RMT. Cuando se ejecuta en un nodo donde está instalado el agente, reinicia solo la aplicación del agente en ese nodo en particular.

Este comando se puede ejecutar tanto en el servidor de RMT como en el agente.

**Nota:** El servidor de RMT no admite reinicios de agentes remotos. La opción `--agent` solo funciona localmente en un nodo de agente. Si tiene varios agentes, debe ejecutar `rmtadmin restart --agent` (o `rmtadmin restart`) directamente en cada equipo host del agente.

### Sinopsis

`rmtadmin restart [options] [global option]`

### Opciones

Si no se especifica ninguna opción, el comando actúa como si se utilizara `-all`:

**Servidor de RMT:**

\--all

Reinicia todos los servicios.

Reinicia el servidor de RMT:

\--mq

Reinicia el servicio de cola de mensajes.

\--db

Reinicia el servicio de base de datos.

**Agente:**

\--agent

Reinicia el servicio del agente que se ejecuta en el equipo.

**Ejemplo:** `rmtadmin restart --db`

## rmtadmin rotate-mq-certificate

Rota el certificado del cliente de la cola de mensajes del agente en el equipo de este. Ejecute este comando después de ejecutar `rmtadmin rotate-mq-certificate` en el equipo del servidor.

Este comando se debe ejecutar desde el agente RMT.

### Sinopsis

`rmtadmin rotate-mq-certificate [options] [positional parameter]`

### Parámetro de posición

bootstrap

La ruta de acceso del archivo, incluido el nombre del archivo de arranque.

### Opciones

\--username

Requerido. El nombre de usuario del servidor principal.

\--password

Requerido. Contraseña de la cuenta de usuario del servidor principal.

\--password-file

Ruta que incluye el nombre del archivo que contiene la información de la contraseña del servidor principal. La contraseña se puede proporcionar en la línea de comandos o en un archivo que contenga la contraseña. Si no se proporciona ninguna, se le pedirá que lo haga.

\--confirm-restart

Confirma el reinicio del servicio y omite el mensaje de confirmación.

## rmtadmin rotate-mq-certificates

Rota los certificados de cliente y servidor de cola de mensajes en el equipo del servidor.

Este comando se debe ejecutar tanto desde el servidor RMT.

### Sinopsis

`rmtadmin rotate-mq-certificates [options]`

### Opciones

\--confirm-restart

Confirma el reinicio del servicio y omite el mensaje de confirmación.

## rmtadmin servers

**Nota:** Se ha añadido en la versión 2021.2

Enumera todos los nodos de Tableau Server en todos los entornos o en un entorno específico.

**Este comando solo funciona en el servidor de RMT.**

### Sinopsis

`rmtadmin servers [positional parameter][global option]`

### Parámetro de posición

env

Opcional. Especifique el identificador del entorno para obtener una lista de los nodos de Tableau Server registrados en ese entorno. Este es el identificador generado por el sistema. Puede encontrar esto en **Admin** >**Environments** **\>** **Edit Environment**. En esta página, en la sección **Environment Details**, verá el identificador del entorno.

## rmtadmin service-setup

**Nota:** Se ha añadido en la versión 2021.4 Se usa para instalar o actualizar las credenciales de usuario para los servicios de Resource Monitoring Tool, incluidos el servidor RMT, el agente, Rabbit MQ y la base de datos PostgreSQL. Esto es útil para actualizar la información del servicio después de la instalación.

**Este comando funciona tanto en el servidor RMT como en el agente instalados en Windows.**

### Sinopsis

`rmtadmin service-setup [positional parameter][options][global option]`

### Parámetro de posición

Se debe especificar al menos uno de los siguientes valores:

all

Actualiza todos los servicios disponibles. Se puede ejecutar tanto en RMT como en agente. Cuando se ejecuta en un nodo de Tableau Server, actualiza el agente en ese nodo.

master

Actualiza el servidor RMT.

agent

Actualiza el agente. Solo se puede ejecutar en el agente (nodo de Tableau Server).

db

Actualiza el servicio de base de datos. Solo se puede ejecutar en el servidor RMT.

mq

Actualiza el servicio de cola de mensajes. Solo se puede ejecutar en el servidor RMT.

### Opciones

\--confirm

Opcional. Confirme que desea actualizar. Se puede ejecutar tanto en RMT como en agente. Cuando se ejecuta en un nodo de Tableau Server, actualiza el agente en ese nodo.

\--user-type

Requerido para el servidor RMT y agente. El tipo de cuenta que se utiliza para ejecutar el servidor RMT o el agente. Los valores permitidos son:

- Cuenta virtual (solo servidor RMT)
- network-service
- local-system
- local-service
- username (nombre de usuario de la cuenta de usuario local o de dominio)

\--username

Especifica el nombre de usuario de la cuenta. Obligatorio si utiliza una cuenta de usuario local o una cuenta de usuario de dominio.

\--password

Especifica la contraseña de la cuenta. Obligatorio si utiliza una cuenta de usuario local o una cuenta de usuario de dominio.

\--password-file

Opcional. La ruta a la ubicación del archivo, incluido el nombre del archivo donde se almacena la información de la contraseña.

\--append-permissions

Opcional. Agrega nuevos permisos. Use esto si no desea sobrescribir los permisos existentes.

## rmtadmin set

Establece el valor actual de una clave de configuración especificada.

**Este comando funciona tanto en el servidor de RMT como en el agente.**

### Sinopsis

`rmtadmin set [positional parameter] [global option]`

### Parámetros de posición

clave

La clave de configuración para la que desea cambiar el valor.

valor

\--master

El nuevo valor que desea utilizar.

**Ejemplo:** `rmtadmin set mq:port <port number>`, donde mq:port es la clave y el <número de puerto> es el valor.

### Claves de configuración admitidas

<table><colgroup><col><col><col><col><col></colgroup><thead><tr class="header"><th>Clave</th><th>Tipos de datos</th><th>Se aplica a</th><th>DEFAULT</th><th>Descripción</th></tr></thead><tbody><tr class="even"><td><code>auth:disableLocalAuthentication</code></td><td>Booleano</td><td>Servidor de RMT</td><td>FALSE</td><td>Al configurar esto como True, no se permite crear usuarios con modo de autenticación como local. Añadido en la versión 2024.2</td></tr><tr class="even"><td><code>auth:disableUserManagementUI</code></td><td>Booleano</td><td>Servidor de RMT</td><td>FALSE</td><td>Si se establece como True, no se permite la administración de usuarios desde la interfaz de usuario. Añadido en la versión 2024.2</td></tr><tr class="even"><td><code>db:cleanup:batchSize</code><p>&nbsp;</p></td><td>Entero</td><td>Servidor de RMT</td><td>100&nbsp;000</td><td>El número máximo de filas eliminadas por lote durante las operaciones de limpieza de eliminación de PostgreSQL. Aumente este valor para acelerar la limpieza de la base de datos si tiene una instalación muy grande con cientos de miles o millones de filas obsoletas en la base de datos. Añadido en la versión 2025.3.4.</td></tr><tr class="even"><td><code>monitoring:antiDomainLockoutEnabled</code></td><td>Booleano</td><td>Servidor de RMT</td><td>TRUE</td><td>Cuando se establece en TRUE (el valor predeterminado), la función antibloqueo de dominio está habilitada. Añadido en la versión 2025.1.1.</td></tr><tr class="even"><td><code>monitoring:antiDomainLockoutTimeSeconds</code></td><td>Entero</td><td>Servidor de RMT</td><td>600</td><td>El tiempo durante el cual se limitarán todos los intentos de Tableau Server antes de intentar la conexión de nuevo. Añadido en la versión 2025.1.1.</td></tr><tr class="even"><td><code>monitoring:antiDomainMaxFailedLoginAttempts</code></td><td>Entero</td><td>Servidor de RMT</td><td>3</td><td>El umbral de intentos de inicio de sesión consecutivos fallidos en Tableau Server para que se active el antibloqueo de dominio. Añadido en la versión 2025.1.1.</td></tr><tr class="even"><td><code>mq:tls:certificateHostName</code></td><td>Cadena</td><td>Servidor de RMT y agente</td><td>n/d</td><td>Nombre del host en el certificado que se va a utilizar al conectarse a RabbitMQ a través de TLS</td></tr><tr class="even"><td><code>mq:tls:enabled</code></td><td>Booleano</td><td>Servidor de RMT y agente</td><td>FALSE</td><td>Habilitar o deshabilitar la conexión TLS a RabbitMQ</td></tr><tr class="even"><td><code>mq:port</code></td><td>Entero</td><td>Servidor de RMT y agente</td><td>5672</td><td>Número de puerto del host de RabbitMQ.</td></tr><tr class="even"><td><code>server:web:responseheader</code></td><td>Cadena</td><td>Servidor de RMT</td><td>&nbsp;</td><td>Establezca el valor de un encabezado de respuesta personalizado específico.<p>Para obtener más información, consulte <a href="https://help.tableau.com/current/server/es-es/rmt-response-headers.htm" class="xref">Encabezado de respuesta de Resource Monitoring Tool de Tableau (RMT)</a>.</p></td></tr><tr class="even"><td><code>server:web:responseheaders</code></td><td>Cadena</td><td>Servidor de RMT</td><td>&nbsp;</td><td>Establezca los valores de varios encabezados de respuesta personalizados.<p>Para obtener más información, consulte <a href="https://help.tableau.com/current/server/es-es/rmt-response-headers.htm" class="xref">Encabezado de respuesta de Resource Monitoring Tool de Tableau (RMT)</a>.</p></td></tr><tr class="even"><td><code>server.web.run</code></td><td>Booleano</td><td>Agente</td><td>TRUE</td><td>Habilitar o deshabilitar la interfaz web del agente.</td></tr></tbody></table>

### Opciones

\--backup

Crea una copia de seguridad del archivo de configuración antes de realizar cambios.

Utilice el comando [get](#heading--get) para ver el valor de la configuración actual.

## rmtadmin start

Inicia los servicios de Resource Monitoring Tool. Cuando se ejecuta en el servidor de RMT, se iniciará solo el servidor de RMT. Cuando se ejecuta en un agente, se iniciará el agente en el equipo desde el que se ejecuta el comando.

Este comando funciona tanto en el servidor de RMT como en el agente

### Sinopsis

`rmtadmin start [options] [global option]`

### Opciones

Se debe especificar al menos una opción:

**Servidor de RMT:**

\--all

Inicia todos los servicios.

\--master

Inicia el servidor de RMT.

\--mq

Inicia el servicio de cola de mensajes.

\--db

Inicia el servicio de base de datos.

**Agente:**

\--agent

Inicia el servicio del agente que se ejecuta en el equipo.

**Ejemplo:** `rmtadmin start --all`

## rmtadmin status

Comprueba el estado de la aplicación y los servicios en ejecución en el equipo en el que está ejecutando este comando. Para el servidor de RMT, el informe de estado confirma que el servidor de RMT está conectado a la base de datos y a la cola de mensajes. Para el agente, el informe de estado confirma que el agente está conectado al servidor de RMT.

**Este comando se puede ejecutar tanto en el servidor de RMT como en el agente.**

Este comando indica lo siguiente:

- Estado de la aplicación (en ejecución o no)
- Estado de la licencia
- Conexión MQ
- Detalles de la cola
- Memoria utilizada
- Espacio en disco usado
- Versión de Tableau Server en el equipo
- Procesar topología de Tableau Server que se almacena en el archivo de configuración del agente.

A partir de la versión 2024.2.0, cuando se ejecuta en el servidor RMT, el comando devuelve:

- Advertencia de uso de espacio en disco si las tablas de mensajes de la base de datos local utilizan más espacio que el umbral de advertencia (4 GB). Para obtener más información, consulte [Solucionar problemas de advertencias de uso de disco en tablas de mensajería](https://help.tableau.com/current/server/es-es/rmt-troubleshoot-messaging-table-disk-usage-warning.htm)

### Sinopsis

`rmtadmin status [global option]`

## rmtadmin stop

Detiene los servicios de Resource Monitoring Tool. Cuando se ejecuta este comando en el servidor de RMT, solo se detendrá el servidor de RMT. Cuando se ejecuta en un equipo donde está instalado el agente, solo se detendrá el agente en ese equipo.

**Este comando se puede ejecutar tanto en el servidor de RMT como en el agente.**

### Sinopsis

`rmtadmin stop [options] [global option]`

### Opciones

Se debe especificar al menos una opción:

**Servidor de RMT:**

\--all

Detiene todos los servicios.

\--master

Detiene el servidor RMT.

\--mq

Detiene el servicio de cola de mensajes.

\--db

Detiene el servicio de base de datos.

**Agente:**

\--agent

Detiene el servicio del agente que se ejecuta en el equipo.

**Ejemplo:** `rmtadmin stop --db`

## rmtadmin test-env

**Nota:** Se ha añadido en la versión 2021.2

Prueba los distintos puntos de conexión entre Resource Monitoring Tool y Tableau Server. Esto incluye probar la conexión del repositorio de Tableau Server, las conexiones de la API de Tableau Server y capacidades de Advanced Management.

**Este comando solo funciona en el servidor de RMT.**

### Sinopsis

`rmtadmin test-env [positional parameter][global option]`

### Parámetro de posición

\--env

Opcional. El identificador del entorno que el Resource Monitoring Tool está supervisando. Este es el identificador generado por el sistema. Puede encontrar esto en **Admin** >**Environments** **\>** **Edit Environment**. En esta página, en la sección **Environment Details**, verá el identificador del entorno.

\--force

Opcional. Utilice esta opción para actualizar la línea de base inmediatamente, incluso si no hay suficientes datos disponibles. De manera predeterminada, el comando esperará 50 cargas exitosas para calcular la línea de base

## rmtadmin update-baseline

**Nota:** Se añadió en la versión 2021.4.

Actualiza la línea de base para todas las cargas de vista. La línea de base es el percentil 95 de 50 tiempos de carga iniciales correctos para una vista.

**Este comando solo funciona en el servidor de RMT.**

### Sinopsis

`rmtadmin update-baseline [options][global option]`

### Opciones

env

Requerido. Este es el identificador generado por el sistema. Puede encontrar esto en **Admin** >**Environments** **\>** **Edit Environment**. En esta página, en la sección **Environment Details**, verá el identificador del entorno.

## rmtadmin update-env

**Nota:** Se ha añadido en la versión 2021.2

Actualiza la configuración del entorno.

**Este comando solo funciona en el servidor de RMT.**

### Sinopsis

`rmtadmin update-env [options][global option]`

### Opciones

<table style="width: 100%;" class="simple-table"><colgroup><col style="width: 115px;"><col><col style="width: 234px;"></colgroup><thead><tr><th>Opción</th><th>¿Obligatorio?</th><th>Descripción</th></tr></thead><tbody><tr><td>--non-interactive</td><td><p>No</p><p></p></td><td>Desactiva todas las indicaciones interactivas.</td></tr><tr><td>--no-test</td><td><p>No</p><p></p></td><td>Desactiva las conexiones de repositorio y API de prueba.</td></tr><tr><td>--name</td><td>Sí</td><td>El nombre del entorno.</td></tr><tr><td>--id</td><td>No</td><td>Identificador del entorno utilizado en las URL de la interfaz web. <p>Este es el identificador generado por el sistema. Puede encontrar esto en <b>Admin</b> &gt;<b>Environments</b> <b>&gt; </b><b>Edit Environment</b>. En esta página, en la sección <b>Environment Details</b>, verá el identificador del entorno.</p></td></tr><tr><td>--gateway-url</td><td><p>No</p><p>&nbsp;</p></td><td><p>URL utilizada para acceder a la puerta de enlace de Tableau Server.</p></td></tr><tr><td>--version</td><td>No</td><td>Versión de Tableau Server que este entorno supervisará.</td></tr><tr><td>--api-username</td><td>No</td><td>Nombre de usuario de la cuenta utilizada para conectarse a las API de Tableau Server. La cuenta de usuario debe ser un administrador de Tableau Server con acceso a todos los sitios de Tableau Server.</td></tr><tr><td>--api-password</td><td>No</td><td><p>Contraseña de la cuenta de usuario de la API de Tableau Server utilizada para conectarse a las API de Tableau Server.</p></td></tr><tr><td>--api-password-file</td><td>No</td><td>La ruta al archivo que contiene la contraseña de la cuenta de usuario de la API de Tableau Server.</td></tr><tr><td>--repository-server</td><td>No</td><td>Este es el nombre del servidor para la base de datos PostgreSQL que se instala con el <span class="mc-variable Variables.PT_server variable">Resource Monitoring Tool</span>.</td></tr><tr><td>--repository-port</td><td>No</td><td>El número de puerto de la base de datos del repositorio de Tableau Server.</td></tr><tr><td>--repository-username</td><td>No</td><td><p>Nombre de usuario utilizado para conectarse a la base de datos PostgreSQL instalada con el repositorio de Tableau Server.</p><p><span class="mc-variable Variables.PT_server variable">Resource Monitoring Tool</span> accede al repositorio de Tableau Server directamente por razones de rendimiento. Para hacerlo posible, el acceso al repositorio debe estar habilitado y debe establecerse una contraseña para el usuario <b>readonly</b> de la base de datos. Para obtener información detallada, consulte <a href="https://help.tableau.com/current/server/es-es/perf_collect_server_repo.htm#Get" class="xref">Habilitar acceso al repositorio de Tableau Server</a>.</p></td></tr><tr><td>--repository-password</td><td>No</td><td><p>Contraseña de la cuenta de usuario utilizada para conectarse a la base de datos PostgreSQL que se instala con Tableau Server.</p><p><span class="mc-variable Variables.PT_server variable">Resource Monitoring Tool</span> accede al repositorio de Tableau Server directamente por razones de rendimiento. Para hacerlo posible, el acceso al repositorio debe estar habilitado y debe establecerse una contraseña para el usuario <b>readonly</b> de la base de datos. Para obtener información detallada, consulte <a href="https://help.tableau.com/current/server/es-es/perf_collect_server_repo.htm#Get" class="xref">Habilitar acceso al repositorio de Tableau Server</a>.</p></td></tr><tr><td>--repository-password</td><td>No</td><td>La ruta que incluye el nombre del archivo donde se usa la contraseña de la cuenta de usuario para conectarse a la base de datos PostgreSQL que está instalada con Tableau Server.</td></tr><tr><td>--repository-ssl-mode</td><td><p>No</p></td><td><p>Modo SSL del repositorio de Tableau Server:</p><p><b>Prefer</b> SSL o <b>Require</b> SSL para configurar conexiones SSL al repositorio de Tableau.</p><p><b>Disable</b> para no utilizar nunca SSL para establecer conexiones con el repositorio de Tableau Server.</p></td></tr><tr><td>--repository-ssl-thumbprint</td><td><p>No</p></td><td>Al configurar Tableau Server PostgreSQL para permitir conexiones directas, Tableau Server crea un certificado y claves. Puede elegir proporcionar la huella digital generada por Tableau Server para el certificado o copiar el archivo <b>server.crt</b> en el equipo del servidor de Resource Monitoring Tool. Si decide copiar el archivo de certificado, no tiene que proporcionar la huella digital. Para obtener más información, consulte <a href="https://help.tableau.com/current/server/es-es/ssl_config_direct_cx.htm" class="xref">Configurar la SSL de Postgres para permitir las conexiones directas desde los clientes</a>.</td></tr></tbody></table>

**Ejemplo:**`rmtadmin update-env --name=<new name>`

## rmtadmin users

Muestra una lista de las cuentas de usuario de Resource Monitoring Tool.

Este comando solo funciona en el servidor de RMT.

### Sinopsis

`rmtadmin users`

## rmtadmin version

Muestra la información de versión actual para el servidor de RMT cuando se ejecuta en el equipo del servidor de RMT. Muestra la información de versión actual del agente instalado en el equipo desde el que está ejecutando el comando.

**Este comando se puede ejecutar tanto en el servidor de RMT como en el agente.**

### Sinopsis

`rmtadmin version`

## rmtadmin ziplogs

Crea un archivo ZIP que contiene los archivos de registro de Resource Monitoring Tool.

**Este comando funciona tanto en el servidor de RMT como en el agente, pero solo incluye los archivos de registro de la aplicación en la que se ejecuta el comando.**

### Sinopsis

`rmtadmin ziplogs [positional parameter] [option] [global option]`

### Parámetro de posición

filename

Nombre del archivo zip de salida. El nombre predeterminado es log.zip si no se proporciona ningún otro.

### Opción

\--force

Sobrescribe el archivo existente.

**Ejemplo:** `rmtadmin ziplogs <zip file name> --force`

## Opción global

\--help

Muestra la ayuda para el comando.