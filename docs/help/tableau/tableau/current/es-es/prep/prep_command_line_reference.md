---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b4a9fca49d82f401c436c48e75476fdb2d724161864568c99bc4c09d7a2b0e2b
title: Referencia de línea de comandos de Tableau Prep
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/prep/prep_command_line_reference.md
canonical_url: https://help.tableau.com/current/prep/es-es/prep_command_line_reference.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5a8ddabeeac58b59ba8d740f966aa3e05d8008abfe9d60d2054ce63e61e57cce
description: Reference for interacting with Tableau Prep through the command line.
---
[Saltar al contenido principal](#main-content)

# Referencia de línea de comandos de Tableau Prep

Puede interactuar con Tableau Prep usando la línea de comandos a través de la aplicación principal (Tableau Prep.exe) o a través de la interfaz de línea de comandos (tableau-prep-cli.bat).

- Tableau Prep.exe: se utiliza para configurar cómo se inicializa la aplicación.Por ejemplo; instalación, activación, licencias, configuración de directorios de datos de usuario o solución de problemas del shell de Electron.
- Tableau-prep-cli.bat: se utiliza para ejecutar flujos.Por ejemplo, pasar credenciales, parámetros y actualizar salidas de datos sin abrir la interfaz visual.

Este documento describe todas las opciones de sintaxis de línea de comandos que son compatibles con Tableau Prep y que están disponibles para los clientes, separadas por la utilidad donde está disponible.

En este documento no se incluye otra sintaxis de línea de comandos soportada que utilizan los desarrolladores y el soporte técnico de Tableau.

## Aplicación de Tableau Prep

Las siguientes acciones se pueden realizar desde la línea de comandos de la aplicación Tableau Prep.exe.

### Instalación

Instale Tableau Prep ejecutando el archivo .exe del instalador desde la línea de comandos del equipo como administrador.Para obtener más información, consulte [Instalar desde la línea de comandos](https://help.tableau.com/current/desktopdeploy/es-es/desktop_deploy_automate.htm).

**Nota:** Esta opción solo está disponible para Windows.

<table style="width: 100%;" class="simple-table"><colgroup><col style="width: 276px;"><col style="width: 875px;"></colgroup><tbody><tr><th>Sintaxis</th><th>Descripción</th></tr><tr><td><code>tableau_&lt;product_installer_name&gt;.exe /option1 /option2 PROPERTY1 PROPERTY2</code></td><td><p>Ejecute el comando como administrador desde el directorio en el que se encuentra el archivo .exe o bien debe especificar una ruta completa a la ubicación de dicho archivo en el equipo.No ejecute desde un directorio compartido.Para obtener una lista de las opciones de instalación admitidas, consulte <a href="https://help.tableau.com/current/desktopdeploy/es-es/desktop_deploy_cli_ref.htm#installer-options" target="_blank">Opciones del instalador</a>.Para obtener una lista de las propiedades del instalador admitidas, consulte <a href="https://help.tableau.com/current/desktopdeploy/es-es/desktop_deploy_cli_ref.htm#installer-properties" target="_blank">Propiedades del instalador</a>.</p><ul><li><p><code>tableau_&lt;product_installer_name&gt;.exe</code>: es el instalador de Tableau del producto y la versión que va a instalar.</p></li><li><p><code>option1, option2</code>, etc. es como desea que se ejecute el proceso de instalación.</p></li><li><p><code>PROPERTY1, PROPERTY2</code>, etc. le permiten especificar opciones de configuración que debe aplicar el instalador durante el proceso de instalación.</p></li></ul><p>Ejemplo:</p><p><code>tableauPrepBuilder-64bit-2026-2-0.exe /quiet /norestart ACCEPTEULA=1 CRASHDUMP="0" SENDTELEMETRY="0"</code></p><p>Este comando instala la versión 2026.2 de Tableau en modo silencioso (no muestra indicaciones, la IU ni el cuadro de diálogo de licencia).Finaliza la instalación sin reiniciar, acepta el acuerdo de licencia de usuario final (EULA) y desactiva la generación de informes de errores y de uso.</p></td></tr></tbody></table>

### Activación, licencia y registro

Use estos comandos para comprobar la licencia, activar el producto durante la instalación o después de la instalación y registrar el producto.Para obtener más información, consulte [Activar Tableau Desktop y Tableau Prep Builder](https://help.tableau.com/current/desktopdeploy/es-es/desktop_deploy_automate.htm#activate-tableau-desktop-and-tableau-prep-builder).

<table style="width: 100%;" class="simple-table"><colgroup><col style="width: 276px;"><col></colgroup><tbody><tr><th>Sintaxis</th><th>Descripción</th></tr><tr><td><code>--activate &lt;key&gt;</code></td><td><p>Active el producto con la clave de producto suministrada.Se cierra con el código 0 en caso de éxito.De lo contrario, se cierra con un código de error.También acepta un solo guion (-activate).</p><p>Para activar el producto durante la instalación, añada una sola línea de comandos que incluya la opción del instalador ACTIVATE_KEY "&lt;clave&gt;" y escriba la clave de producto entre comillas.</p></td></tr><tr><td><code>--register </code></td><td><p>Registrar el producto.También acepta un solo guion (-register).Para registrar Tableau desde la línea de comandos, necesita completar de forma previa los valores del Registro (Windows) o de .plist (Mac) en todos los equipos donde se ejecutará Tableau Prep Builder.</p><p>Para Windows, puede registrar el producto durante la instalación añadiendo una sola línea de comandos que incluya la opción del instalador REGISTER="1".</p><p>Para obtener más información, consulte <a href="https://help.tableau.com/current/desktopdeploy/es-es/desktop_deploy_automate.htm#register-tableau-desktop-and-tableau-prep-builder" target="_blank">Registrar <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> y Tableau Prep Builder</a>.</p></td></tr><tr><td><code>--check-license </code></td><td>Mostrar la interfaz de usuario de activación si no tiene licencia.</td></tr><tr><td><code>--refresh</code></td><td><p>Actualiza las licencias con la fecha en la que caduca su periodo de mantenimiento actual y detiene los mensajes de caducidad.Se cierra con el código 0 en caso de éxito.También acepta un solo guion (-refresh).</p><p><b>Windows</b>: Ejecute tableau.exe con la opción <code>--refresh</code> y una clave de producto.</p><p><b>MacOS</b>: Ejecute la opción <code>-refresh</code> del objeto de Tableau en la ruta de /Applications.</p></td></tr><tr><td><code>--return &lt;key&gt;</code></td><td><p>Desactive la clave de producto suministrada para que pueda reutilizarse.También acepta un solo guion (-return).</p><p><b>Windows</b>: Ejecute tableau.exe con la opción <code>-return</code> y una clave de producto.</p><p><b>MacOS</b>: Ejecute la opción <code>-return</code> del objeto de Tableau en la ruta de /Applications.</p></td></tr></tbody></table>

### Configuración y almacenamiento

Use estos comandos para configurar las opciones de archivo y las ubicaciones de repositorio.

<table style="width: 100%;" class="simple-table"><colgroup><col style="width: 276px;"><col></colgroup><tbody><tr><th>Sintaxis</th><th>Descripción</th></tr><tr><td><code>--settings-file &lt;file location&gt;</code></td><td><p>Cargue los ajustes de configuración de la aplicación desde el archivo dado.Puede especificarse varias veces para admitir configuraciones con capas, como cuando se utiliza una configuración de servidor proxy global para un usuario y una configuración de base de datos específica para un flujo.</p><p>Ejemplo de archivo .json:</p><pre xml:space="preserve">{
 "connection-sources":[
  {
	"endpoint":"prod-db-server.company.com",
	"username":"service_account_admin",
	"password":"secure_password_123"
	}
 ]
}</pre><p>Comando de ejemplo:</p><p><b>Windows</b>: <code>"C:\Program Files\Tableau\Tableau Prep Builder 2026.2\Tableau Prep Builder.exe" --settings-file "C:\ProgramData\Tableau\global-proxy-config.json" --settings-file  "C:\Users\jsmith\AppData\Roaming\Tableau\db-config.json"</code></p><p><b>MacOS</b><code>: /Applications/Tableau\ Prep\ Builder\ 2026.2.app/Contents/MacOS/Tableau\ Prep\ Builder --settings-file "/Library/Tableau/global-proxy-config.json" --settings-file "/Users/jsmith/Library/Application Support/Tableau/db-config.json"</code></p></td></tr><tr><td><code>--repository-location &lt;file path&gt; </code></td><td><p>Establezca el directorio del repositorio.De forma predeterminada, durante la instalación, Tableau Prep crea una carpeta en la carpeta Documentos llamada Mi repositorio de Tableau Prep.Esta carpeta contiene carpetas para flujos, fuentes de datos, conexiones, así como archivos de registro y una caché temporal.En entornos de servidor o de automatización, puede usar este comando para especificar una ubicación de repositorio alternativa e indicar la ejecución del flujo.</p><p>Ejemplo:</p><p><b>Windows</b>: "<code>C:\Program Files\Tableau\Tableau Prep Builder 2026.2\Tableau Prep Builder.exe" --repository-location "D:\Tableau_Data\My_Prep_Repo"</code></p><p><b>MacOS</b>: <code>/Applications/Tableau\ Prep\ Builder\ 2026.2.app/Contents/MacOS/Tableau\ Prep\ Builder --repository-location "/Users/jsmith/Documents/My Tableau Prep Repository"</code></p></td></tr><tr><td><code>--user-data-directory &lt;location&gt;</code></td><td><p>Directorio utilizado para almacenar datos de la aplicación Electron.</p><p>Mientras <code>--repository-location</code> administra los activos de su negocio (registros y datos), <code>--user-data-directory</code> administra el motor interno de la aplicación.</p><p>Como administrador, use esta marca si ejecuta Tableau Prep Builder en un entorno de alta concurrencia donde varios procesos necesitan estados de aplicación aislados o al solucionar errores persistentes de bloqueo de sesión en un servidor desatendido.</p><p class="note"><b>Nota</b>: Al ejecutar el comando, se crea automáticamente la carpeta especificada en <code>--user-data-directory</code>.Sin embargo, la cuenta de usuario que ejecuta el script debe tener permisos de “escritura” en ese directorio principal.</p><p>Ejemplo:</p><p><b>Windows</b>: <code> "C:\Program Files\Tableau\Tableau Prep Builder 2026.2\Tableau Prep Builder.exe" --user-data-directory "D:\Tableau_Data\Prep_AppData"</code></p><p><b>MacOS</b>: <code>/Applications/Tableau\ Prep\ Builder\ 2026.2.app/Contents/MacOS/Tableau\ Prep\ Builder --user-data-directory "/Users/jsmith/Library/Application Support/Tableau Prep"</code></p></td></tr></tbody></table>

### Abrir archivos

Use estos comandos para abrir archivos de flujo de Tableau Prep .tfl y .tflx.

<table style="width: 100%;" class="simple-table"><colgroup><col style="width: 276px;"><col></colgroup><tbody><tr><th>Sintaxis</th><th>Descripción</th></tr><tr><td><code>--tfl&lt;file&gt;</code></td><td><p>Abra el archivo de flujo .tfl especificado.Utilice comillas dobles si la ruta del archivo incluye espacios.</p><p>Ejemplo:</p><p><b>Windows</b>: “C:\Program Files\Tableau\Tableau Prep Builder 2026.2\Tableau Prep Builder.exe” -tfl “C:\Users\jsmith\Documents\My Flows\Clean_Sales_Data.tfl”</p><p><b>MacOS</b>: /Applications/Tableau\ Prep\ Builder\ 2026.2.app/Contents/MacOS/Tableau\ Prep\ Builder -tfl "/Users/jsmith/Documents/My Flows/Clean_Sales_Data.tfl"</p></td></tr><tr><td><code>--tflx&lt;file&gt; </code></td><td><p>Abra el archivo de flujo empaquetado .tflx especificado.</p><p>Ejemplo:</p><p><b>Windows</b>:<code>"C:\Program Files\Tableau\Tableau Prep Builder 2026.2\Tableau Prep Builder.exe" --tflx "C:\Users\jsmith\Desktop\Quarterly_Report.tflx"</code></p><p><b>MacOS</b>: <code>/Applications/Tableau\ Prep\ Builder\ 2026.2.app/Contents/MacOS/Tableau\ Prep\ Builder --tflx "/Users/jsmith/Desktop/Quarterly_Report.tflx"</code></p></td></tr></tbody></table>

## Aplicación de línea de comandos de Tableau Prep

Los siguientes comandos se pueden ejecutar mediante la interfaz de línea de comandos (tableau-prep-cli.bat) de Tableau Prep.

### Actualizar la salida de flujo

Utilice estas opciones para ejecutar el flujo desde la línea de comandos para actualizar la salida del flujo.Este método le permite ejecutar solo un flujo a la vez.Para obtener más información y límites, consulte [Actualizar los archivos de salida del flujo desde la línea de comandos](https://help.tableau.com/current/prep/es-es/prep_run_commandline.htm).

<table style="width: 100%;" class="simple-table"><colgroup><col style="width: 276px;"><col></colgroup><tbody><tr><th>Sintaxis</th><th>Descripción</th></tr><tr><td><code>-c, --connections &lt;path&gt;</code></td><td><p>La ruta al archivo de .json que contiene las credenciales de sus fuentes de datos y servidores.</p><p>Tableau Prep Builder usa la información del archivo de flujo y el archivo .json de credenciales para ejecutar el flujo cuando tenga conexiones remotas.Para obtener más información, consulte <a href="https://help.tableau.com/current/prep/es-es/prep_run_commandline.htm#credentials-json-file-requirements" target="_blank">Requisitos del archivo .json de credenciales</a>.</p><p>Si se conecta a una base de datos de Snowflake, asegúrese de incluir parámetros específicos como rol, almacén y, a veces, tokens de OAuth o autenticación del navegador externo.</p><p>Ejemplo de archivo de configuración de .json: Snowflake:</p><pre xml:space="preserve">{
 "connection-sources":[
  {
	"endpoint":"company_account.snowflakecomputing.com",
	"username":"SVC_TABLEAU_PREP",
	"password":"EncryptedPassword123",
	"attributes":{
	 "warehouse": "DATA_LOAD_WH",
	 "role": "TRANSFORM_ROLE"
	}
  }
 ]
}						</pre><p>Ejemplo:</p><p><b>Windows</b>:<code> "\[Tableau Prep Builder install location]\Tableau Prep Builder &lt;version&gt;\scripts"\tableau-prep-cli.bat -c "path\to\[your credential file name].json" -t "path\to\[your flow file name].tfl"</code></p><p><b>MacOS</b>:<code> /Applications/Tableau\ Prep\ Builder\ [Tableau Prep Builder version].app/Contents/scripts/./tableau-prep-cli -c path/to/[your credential file name].json -t path/to/[your flow file name].tfl</code></p></td></tr><tr><td><code>- p,  - - parameters</code></td><td><p>La ruta a un archivo de .json que anula los valores de los parámetros predeterminados en su flujo.Este es un archivo separado de su archivo credentials.json e incluye los nombres y valores de sus parámetros.</p><p>Para obtener más información, consulte “Ejecutar flujos que incluyen valores de parámetros” en <a href="https://help.tableau.com/current/prep/es-es/prep_run_commandline.htm#credentials-json-file-requirements" target="_blank">Requisitos del archivo .json de credenciales</a>.</p><p>Ejemplo:</p><p><b>Windows</b>: <code>"\[Tableau Prep Builder install location]\Tableau Prep Builder &lt;version&gt;\scripts"\tableau-prep-cli.bat -t "path\to\[your flow file name].tfl" -p|--parameters parameters.override.json</code></p><p><b>MacOS</b>: <code>/Applications/Tableau\ Prep\ Builder\ [Tableau Prep Builder version].app/Contents/scripts/./tableau-prep-cli -t path/to/[your flow file name].tfl -p|--parameters parameters.override.json</code></p></td></tr><tr><td><code>-t,--tflFile &lt;file path&gt;</code></td><td>La ruta al archivo de flujo de Tableau Prep.</td></tr><tr><td><code>-inc, --incrementalRefresh </code></td><td><p>Si no tiene Tableau Prep Conductor habilitado en el servidor para programar las ejecuciones de flujo, puede ejecutar usar este comando para ejecutar su flujo usando la actualización incremental.Para obtener más información, consulte Ejecutar el flujo con la actualización incremental habilitada.</p><p>Ejemplo:</p><p><b>Windows</b>: <code>"\[Tableau Prep Builder install location]\Tableau Prep Builder &lt;version&gt;\scripts"\tableau-prep-cli.bat --incrementalRefresh -t "path\to\[your flow file name].tfl"</code></p><p><b>MacOS</b>: <code>/Applications/Tableau\ Prep\ Builder\ [Tableau Prep Builder version].app/Contents/scripts/./tableau-prep-cli --incrementalRefresh -t path/to/[your flow file name].tfl</code></p></td></tr></tbody></table>

### Comandos varios

Use estos comandos para imprimir la versión de Tableau Prep, activar el modo de depuración para depurar un proceso de flujo, deshabilitar la validación SSL, etc.

<table style="width: 100%;" class="simple-table"><colgroup><col style="width: 276px;"><col></colgroup><tbody><tr><th>Sintaxis</th><th>Descripción</th></tr><tr><td><code>--version</code></td><td>Genera la versión actual de la CLI de Tableau Prep Builder y finaliza inmediatamente el proceso.</td></tr><tr><td><code>-d, --debug </code></td><td><p>Activa el modo de depuración.Genera registros detallados en la carpeta del repositorio para solucionar problemas.Los archivos de registro se almacenan en: My Tableau Prep Builder Repository\Command Line Repository\Logs</p><p>Ejemplo:</p><p><b>Windows</b>: <code>"\[Tableau Prep Builder install location]\Tableau Prep Builder &lt;version&gt;\scripts"\tableau-prep-cli.bat --debug -t "[your flow file name].tfl"</code></p><p><b>MacOS</b>: <code>/Applications/Tableau\ Prep\ Builder\ [Tableau Prep Builder version].app/Contents/scripts/./tableau-prep-cli --debug -t “[your flow file name]”.tfl</code></p></td></tr><tr><td><code>-dsv, --disableSslValidation </code></td><td><p>Deshabilita la validación de certificados SSL (útil para ciertos entornos de servidores internos).Cuando se ejecuta esta opción en MacOS, puede aparecer un cuadro de diálogo preguntando por el usuario y la contraseña.</p><p>A partir de la versión 2019.3.2 de Tableau Prep Builder, puede usar este parámetro adicional para desactivar este cuadro de diálogo de cadena de claves.</p><p>Ejemplo:</p><p><b>MacOS</b>: <code>/Applications/Tableau\ Prep\ Builder\ [Tableau Prep Builder version].app/Contents/scripts/./tableau-prep-cli -dsv -c path/to/[your credential file name].json -t path/to/[your flow file name].tfl</code></p></td></tr><tr><td><code>-h, --help</code></td><td><p>Muestra el menú de ayuda para las opciones de línea de comandos.</p></td></tr></tbody></table>