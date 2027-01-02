---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c5b08fed5fdd5a6d7d9008729e23f1934a9b4a57dc3062230bc7b50738262e62
title: tsm settings
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server-linux/cli_settings_tsm.md
canonical_url: https://help.tableau.com/current/server-linux/es-es/cli_settings_tsm.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 631692bd2a5bbef95e878a41242c6d110c725d6c818a6667aad53e51cbf98208
description: Reference for tsm settings commands to export and import Tableau Server configuration values.
---
[Saltar al contenido principal](#main-content)

# tsm settings

Los comandos `tsm settings` sirven para exportar (obtener) e importar (establecer) los valores de configuración.

- [tsm settings clone](#TSMSettingsClone)
- [tsm settings export](#TSMExport)
- [tsm settings import](#TSMSet)

**Importante**: el archivo de configuración de servidor al que se hace referencia en este tema incluye una copia del archivo de almacén de claves maestro utilizado para cifrar los secretos de configuración. Recomendamos encarecidamente que se tomen las medidas extra oportunas para proteger el archivo de configuración de nodo, usando para ello los mecanismos descritos en [Proteger los secretos para las operaciones de importación y exportación](https://help.tableau.com/current/server-linux/es-es/security_secret_storage.htm#Securing).

## tsm settings clone

Cree una "carga útil de clonación" que consista en la configuración y la topología de la instalación de Tableau Server (incluidos los servicios y puertos externos). Esta carga útil se puede utilizar para recrear una copia exacta de la instalación del servidor. Este comando está diseñado para funcionar mejor con una instalación de servidor que incluye un repositorio externo y un almacén de archivos externo. Para obtener detalles sobre el uso de la carga de clonación para crear una copia de una instalación, consulte [Clonar Tableau Server](https://help.tableau.com/current/server-linux/es-es/server_clone.htm).

### Sinopsis

`tsm settings clone --output-directory <output-directory> [global options]`

### Opciones

\-d, --output-directory <output-directory>

Requerido.

Especifica la ubicación en la que se escribirá la carga del clon.

## tsm settings export

Exporta la topología y configuración de servidor actuales a un archivo.

Los siguientes archivos no se exportan ni importan con los comandos `tsm settings import` o `tsm settings export`. Debe administrar estos archivos manualmente:

- Archivo de certificado SAML
- Archivo de clave SAML
- Archivo de metadatos IdP de SAML
- OpenID.static.file
- Archivo Kerberos.keytab
- Archivo keytab LDAP Kerberos
- Archivo de configuración LDAP Kerberos
- Archivo de certificado Mutual SSL
- Archivo de revocación Mutual SSL
- Archivo de logotipo de cabecera de personalización
- Archivo de logotipo de inicio de sesión de personalización
- Archivo de logotipo compacto de personalización

### Sinopsis

`tsm settings export --output-config-file <path/to/output_file.json> [global options]`

### Opciones

\-f, --output-config-file <archivo>

Requerido.

Especifica la ubicación y el nombre del archivo creado por esta operación.

## tsm settings import

Importa la topología o la configuración de servidor.

Los siguientes archivos no se exportan ni importan con los comandos `tsm settings export` o `tsm settings import`. Debe administrar estos archivos manualmente:

- Archivo de certificado SAML
- Archivo de clave SAML
- Archivo de metadatos IdP de SAML
- OpenID.static.file
- Archivo Kerberos.keytab
- Archivo keytab LDAP Kerberos
- Archivo de configuración LDAP Kerberos
- Archivo de certificado Mutual SSL
- Archivo de revocación Mutual SSL
- Archivo de logotipo de cabecera de personalización
- Archivo de logotipo de inicio de sesión de personalización
- Archivo de logotipo compacto de personalización

### Sinopsis

`tsm settings import --import-config-file <path/to/import_file.json> [global options]`

### Opciones

\-f,--import-config-file <ARCHIVO>

Requerido.

Ruta al archivo de entrada.

\--config-only

Opcional.

\--topology-only

Opcional.

\-frc, --force-keys

Opcional.

Obliga a añadir una clave a la configuración aunque no existiera antes.

## Opciones globales

\-h, --help

Opcional.

Muestra la ayuda relativa al comando.

\-p, --password <password>

Obligatoria junto con `-u` o `--username` si no hay ninguna sesión activa.

Indica la contraseña del usuario especificado en `-u` o `--username`.

Si la contraseña incluye espacios o caracteres especiales, escríbala entre comillas:

`--password 'my password'`

\-s, --server https://<hostname>:8850

Opcional.

Utiliza la dirección especificada para Tableau Services Manager. La dirección URL debe comenzar con `https`, incluir el puerto 8850 y usar el nombre del servidor en lugar de la dirección IP. Por ejemplo: `https://<tsm_hostname>:8850`. Si no se especifica ningún servidor, se da por hecho que es `https://<localhost | dnsname>:8850`.

\--trust-admin-controller-cert

Opcional.

Use esta marca para confiar en el certificado autofirmado en el controlador SM. Para obtener más información acerca de la confianza de certificados y las conexiones CLI, consulte [Conectar clientes de TSM](https://help.tableau.com/current/server-linux/es-es/tsm_overview.htm#Connecti).

\-u, --username <user>

Obligatoria si no hay ninguna sesión activa, junto con `-p` o `--password`.

Indica una cuenta de usuario. Si no se incluye esta opción, el comando se ejecuta con las credenciales con las que se haya iniciado sesión.