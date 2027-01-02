---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: bd5bb13f7bd8e71fb367de0421f8bb60d2b7a8469d2a9c5fee4edd0f2760c2ba
title: tsm email
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server-linux/cli_email.md
canonical_url: https://help.tableau.com/current/server-linux/es-es/cli_email.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9507bd2afd7c2b50d6c93ca75fdab589450eea098283bf794a5e54e96bae9868
description: Reference for the tsm email command to view and test the Tableau Server SMTP configuration.
---
[Saltar al contenido principal](#main-content)

# tsm email

Utilice el comando `tsm email` para ver y probar la configuración SMTP.

Para obtener más información sobre cómo configurar SMTP, consulte [Configurar la instalación de SMTP](https://help.tableau.com/current/server-linux/es-es/config_smtp.htm).

## tsm email test-smtp-connection

Ejecute este comando para probar la conexión STMP. Cuando se ejecuta, TSM intentará establecer una conexión con el servidor SMTP configurado para Tableau Server. TSM también devolverá un estado de conexión y los detalles de la configuración SMTP.

En algunos casos, el comando devolverá un estado de falso positivo. Por ejemplo, si su servidor SMTP Postfix está configurado para requerir TLS, pero Tableau Server no está configurado para admitir TLS, se establece la conexión y TSM informará de que la conexión es correcta. Sin embargo, en este escenario, Postfix rechaza el mensaje de correo electrónico después de que TSM se haya conectado.

### Sinopsis

`tsm email test-smtp-connection [global options]`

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