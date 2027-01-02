---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ba1ad18cb682d5e6c9a06b6999c232112833f6769ac79c56ba620aa19d5b8e36
title: Opciones de script de inicialización del servidor de RMT
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server-linux/rmt-install-init-server-opts.md
canonical_url: https://help.tableau.com/current/server-linux/es-es/rmt-install-init-server-opts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d1ab2414c49d6e3214fd0f5665af4763081a0353184c2856923703417b1e54d5
description: Reference for RMT Server initialization script options.
products:
  - Tableau Advanced Management
---
[Saltar al contenido principal](#main-content)

# Opciones de script de inicialización del servidor de RMT

Después de instalar el servidor de RMT, debe inicializar el servidor. De forma predeterminada, el único indicador obligatorio que debe incluir al ejecutar el script de inicialización es `--accepteula`. Otras opciones le brindan flexibilidad para personalizar la instalación según su entorno y los requisitos de seguridad de su empresa.

\--accepteula

Requerido.

Indica que ha leído y aceptado los términos del Acuerdo de licencia de usuario final (EULA).

\-a <username>

Opcional.

Agregue el nombre de usuario proporcionado a los grupos apropiados, en lugar de que el usuario ejecute el script de inicialización. Esto le da al usuario acceso a los recursos propiedad de los grupos. Este nombre no es el mismo que el de la cuenta de usuario Ejecutar como

Valor predeterminado: El usuario que ejecuta el script de inicialización

\-f

Opcional.

Omita los mensajes de advertencia o la verificación de la versión de distribución.

\-h | -?

Opcional.

Muestra el texto de ayuda del script.

\-q

Opcional.

Silencioso, suprime la salida excepto para errores y advertencias.

\--debug

Opcional.

Imprima cada comando a medida que se ejecuta con fines de depuración. Produce una amplia salida.

\--default-group=<value>

**Versión:** se ha añadido en la versión 2023.1.0

Opcional.

Nombre del grupo que permite la autorización para acceder al agente RMT de Tableau. Si se especifica, entonces `--unprivileged-user` también debe especificarse.

\---disable-account-creation

**Versión:** se ha añadido en la versión 2023.1.0

Opcional.

No se crearán cuentas/grupos que no existan. Si se especifica, también debe especificar el parámetro `--unprivileged-user` y una combinación de los parámetros `--default-group` u otros `--rmt-<...>-group`. El ID de usuario y los grupos a los que se refieren esos parámetros ya deben existir.

\--enable-fips

**Versión:** se ha añadido en la versión 2025.3.0. Solo RHEL 8 para Linux. Para obtener más información, consulte [Cumplimiento de FIPS en Resource Monitoring Tool de Tableau](https://help.tableau.com/current/server-linux/es-es/rmt-fips-compliance.htm).

Opcional.

Habilite el modo FIPS en RMT al instalar en equipos con RHEL 8.

\--rmt-authorized-group=<value>

**Versión:** se ha añadido en la versión 2023.1.0

Opcional.

Nombre del grupo que posee el directorio de instalación base de instalación y la carpeta `install_dir/prerequisites`. Si se especifica, entonces `--unprivileged-user` también debe especificarse.

Valor predeterminado: "`rmtmasterapp`" o el valor `--default-group`

\--rmt-config-group=<value>

**Versión:** se ha añadido en la versión 2023.1.0

Opcional.

Nombre del grupo propietario del directorio `install_dir/master/config`. Si se especifica, entonces `--unprivileged-user` también debe especificarse.

Valor predeterminado: "`rmtmasterconfig`" o el valor `--default-group`

\--rmt-logs-group=<value>

**Versión:** se ha añadido en la versión 2023.1.0

Opcional.

Nombre del grupo propietario del directorio `install_dir/master/logs`. Si se especifica, entonces `--unprivileged-user` también debe especificarse.

Valor predeterminado: "`rmtmasterlogs`" o el valor `--default-group`

\--rmt-openssl-group=<value>

**Versión:** se ha añadido en la versión 2023.1.0

Opcional.

Nombre del grupo propietario del directorio `install_dir/prerequisites/openssl`.

Valor predeterminado: "`rmtopenssl`" o el valor `--default-group`

\--rmt-postgres-app-group=<value>

**Versión:** se ha añadido en la versión 2023.1.0

Opcional.

Nombre del grupo propietario del directorio `install_dir/prerequisites/postgresql13`.

Valor predeterminado: "`rmtpostgresapp`" o el valor `--default-group`

\--rmt-postgres-data-group=<value>

**Versión:** se ha añadido en la versión 2023.1.0

Opcional.

Nombre del grupo propietario del directorio install\_dir/master/logs. Si se especifica, entonces `--unprivileged-user` también debe especificarse.

Valor predeterminado: "`rmtmasterlogs`" o el valor `--default-group`

\--rmt-rabbitmq-app-group=<value>

**Versión:** se ha añadido en la versión 2023.1.0

Opcional.

Nombre del grupo propietario del directorio `install_dir/prerequisites/rabbitmq`.

Valor predeterminado: "`rmtrabbitmqapp`" o el valor `--default-group`

\--rmt-rabbitmq-data-group=<value>

**Versión:** se ha añadido en la versión 2023.1.0

Opcional.

Nombre del grupo propietario del directorio `install_dir/data/rabbitmq`.

Valor predeterminado: "`rmtrabbitmqdata`" o el valor `--default-group`

\--unprivileged-user=<value>

**Versión:** se ha añadido en la versión 2023.1.0

Opcional.

Nombre de la cuenta de usuario sin privilegios para ejecutar el servidor maestro de RMT de Tableau. No puede cambiar la cuenta después de inicializar RMT.

Valor predeterminado: `tabrmt-master`.