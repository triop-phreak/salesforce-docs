---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f6813ea3715bf37e5b951c29c725e8e9615fd5b3bfc3e3e346339fc8baa28aaf
title: Administrar secretos del servidor
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server/security_secret_storage.md
canonical_url: https://help.tableau.com/current/server/es-es/security_secret_storage.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 12d50b6df2e37ef1f36f2645b8c8045b8686e8336dffc168cc055b67a11017fe
description: Understand and manage how Tableau Server stores secrets.
---
[Saltar al contenido principal](#main-content)

# Administrar secretos del servidor

Tableau Server necesita almacenar varios secretos que usa para realizar diferentes funciones, como proteger las comunicaciones internas, comunicarse con otras aplicaciones o con el sistema operativo, o proporcionar una comunicación segura con los clientes. En este contexto, el término _secreto_ puede hacer referencia a una contraseña, un token u otra cadena que se use para autenticar una entidad en otra.

Hay dos categorías de secretos que se necesitan para ejecutar Tableau Server. Se diferencian en la forma en que se generan los secretos:

- **Secretos generados por los administradores**. Son credenciales y secretos asociados de la cuenta Ejecutar como usuario y las credenciales SMTP usadas por Tableau Server.
- **Secretos generados automáticamente por diferentes procesos en el sistema**. Por ejemplo, se necesita un secreto para proteger la comunicación entre los procesos de ZooKeeper y el controlador del clúster. También pueden ser diferentes contraseñas necesarias para cada servicio y usuario de programación que se comunica con PostgreSQL.

La mayoría de los secretos están cifrados mientras están en reposo. Cuando se necesita un secreto, se descifra en tiempo de ejecución.

En este tema se describe cómo funciona el almacenamiento de los secretos y lo que necesita realizar para administrar correctamente el almacenamiento de los secretos en Tableau Server.

## Información sobre el funcionamiento del almacenamiento de secretos

Durante la instalación, Tableau Server genera y almacena una clave maestra en un almacén de claves de Java. La clave maestra se usa para cifrar una clave de cifrado de configuración que se usa en todo el sistema.

Al crear o actualizar un secreto, este se cifra con la clave de cifrado de configuración. A continuación, el valor cifrado se almacena con el parámetro de configuración correspondiente en un archivo YAML en el servidor. Los parámetros que contienen un valor cifrado están en el formato `ENC(<encrypted string>)`, donde `<encrypted string>` es una cadena cifrada con codificación Base64.

En tiempo de ejecución, cuando se necesita obtener acceso a un secreto específico, los valores cifrados se leen en la memoria y se descifran con la clave de cifrado de configuración.

Si hubiera cambios pendientes, en los que los secretos se introducen durante un cambio de configuración, toda la transacción se cifra. En este caso, después de introducir un secreto y guardar el cambio pendiente, el secreto se transmite al Servicio de coordinación (mediante SSL cifrado). El Servicio de coordinación cifra el secreto y lo almacena hasta que se aplican los cambios pendientes. Cuando se aplican los cambios, el secreto (aún cifrado) se promueve a la versión de configuración actual.

Tableau Server cifra los secretos con AES de 256 bits en el modo GCM. Las claves usadas para el almacenamiento seguro son distintas de las claves de activos que se usan para cifrar las credenciales de bases de datos incrustadas antes de almacenarlas en el repositorio.

### ¿Quién tiene acceso a la clave maestra?

En una instalación predeterminada, el almacén de claves de Java de Tableau Server se encuentra instalado en la carpeta `\ProgramData\Tableau\Tableau Server\data\tabsvc\crypto\keystores\`. Si ha instalado Tableau en una unidad que no es del sistema, la ruta será `<install drive>:\Tableau\Tableau Server\data\tabsvc\crypto\keystores\`. De forma predeterminada, las cuentas siguientes tienen acceso a este directorio:

- Cuenta Ejecutar como usuario (si se configura)
- Cuenta de Windows local predefinida NetworkService
- Cuenta de Windows local predefinida LocalSystem
- Miembros del grupo Administradores del equipo

### Información de configuración de la importación y la exportación

Tableau Services Manager introduce la capacidad de importar y exportar información de configuración con [tsm settings export](https://help.tableau.com/current/server/es-es/cli_settings_tsm.htm#TSMExport).

**Nota:** Esta versión de Tableau Server no admite la restauración de la información de configuración a partir de una copia de seguridad. Se recomienda utilizar los comandos de configuración de exportación e importación para hacer una copia de seguridad de la información de configuración y restaurarla.

Mientras los secretos de configuración se cifran cuando se almacenan en el disco de manera interna, al exportar la configuración a un archivo, los secretos se escriben en el archivo con texto plano. Es decisión del administrador tomar medidas para proteger este archivo. Hay una serie de opciones disponibles:

- Escribir el archivo en un sistema de archivos cifrados.
- Escribir el archivo en un directorio restringido a determinados usuarios o grupos por permisos del sistema de archivos.
- Cifre el archivo de salida.

### Proteger los secretos para las operaciones de importación y exportación

Use un conjunto de herramientas de un tercero, como OpenSSL, para cifrar la copia de seguridad de salida.

### Nodos de clúster

Al añadir un nodo nuevo al clúster de Tableau Server, primero deberá generar el archivo de configuración del nodo ([tsm topology](https://help.tableau.com/current/server/es-es/cli_topology_tsm.htm#topology-get-bootstrap-file)). El archivo de configuración de nodo contiene una copia del archivo de almacén de claves maestro empleado para cifrar los secretos de configuración.

**Importante:** Se recomienda encarecidamente que tome medidas adicionales para proteger el archivo de configuración del nodo para exportar un archivo de configuración con secretos.

Al [instalar y configurar Tableau Server en el nodo nuevo](https://help.tableau.com/current/server/es-es/install_additional_nodes.htm), deberá proporcionar el archivo de configuración del nodo en el comando `initialize-tsm`.

### Registro de eventos del almacenamiento de secretos

Quedan registrados los siguientes eventos relacionados con el almacenamiento de secretos:

- Generar nuevas claves de cifrado
- La clave de cifrado se implementa o cambia
- Cifrar un nuevo valor en el archivo de configuración

Para obtener más información sobre los archivos de registro y dónde se almacenan, consulte [Trabajar con archivos de registro](https://help.tableau.com/current/server/es-es/logs_working_with.htm).

## Administración de secretos

Como administrador de Tableau Server, la tarea más importante relacionada con el almacenamiento de secretos es actualizar los secretos de forma periódica. En algunos casos (como la solución de problemas del servidor o auditorías), puede que necesite recuperar una contraseña.

Para otras operaciones, como actualizar versiones, realizar copias de seguridad y restauración, o añadir nodos a un clúster (como se indicó anteriormente), Tableau Server administra automáticamente el almacenamiento de secretos y los procesos relacionados.

### Actualización de secretos

Debe actualizar los secretos de forma periódica, según la directiva de seguridad de su empresa.

Para actualizar la clave maestra y los secretos generados automáticamente, ejecute [tsm security regenerate-internal-tokens](https://help.tableau.com/current/server/es-es/cli_security_tsm.htm#regenerate-tokens).

### Recuperar contraseñas

En algunos casos, puede que necesite recuperar una contraseña para solucionar un problema o realizar otras operaciones. Por ejemplo, puede que necesite las credenciales de usuario readonly de PostgreSQL generadas y cifradas por Tableau Server. En estos casos, puede ejecutar un comando tsm que recuperará y descifrará la contraseña automáticamente.

Para recuperar una contraseña, abra un símbolo del sistema y ejecute el comando `tsm configuration get` para uno de los parámetros que se indican en la tabla siguiente.

Por ejemplo, para recuperar una contraseña para el usuario readonly de PostgreSQL, escriba el comando siguiente:

`tsm configuration get -k pgsql.readonly_password`

El comando indicará la contraseña en texto no cifrado:

`$ tsm configuration get -k pgsql.readonly_password`

`password`

<table style="width: 100%;" class="simple-table"><colgroup><col style="width: 50%;"><col style="width: 50%;"></colgroup><tbody><tr><th>Configuration Parameter</th><th>Description</th></tr><tr><td>clustercontroller.zookeeper.password</td><td>Password for cluster controller to connect to zookeeper.</td></tr><tr><td>indexandsearchserver.client.password             
						

					</td><td>Password for logging into Index and Search Server. 

					</td></tr><tr><td>indexandsearchserver.ssl.admin.cert.bytes             
					</td><td>Admin certificate that is used for administrative access to the Index and Search Server. The admin certificate is used to generate the node certificate. 

					</td></tr><tr><td>indexandsearchserver.ssl.admin.key.file_bytes 
					</td><td>Certificate key for administrative access to the Index and Search Server. 

					</td></tr><tr><td>indexandsearchserver.ssl.node.cert.bytes </td><td>Certificate that is used for Index and Search Server node-to-node communication.

					</td></tr><tr><td>            
						indexandsearchserver.ssl.node.key.file_bytes             
					</td><td>Certificate key that is used for Index and Search Server node-to-node communication.</td></tr><tr><td>indexandsearchserver.ssl.root.cert.bytes             
					</td><td>Certificate that is used to sign the admin and node certificates . This certificate is used by TSM&nbsp;for health check and by NLP&nbsp;to connect to Index and Search Server. 

					</td></tr><tr><td>indexandsearchserver.ssl.root.key.file_bytes </td><td>Certificate key for root certificate.

					</td></tr><tr><td>filestore.zookeeper.password</td><td>Password for filestore to connect to zookeeper.</td></tr><tr><td>hyper.connection.init_password 

					</td><td>Password used to initialize the Hyper database for user <code>tableau_internal_user</code> and is then used for connecting to Hyper.

					</td></tr><tr><td>jdbc.password</td><td>Password for the rails Postgres user.</td></tr><tr><td>kms.persistent_store 

					</td><td>A collection of master encryption keys (MEKs) used by the Key Management System.

					</td></tr><tr><td>maestro.rserve.password             
						</td><td>Password for connecting to an external Rserve instance used by Tableau Prep Conductor for running flows that have nodes with R scripts. 

					</td></tr><tr><td>maestro.tabpy.password</td><td>Password for connecting to an external TabPy (Python server) instance used by Tableau Prep Conductor for running flows that have nodes with Python scripts. 

					</td></tr><tr><td>oauth.google.client_secret</td><td>Client secret of the Google Cloud Platform account. </td></tr><tr><td>oauth.quickbooks.consumer_secret</td><td>Consumer secret of the Intuit developer account. </td></tr><tr><td>oauth.salesforce.client_secret</td><td>Client secret of the Salesforce developer account. </td></tr><tr><td>pgsql.adminpassword</td><td><p>Contraseña para el usuario de Postgres tblwgadmin.</p><p class="note"><b>Nota:</b> Aunque el parámetro de configuración esté cifrado en los archivos de configuración de Tableau (tabsvc.yml y workgroup.yml), esta contraseña se almacena en texto sin formato en otros archivos utilizados por SAML.</p></td></tr><tr><td>pgsql.readonly_password</td><td>Password for the readonly Postgres user.</td></tr><tr><td>pgsql.remote_password</td><td>Password for the tableau Postgres user.</td></tr><tr><td>redis.password </td><td><p>Contraseña de Redis.</p><p class="note"><b>Nota</b>: Aunque el parámetro de configuración esté cifrado en los archivos de configuración de Tableau (tabsvc.yml y workgroup.yml), la configuración se mantendrá en formato de texto plano en el archivo redis.conf utilizado por la aplicación Redis. Redis no admite las contraseñas cifradas ni protegidas.</p></td></tr><tr><td>servercrashupload.proxy_server_password</td><td>Password for custom proxy server used to upload crash reports.</td></tr><tr><td>service.runas.password</td><td>Password of the Run As users. Stored temporarily.</td></tr><tr><td>ssl.cert.file_bytes             
					</td><td>The content of one of the three SSL certificate files uploaded by the administrator. The certificate files are required to enable secure external connections to Tableau Server. </td></tr><tr><td>ssl.chain.file_bytes 
					</td><td>The chain file(s) for the certificates uploaded by the administrator for external SSL.</td></tr><tr><td>ssl.key.file_bytes</td><td>Key file(s) for the certificates uploaded by the administrator for external SSL.</td></tr><tr><td>ssl.key.passphrase</td><td>Optional passphrase used to protect the external SSL key.</td></tr><tr><td>svcmonitor.notification.smtp.password</td><td>SMTP Server password supplied by the administrator through TabConfig.exe.</td></tr><tr><td>tabadminservice.password</td><td>Password for the service that allows server admins to download log files through the web interface.</td></tr><tr><td>vizportal.openid.client_secret</td><td>This is the password ("provider client secret") used for  OpenID Connect SSO.</td></tr><tr><td>
                        vizqlserver.external_proxy_password
                    </td><td>Password used to authenticate to an external proxy.</td></tr><tr><td>wgserver.domain.password</td><td>Password used to bind to Active Directory. </td></tr><tr><td>wgserver.saml.key.passphrase</td><td>Passphrase used to access the PKCS#8 SAML key file.</td></tr><tr><td>zookeeper.tsm.password</td><td>Password that TSM&nbsp;uses to connect to Zookeeper coordination service</td></tr></tbody></table>