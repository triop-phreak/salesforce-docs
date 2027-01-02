---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ab40732d5e8e3b684dd7d2b6d80e400b66d4d4e3b16dd699d969008ebcce4630
title: Configurar los ajustes de nodo iniciales
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server/config_general.md
canonical_url: https://help.tableau.com/current/server/es-es/config_general.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2e3e99c304f2237bbf79638db6c996584364d9979f1a626cf8b50795c90d737e
description: Configure essential initial Tableau Server settings like identity store, run-as account, and gateway port.
---
[Saltar al contenido principal](#main-content)

# Configurar los ajustes de nodo iniciales

En este tema se describe cómo configurar las opciones esenciales del servidor como parte del proceso de instalación inicial de Tableau Server.

## Requisito previo

Antes de continuar con los procedimientos de este tema, cumpla los siguientes requisitos previos como se describe en [Instalar y configurar Tableau Server](https://help.tableau.com/current/server/es-es/install_config_top.htm):

- [Instalar TSM](https://help.tableau.com/current/server/es-es/setup.htm)
- [Activar y registrar Tableau Server](https://help.tableau.com/current/server/es-es/activate.htm)

Una vez que haya activado y registrado Tableau Server, el programa de instalación mostrará la página Configuración.

**Nota:** Si precisa configurar Tableau Server para conectarse a un directorio de LDAP que no sea Active Directory, debe usar la interfaz de línea de comandos de TSM.

![Un formulario de configuración con configuraciones de instalación personalizables.](/tableau/current/es-es/server/es-es/Img/config_setup_default_win.png)

### Opciones del almacén de identidades

Debe configurar las opciones del almacén de identidades del equipo de Tableau Server. El almacén de identidades administra las cuentas de Tableau Server. Puede configurar el almacén de identidades para que se sincronice con un directorio externo (por ejemplo, OpenLDAP o Active Directory), o bien puede configurarlo para que administre y almacene cuentas en Tableau Server. Si va a usar una solución de inicio de sesión único (OpenID, SAML, Kerberos, etc.), consulte los siguientes temas antes de configurar el almacén de identidades:

- [Almacén de identidades](https://help.tableau.com/current/server/es-es/plan_identity_store.htm)
- [Autenticación](https://help.tableau.com/current/server/es-es/security_auth.htm)

**Importante:** Una vez que haya configurado y aplicado las opciones del almacén de identidades, no podrá cambiarlas.

![Ventana Almacén de identidades con Active Directory seleccionado y un mensaje que indica que no se puede cambiar el almacén de identidades después de la inicialización.](/tableau/current/es-es/server/es-es/Img/tsm-ui-setup-id-store-ad.png)

Si selecciona Active Directory, Tableau Server rellenará los campos Dominio y NetBIOS desde el equipo en el que esté ejecutando la configuración. En algunos casos, la configuración podría no mostrar estos atributos. Para obtener más información sobre cómo Tableau Server se conecta y comunica con Active Directory, consulte [Administración de usuarios en implementaciones con almacenes de identidades externos](https://help.tableau.com/current/server/es-es/users_manage_ad.htm).

**Permitir comunicaciones no cifradas con Active Directory**

Su infraestructura de Active Directory debe administrar certificados y confiar en equipos unidos a un dominio. Como tal, la comunicación del canal entre Tableau Server y los recursos de Active Directory debe estar cifrada. De forma predeterminada, Tableau Server requiere un canal cifrado para Active Directory. No recomendamos permitir comunicaciones no cifradas con Active Directory, ya que esta configuración es vulnerable a ataques de intermediarios. Sin embargo, en algunos escenarios de implementación, las organizaciones no cifran el canal durante la configuración inicial. Si necesita permitir temporalmente la comunicación no cifrada con Active Directory, puede volver a habilitar la aplicación de la comunicación cifrada más adelante ejecutando el comando tsm [wgserver.domain.allow\_insecure\_connection](https://help.tableau.com/current/server/es-es/cli_configuration-set_tsm.htm#wgserver6) o iniciando sesión en la interfaz de usuario de TSM y alternando la configuración en Identidad y acceso de usuario > Almacén de identidades.

### Cuenta Ejecutar como servicio

De manera predeterminada, Tableau Server se ejecuta en una cuenta de Network Service. Para usar una cuenta que acomode la autenticación NT con fuentes de datos, especifique un nombre de usuario y una contraseña. Consulte [Cuenta Ejecutar como servicio](https://help.tableau.com/current/server/es-es/runas.htm) para obtener más información sobre la creación y el uso de una cuenta de usuario específica.

**Importante:** Incluya el nombre de dominio con el nombre de usuario; por ejemplo, `example\tableaurunas`.

Escriba la contraseña que haya creado para esta cuenta.

![Cuadro de diálogo de configuración de la cuenta de servicio Ejecutar como.](/tableau/current/es-es/server/es-es/Img/config_setup_runas.png)

### Puerto de la puerta de enlace

El puerto predeterminado para el acceso web a Tableau Server (a través de HTTP) es el puerto 80. Si el programa de instalación determina que el puerto 80 ya se está utilizando la primera vez que instala Tableau Server, se utilizará un puerto alternativo (por ejemplo, el 8000), que aparecerá en el cuadro Número de puerto.

Es posible que tenga que cambiar el puerto debido a otras necesidades de red; por ejemplo, si tiene un firewall de hardware o proxy delante del host de Tableau Server, puede que no sea recomendable ejecutar un sistema back-end en el puerto 80.

![El número de puerto de puerta de enlace predeterminado es 80.](/tableau/current/es-es/server/es-es/Img/config_setup_gw.png)

### Datos de uso del producto

De forma predeterminada, Tableau Server comparte datos de uso con Tableau, lo que nos ayuda a comprender mejor cómo utiliza nuestros productos, mejorar su experiencia general y crear funciones altamente inteligentes que hagan que Tableau sea aún más potente.

Desactive esta opción si no desea que los datos de uso se envíen a Tableau.

![Opción para deshabilitar la capacidad de enviar datos de uso a Tableau.](/tableau/current/es-es/server/es-es/Img/config_setup_prod_usage.png)

Puede cambiar esta configuración después de la instalación, en la pestaña Mantenimiento de TSM de la interfaz web de TSM, o utilizando el TSM CLI. Para obtener más información, consulte [Datos de uso del servidor](https://help.tableau.com/current/server/es-es/usage_data_server.htm).

### Instalación de los libros de trabajo de muestra

De forma predeterminada, Tableau Server instalará libros de trabajo de muestra en el sitio predeterminado a la hora de inicializar el servidor.

![Cuadro de configuración con opción para incluir libros de trabajo de muestra.](/tableau/current/es-es/server/es-es/Img/config_setup_samples.png)

También puede publicar ejemplos después de la instalación utilizando el comando tabcmd [publishsamples](https://help.tableau.com/current/server/es-es/tabcmd_cmd.htm#publishsamples).

### Inicio de la instalación

Cuando haya configurado las opciones de esta página, haga clic en Inicializar.

El proceso de inicialización puede llevar bastante tiempo. Una vez que se haya completado la inicialización, se muestra esta página:

![Diálogo de inicialización exitosa completada.](/tableau/current/es-es/server/es-es/Img/config_setup_initialize_complete.png)

Primero, configure el almacén de identidades, las opciones de puerta de enlace y la instalación de los libros de trabajo de muestra. A continuación, aplique todos los cambios y, si lo desea, verifique la conexión LDAP y, después, inicialice Tableau Server.

### Configurar las opciones del almacén de identidades

Debe configurar las opciones del almacén de identidades del equipo de Tableau Server.

**Importante:** Una vez que haya configurado y aplicado las opciones del almacén de identidades, no podrá cambiarlas.

Utilice la plantilla JSON de [Entidad identityStore](https://help.tableau.com/current/server/es-es/entity_identity_store.htm) para crear un archivo JSON. Cuando haya indicado las opciones con los valores adecuados, podrá pasar el archivo JSON con este comando:

`tsm settings import -f path-to-file.json`.

### Configurar las opciones de la puerta de enlace (opcional)

En función de los requisitos de su red, es posible que deba configurar las opciones de la puerta de enlace del equipo de Tableau Server. Por ejemplo, si habilita SSL o configura el acceso a Tableau Server con un proxy inverso, puede que deba configurar las opciones de la puerta de enlace. Consulte [Entidad gatewaySettings](https://help.tableau.com/current/server/es-es/entity_gateway.htm) para obtener más información.

Utilice la plantilla JSON de [Entidad gatewaySettings](https://help.tableau.com/current/server/es-es/entity_gateway.htm) para crear un archivo JSON. Cuando haya indicado las opciones con los valores adecuados, podrá pasar el archivo JSON con este comando:

`tsm settings import -f path-to-json-file.json`.

### Configurar los datos de uso del producto (opcional)

De manera predeterminada, Tableau Server comparte los datos de uso con Tableau para ayudarnos a entender mejor cómo utiliza nuestros productos. Esto nos permite mejorar su experiencia en general y crear características altamente inteligentes que hagan que Tableau sea aún más potente.

Tableau solo recopila datos de comportamiento y uso, nunca valores confidenciales de su base de datos. Nunca compartiremos ni venderemos los datos de uso; su único propósito es mejorar la experiencia de Tableau.

Si no desea compartir datos de uso del producto, utilice la plantilla json de la [Entidad shareProductUsageDataSettings](https://help.tableau.com/current/server/es-es/entity_usage.htm) para crear un archivo json, y especifique un valor de `false`. A continuación, pase el archivo json con este comando:

`tsm settings import -f path-to-json-file.json`.

Puede cambiar esta configuración después de la instalación, en la pestaña Mantenimiento de TSM o utilizando el TSM CLI. Para obtener más información, consulte [Datos de uso del servidor](https://help.tableau.com/current/server/es-es/usage_data_server.htm).

### Configurar la instalación del libro de trabajo de muestra (opcional)

De forma predeterminada, Tableau Server instalará libros de trabajo de muestra en el sitio predeterminado a la hora de inicializar el servidor.

Si no desea instalar los libros de trabajo de ejemplo durante la instalación, ejecute el siguiente comando:

`tsm configuration set -k install.component.samples -v false`

Puede publicar ejemplos después de la instalación utilizando el comando tabcmd [publishsamples](https://help.tableau.com/current/server/es-es/tabcmd_cmd.htm#publishsamples).

### Aplicar los cambios de configuración pendientes

Ahora que ha creado y establecido la configuración inicial, debe aplicarla. Cuando aplique los cambios de configuración, TSM verificará los ajustes que ha establecido antes de confirmarlos.

Ejecute este comando para aplicar los cambios de configuración en Tableau Server:

`tsm pending-changes apply`

Si los cambios pendientes requieren un reinicio del servidor, el comando `pending-changes apply` mostrará un mensaje para informarle de que se producirá un reinicio. Este mensaje aparece aunque el servidor esté detenido, pero en ese caso no se reiniciará. Puede suprimir el mensaje con la opción `--ignore-prompt`, pero no se modificará el comportamiento de reinicio. Si los cambios no requieren un reinicio, se aplicarán sin ningún mensaje. Para obtener más información, consulte [tsm pending-changes apply](https://help.tableau.com/current/server/es-es/cli_pending-changes.htm#pending-changes-apply).

Una vez completado este comando, se están ejecutando los procesos de TSM y Tableau Server está configurado, pero no se está ejecutando.

### Verificar la configuración LDAP (Opcional)

Si su almacén de identidades utiliza LDAP, entonces le recomendamos que compruebe la conectividad LDAP antes de continuar.

Para ello, ejecute los siguientes comandos antes de iniciar el servidor:

`tsm user-identity-store verify-user-mappings -v <user name>`

`tsm user-identity-store verify-group-mappings -v <group name>`

Los nombres de usuario y grupo deben ser nombres válidos que existan en el servidor LDAP al que se quiere conectar. Si su conexión LDAP está correctamente configurada, los atributos de grupo o usuario se devolverán al shell. Si la conexión no está configurada correctamente, se devolverá un error.

### Arrancar e iniciar Tableau Server

- Para arrancar e iniciar Tableau Server, use la opción `--start-server`:
    
    `tsm initialize --start-server --request-timeout 1800`
    
    Esto ahorra tiempo al iniciar el servidor en funcionamiento tras la inicialización.
- Si va a volver a configurar Tableau Server tras la inicialización, no utilice la opción `--start-server`:
    
    `tsm initialize --request-timeout 1800`
    
    Esto detiene el servidor tras la inicialización.

Inicie Tableau Server. Si no usó la opción `--start-server` durante la inicialización y ha terminado de configurar Tableau Server, use este comando para iniciar el servidor:

`tsm start --request-timeout 900`

## Siguiente paso

Cuando se haya completado la inicialización, cree la cuenta de usuario de administrador de Tableau Server. Consulte [Añadir una cuenta de administrador](https://help.tableau.com/current/server/es-es/startup.htm).

## Otros artículos de esta sección