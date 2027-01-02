---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8fe937e45c7d779e0f411ae7d8aa12430abcf50aee4f858b23309c00914baece
title: tsm data-access
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server-linux/cli_data-access.md
canonical_url: https://help.tableau.com/current/server-linux/es-es/cli_data-access.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7edf35a800d1e3c26a7c3e551cb6a38525de5e4cdecb5fc8d4be43f2b5a58cfe
description: Reference for tsm data-access commands to configure caching, repository access, SAML, and WDCs.
---
[Saltar al contenido principal](#main-content)

# tsm data-access

Puede usar los comandos `tsm data-access` para configurar el guardado en caché de datos, habilitar o deshabilitar el acceso al repositorio de datos, habilitar SAML para el inicio de sesión único y ajustar la configuración de los conectores de datos web (WDC).

- caching
    - [data-access caching list](#caching-list)
    - [data-access caching set](#caching-set)
- repository
    - [repository-access disable](#repository-access-disable)
    - [repository-access enable](#repository-access-enable)
    - [repository-access list](#repository-access-list)
- set-saml-delegation
    - [set-saml-delegation configure](#set-saml-config)
    - [set-saml-delegation disable](#set-saml-disable)
    - [set-saml-delegation enable](#set-saml-enable)
- web-data-connectors
    - [web-data-connectors add](#web-data-connectors-add)
    - [web-data-connectors allow](#web-data-connectors-allow)
    - [web-data-connectors delete](#web-data-connectors-delete)
    - [web-data-connectors list](#web-data-connectors-list)

## tsm data-access caching list

Muestra la configuración de guardado en caché de la conexión de datos. Para obtener más información sobre la configuración de guardado en caché de la conexión de datos, consulte [Configurar la caché de datos](https://help.tableau.com/current/server-linux/es-es/config_cache.htm).

### Sinopsis

`tsm data-access caching list [global options]`

## tsm data-access caching set

Establece la configuración de guardado en caché de la conexión de datos. Para obtener más información sobre la configuración de guardado en caché de la conexión de datos, consulte [Configurar la caché de datos](https://help.tableau.com/current/server-linux/es-es/config_cache.htm).

### Sinopsis

`tsm data-access caching set [options] [global options]`

### Opciones

\-r, --refresh-frequency

Opcional.

Establece la frecuencia con la que se actualizan los datos en caché con una nueva consulta para la fuente de datos subyacente. Puede especificar un número con el objetivo de definir un número máximo de minutos que los datos deben permanecer guardados en caché. También puede especificar **baja**, para guardar en caché o reutilizar los datos el máximo tiempo posible, o **siempre** (equivalente a **0**), para actualizar los datos cada vez que se cargue una página. Si no se especifica esta opción, su valor predeterminado será **baja**.

## tsm data-access repository-access disable

Deshabilita el acceso externo a la base de datos PostgreSQL de Tableau para el usuario remoto predeterminado. pero no deshabilita el acceso desde el host local.

### Sinopsis

`tsm data-access repository-access disable [options] [global options]`.

### Opciones

\--repository-username <nombre de usuario>

Requerido.

El nombre de usuario, tanto para **tableau** como **readonly**, con acceso al repositorio de datos.

\--request-timeout <timeout in seconds>

Opcional.

Espere el tiempo especificado a que el comando finalice. El valor predeterminado es 1500 (25 minutos).

\--ignore-prompt

Opcional.

Suprime el mensaje para reiniciar y reinicia Tableau Server.

## tsm data-access repository-access enable

Permite el acceso a la base de datos PostgreSQL de Tableau.

De forma predeterminada, para el tráfico a PostgreSQL se usa el puerto 8060 (TCP). Si ejecuta un firewall local, debe estar seguro de permitir el tráfico a este puerto. Para cambiar el puerto de PostgreSQL, consulte [Puertos que no se asignan dinámicamente](https://help.tableau.com/current/server-linux/es-es/ports.htm#PortsNotDynamic).

### Sinopsis

`tsm data-access repository-access enable [options] [global options]`.

### Opciones

\--repository-password <contraseña>

Requerido.

Establece (o cambia) la contraseña para obtener acceso al repositorio de datos del nombre de usuario especificado.

\--repository-username <nombre de usuario>

Requerido.

El nombre de usuario, tanto para **tableau** como **readonly**, con acceso al repositorio de datos.

\--request-timeout <timeout in seconds>

Opcional.

Espere el tiempo especificado a que el comando finalice. El valor predeterminado es 1500 (25 minutos).

\--ignore-prompt

Opcional.

Suprime el mensaje para reiniciar y reinicia Tableau Server.

## tsm data-access repository-access list

Enumera los usuarios que tienen acceso a la base de datos PostgreSQL de Tableau.

### Sinopsis

`tsm data-access repository-access list [global options]`.

## tsm data-access set-saml-delegation configure

Configure el inicio de sesión único para HANA de SAP de SAML para que Tableau Server funcione como un proveedor de identidad (IdP) que proporciona la capacidad de inicio de sesión único para los usuarios que establecen conexiones de datos con HANA de SAP.

### Sinopsis

`tsm data-access set-saml-delegation configure [options] [global options]`

### Opciones

\-kf, --cert-key <clave-cert>

Opcional.

El archivo de clave de certificado de SAML.

\-cf, --cert-file <ruta-archivo>

Opcional.

La ubicación del archivo de certificado de SAML.

\-uf, --username-format <formato-nombre-usuario>

Opcional.

Formato de nombre de usuario. Las claves de formato válidas son: "nombre de usuario", "dominio\_y\_nombre\_de\_usuario" y "correo electrónico".

\-uc,--username-case <mayusculas-nombre-usuario>

Opcional.

Caso de nombre de usuario. Las claves de caso válidas son: "inferior", "superior" y "preservar".

.

## tsm data-access set-saml-delegation disable

Permite deshabilitar el inicio de sesión único para HANA de SAP de SAML.

### Sinopsis

`tsm data-access set-saml-delegation disable [global options]`

## tsm data-access set-saml-delegation enable

Permite habilitar el inicio de sesión único para HANA de SAP de SAML.

### Sinopsis

`tsm data-access set-saml-delegation enable [global options]`

## tsm data-access web-data-connectors add

Añade un conector de datos web (WDC) a la lista segura de WDC.

### Sinopsis

`tsm data-access web-data-connectors add [options] [global options]`

### Opciones

\-n, --name <nombre>

Requerido.

El nombre del WDC que se mostrará en la lista de fuentes de datos de Tableau Server. Este nombre debe indicarse entre comillas simples (') o dobles ("). Utilice comillas dobles (") si el nombre incluye un espacio.

\-sec, --secondary <URL-secundaria-1>, <URL-secundaria-2>

Obligatorio si el WDC utiliza dominios secundarios.

Una lista de direcciones URL delimitadas por coma que indica los dominios con los que el conector puede efectuar solicitudes o de los que puede recibir datos. Por ejemplo, bibliotecas JavaScript externas, API de REST o archivos locales. No incluya las direcciones URL entre comillas. Para añadir un dominio completo a la lista segura secundaria, incluya una expresión comodín `.*` al final de la dirección URL, como se muestra en el ejemplo siguiente: `https://www.example.com/.*`

Tenga en cuenta que en Windows podría incluir paréntesis `(.*)` alrededor del comodín, pero no es necesario. En Linux, los paréntesis provocarían un error. Use `.*` como comodín.

Si no sabe si WDC usa dominios secundarios o cuáles son los dominios secundarios, es posible que deba ponerse en contacto con el desarrollador de WDC. También puede optar por utilizar las URL comodín `http://.*` y `https://.*` para permitir todos los dominios. Sin embargo, para aumentar la seguridad, le recomendamos encarecidamente que utilice direcciones URL más específicas.

\--url <URL>

Requerido.

La dirección URL del WDC (con el formato `<scheme>://<host>:<port>/<path>`; por ejemplo, `https://www.tableau.com:443/example/`). Para muchos WDC, el valor <port> es 443, es el puerto predeterminado para HTTPS, pero puede consultar el valor de su conector examinando los datos de la fuente de datos en Tableau Server o Tableau Cloud. Tenga en cuenta que no puede usar un comodín (`.*`) como parte de la dirección URL de WDC.

## tsm data-access web-data-connectors allow

Habilita o deshabilita las actualizaciones de los WDC. También habilita o deshabilita el uso de WDC en Tableau Server.

### Sinopsis

`tsm data-access web-data-connectors allow [options] [global options]`

### Opciones

Utilice una o ambas opciones. Es obligatorio al menos uno de `--refreshes` o `--type`.

\-r, --refreshes <refreshes-allowed>

Opcional si se especifica `--type`.

Se establece en `false` para no permitir actualizaciones de WDC o en `true` para permitirlas.

\-t, --type <WDC-allowed>

Opcional si se especifica `--refreshes`.

Se establece en `none` para denegar el uso de WDC en Tableau Server (y omitir los WDC de las copias de seguridad) o en `all` para permitir el uso de WDC.

## tsm data-access web-data-connectors delete

Elimina un WDC específico (o todos los WDC) de la lista segura de Tableau Server.

### Sinopsis

`tsm data-access web-data-connectors delete [options] [global options]`

### Opciones

\--all

Opcional.

Con esta opción se eliminarán todos los WDC.

\--url <URL>

Opcional.

La dirección URL del WDC que se va a eliminar.

## tsm data-access web-data-connectors list

Se muestran todos los WDC que están en la lista segura.

### Sinopsis

`tsm data-access web-data-connectors list [options] [global options]`

### Opciones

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