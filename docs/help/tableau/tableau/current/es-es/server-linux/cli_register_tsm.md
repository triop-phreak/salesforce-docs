---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e22001fff0b6a6c3a4e0d09c9ae374f11e07eb76506a2d480291e443302e9fbd
title: tsm register
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server-linux/cli_register_tsm.md
canonical_url: https://help.tableau.com/current/server-linux/es-es/cli_register_tsm.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 68436c20e9543f1896c902f59fa789dce73e4dd1fec89456aefc7e8c8497c619
description: Reference for the tsm register command to register Tableau Server using a registration file.
---
[Saltar al contenido principal](#main-content)

# tsm register

El comando `tsm register` sirve para registrar Tableau Server. Este comando le permite mostrar la plantilla de archivo de registro (mediante la opción `--template`) o proporciona la ruta a un archivo de registro completado (con la opción `--file`). Debe utilizar una de estas dos opciones al llamar al comando `tsm register`.

### Sinopsis

`tsm register --template | --file <registration-filename> [global options]`.

### Opciones

\--file <registration-filename>

Requerido.

Ruta al archivo que contiene los datos de registro.

\--template

Requerido.

Muestra la plantilla del archivo de registro.

### Campos de registro

El archivo de registro contiene estos campos.

`first_name`

El nombre de la persona que registra Tableau Server.

`last_name`

El apellido de la persona que registra Tableau Server.

`phone`

El número de teléfono de la persona de contacto para este registro.

`email`

La dirección de correo electrónico de la persona de contacto para este registro.

`company`

El nombre de la organización que registra Tableau Server.

`industry`

El sector de la organización.

`company_employees`

El número de empleados en la organización.

`department`

El departamento de la persona que realiza el registro de Tableau Server dentro de la organización.

`title`

El puesto de trabajo de la persona que registra Tableau Server.

`city`

La ciudad donde se encuentra la organización o la persona que realiza el registro.

`state`

El estado o provincia donde se encuentra la organización o la persona que realiza el registro.

`zip`

El código postal donde se encuentra la organización o la persona que realiza el registro.

`country`

El país donde se encuentra la organización o la persona que realiza el registro.

`opt_in`

Indica su preferencia por recibir comunicaciones de marketing de Tableau. El valor predeterminado es `false` para muchos países. Las leyes específicas de cada país pueden afectar al valor predeterminado de este campo. Para obtener más información, consulte [Información de privacidad](https://www.salesforce.com/ap/company/privacy/) en el sitio web de Salesforce.

`eula`

Confirma que acepta el acuerdo de licencia de usuario final (EULA). El valor predeterminado es `accept`. Debe aceptar el EULA para usar Tableau Server. Si no lo acepta, no podrá ejecutar Tableau Server.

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