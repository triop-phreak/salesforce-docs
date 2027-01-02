---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 42bc8afa64eb05c4b1d598801da26edb10b490ac07decfd660b4857a1a11c189
title: Opciones del script de inicialización del agente RMT
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server-linux/rmt-install-init-agent-opts.md
canonical_url: https://help.tableau.com/current/server-linux/es-es/rmt-install-init-agent-opts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 95944176e31a53f25c17f5d8aa70aebd2f48098a005d1d411a317e964653ab4c
description: Reference for RMT Agent initialization script options.
products:
  - Tableau Advanced Management
---
[Saltar al contenido principal](#main-content)

# Opciones del script de inicialización del agente RMT

Después de instalar el agente RMT, debe inicializar el agente. De forma predeterminada, el único indicador obligatorio que debe incluir al ejecutar el script de inicialización es `--accepteula`. Otras opciones le brindan flexibilidad para personalizar la instalación según su entorno y los requisitos de seguridad de su empresa.

## Opciones de inicialización del agente RMT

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

\--rmt-authorized-group=<value>

**Versión:** se ha añadido en la versión 2023.1.0

Opcional.

Nombre del grupo que posee el directorio de instalación base de instalación y la carpeta `install_dir/prerequisites`. Si se especifica, entonces `--unprivileged-user` también debe especificarse.

Valor predeterminado: "`rmtagentapp`" o el valor `--default-group`

\--rmt-config-group=<value>

**Versión:** se ha añadido en la versión 2023.1.0

Opcional.

Nombre del grupo propietario del directorio `install_dir/agent/config`. Si se especifica, entonces `--unprivileged-user` también debe especificarse.

Valor predeterminado: "`rmtagentconfig`" o el valor `--default-group`

\--rmt-logs-group=<value>

**Versión:** se ha añadido en la versión 2023.1.0

Opcional.

Nombre del grupo propietario del directorio `install_dir/agent/logs`. Si se especifica, entonces `--unprivileged-user` también debe especificarse.

Valor predeterminado: "`rmtagentlogs`" o el valor `--default-group`

\--unprivileged-user=<value>

**Versión:** se ha añadido en la versión 2023.1.0

Opcional.

Nombre de la cuenta de usuario sin privilegios utilizada para ejecutar el agente RMT de Tableau. No puede cambiar la cuenta después de inicializar RMT.

Valor predeterminado: `tabrmt-agent`.