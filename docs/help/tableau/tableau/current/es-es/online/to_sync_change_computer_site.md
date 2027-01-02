---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: fd73483f402f2ccdc945d1d224d8c6d26496ed943571a1de00d2beedd04f7869
title: Cambiar la configuración del cliente de Bridge
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/online/to_sync_change_computer_site.md
canonical_url: https://help.tableau.com/current/online/es-es/to_sync_change_computer_site.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 11caf8496d8ecbcf082eae68cb9a45e83d279042d28b7b38cee859f2aa3db3f6
description: Change Tableau Bridge client settings using the configuration file.
products:
  - Tableau Cloud
---
[Saltar al contenido principal](#main-content)

# Cambiar la configuración del cliente de Bridge

Hay varias opciones de cliente de Bridge que el administrador del sitio puede configurar para cambiar la forma en que se ejecuta un cliente.

## Cliente de Windows

La ubicación predeterminada del archivo de configuración de los clientes de Windows es `C:\Users\jsmith\Documents\My Tableau Bridge Repository\Configuration\TabBridgeClientConfiguration.txt`.Debe reiniciarse el cliente para que se apliquen los cambios realizados en el archivo de configuración.

## Bridge para Linux para contenedores

El archivo `TabBridgeClientConfiguration.txt` se genera con configuraciones predeterminadas la primera vez que ejecuta el cliente de Bridge.

Para realizar cambios en la configuración, edite el archivo `TabBridgeClientConfiguration.txt` y cree un nuevo contenedor de Docker con el archivo actualizado.Para obtener más información sobre cómo crear y actualizar un contenedor, consulte [Cómo incluir una aplicación en un contenedor (en inglés)](https://docs.docker.com/get-started/02_our_app/).

## Programas de Bridge heredados

En algunos casos, un propietario de una fuente de datos podría ser responsable de algunas de las tareas descritas en este tema si mantiene su propio cliente para ejecutar programas de Bridge heredados.

## Configuración del cliente de Bridge

### serviceConnectionSettings

Configuración: `serviceConnectionSettings`

Opciones:

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 210px;"><col></colgroup><tbody><tr><td><code>serviceUrl</code></td><td>URL del sitio de Tableau<p><i>No configurable</i></p></td></tr><tr><td><code>proxyServer</code></td><td>Servidor proxy y puerto<p><i>Configurable</i></p></td></tr></tbody></table>

#### Ejemplo

Debe reiniciarse el cliente para que se apliquen los cambios realizados en el archivo de configuración.

```
"serviceConnectionSettings" : {
	"serviceUrl" : "https://online.tableau.com",
	"proxyServer" : {
	"serverName" : "http://localhost",
	"serverPort" : 8888
	}
```

### connection

Configuración: `connection`

Opciones:

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 210px;"><col></colgroup><tbody><tr><td><code>connectTimeout</code></td><td>El cliente de Bridge espera un tiempo cuando intenta conectarse a Tableau Cloud.<p>Valor predeterminado: 1 minuto</p><p><i>Configurable</i></p></td></tr><tr><td><code>operationTimeout</code></td><td>El tiempo de espera del cliente de Bridge para cada llamada a la API del servidor (como VizPortal) después de conectarse correctamente a Tableau Cloud.<p>Valor predeterminado: 15 minutos</p><p><i>Configurable</i></p></td></tr><tr><td><code>maxAttemptsToRedirectHttpRequests</code></td><td>Una llamada de API a un servidor se puede redirigir de POD a POD.Este número especifica el número máximo de redireccionamientos por llamada a la API del servidor.Valor predeterminado: 20<p><i>Configurable</i></p></td></tr></tbody></table>

#### Ejemplo

```
"connection" : {
	"connectTimeout" : "00:01:00",
	"operationTimeout" : "00:15:00",
	"maxAttemptsToRedirectHttpRequests" : 20
	}
```

### dataSourceRefreshSettings

Configuración: `dataSourceRefreshSettings`

Opciones:

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 210px;"><col></colgroup><tbody><tr><td><code>shutdownTimeoutInSeconds</code></td><td><i>No configurable</i></td></tr><tr><td><code>downloadDataSourcesInterval</code></td><td>El intervalo de tiempo para la descarga temporal de los nombres de las fuentes de datos en tiempo real y de extracción que se asignan al cliente para los programas heredados.<p>Valor predeterminado: 30 minutos.<br></p><p><i>Configurable</i><br></p></td></tr><tr><td><code>checkRefreshDataSourcesInterval</code></td><td>El intervalo de tiempo para que el cliente de Bridge verifique las fuentes de datos asignadas al cliente para establecer si se necesita una actualización para los programas heredados.<p>Valor predeterminado: 5&nbsp;segundos</p><p><i>Configurable</i></p></td></tr><tr><td><code>extractRefreshTimeout</code></td><td>Aplica un límite de tiempo en las actualizaciones realizadas por el cliente.El límite de tiempo de espera es el tiempo de más largo permisible para que una sola extracción complete su actualización antes de que el cliente la cancele.Si se cancela una actualización de extracción porque se alcanzó el límite de tiempo de espera, recibirá una notificación en el cliente y se enviará una alerta por correo electrónico al propietario de la fuente de datos.<p>Valor predeterminado: 24 horas.</p><p>Para conexiones virtuales, el límite de tiempo de espera de actualización de extracción predeterminado es de 2&nbsp;horas y lo controla Tableau Cloud. El límite de tiempo no lo puede controlar el cliente de Bridge.</p><p><i>Configurable</i></p></td></tr><tr><td><code>maxRemoteJobConcurrency</code></td><td>Especifica el número máximo de trabajos de actualización remota simultáneos (extracciones PDS) permitidos para un solo cliente.<p>Valor predeterminado:&nbsp;10</p><p>Mínimo:&nbsp;1</p><p>Máximo: 90</p><p><i>Configurable</i></p><p>Para aplicar esta configuración:</p><ol><li value="1"><p>Desvincule el cliente.</p></li><li value="2"><p>Vuelva a vincular el cliente e inicie sesión.</p></li><li value="3"><p>Asigne el cliente a un grupo con nombre.</p></li></ol><p><b>Nota:</b> Para los usuarios de Windows, si la aplicación informa de un error incorrecto que requiere una acción diferente tras cambiar esta configuración, borre manualmente las credenciales de Bridge del almacenamiento seguro de Windows.</p></td></tr><tr><td><code>JSONLogForExtractRefresh</code></td><td>Cuando se establece en true, el cliente genera un archivo de registro adicional en formato JSON.El registro captura las métricas de las actualizaciones de extracciones, tanto para actualizaciones de Bridge heredadas como remotas, con una línea por extracción.<p><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> puede leer el formato del archivo de registro JSON y se puede utilizar como fuente de datos para crear visualizaciones en tiempo real.Para obtener más información, consulte <a href="https://help.tableau.com/current/pro/desktop/es-es/examples_json.htm">Archivo JSON</a>.</p><p>Este es un ejemplo del archivo de registro: <code>
							ExtractRefreshMetrics_&lt;timestamp&gt;.json</code><br>Cambiar el valor de esta opción de configuración requiere reiniciar el cliente de Bridge.</p><p>Las opciones de configuración de <code>loggerSettings </code> se aplican al archivo de registro JSON.</p><p>Valor predeterminado: false</p><p><i>Configurable</i></p></td></tr><tr><td><code>dataSources</code></td><td>Se aplica a los trabajos de actualización de programas de Bridge heredados.Los usuarios no pueden editar esto.<br>Proporciona una lista de ubicaciones de archivos locales asignadas para fuentes de datos basadas en archivos.<p><i>No configurable</i></p></td></tr></tbody></table>

#### Ejemplo

Para controlar el uso indebido de extracciones o actualizaciones, puede aplicar un límite de tiempo (también conocido como límite de tiempo de espera) en las actualizaciones realizadas por un cliente con `extractRefreshTimeout`.El límite de tiempo de espera es el tiempo de más largo permisible para que una sola extracción complete su actualización antes de que el cliente la cancele.

**Nota**: Para extracciones de conexiones virtuales, el valor de `extractRefreshTimeout` es de 2 horas, y no puede ser controlado por el cliente de Bridge.Como alternativa, puede modificar la conexión virtual para que se actualice dentro de la ventana predeterminada de 2 horas o cambiar a una fuente de datos publicada.

De forma predeterminada, el límite de tiempo de espera para un cliente es de 24 horas.Puede cambiar el límite de tiempo de espera de un cliente mediante el archivo de configuración de Bridge.Si se cancela una actualización de extracción porque se alcanzó el límite de tiempo de espera, recibirá una notificación en el cliente y se enviará una alerta por correo electrónico al propietario de la fuente de datos.

Debe reiniciarse el cliente para que se apliquen los cambios realizados en el archivo de configuración.

```
"dataSourceRefreshSettings" : {
	"shutdownTimeoutInSeconds" : "00:00:30",
	"downloadDataSourcesInterval" : "00:30:00",
	"checkRefreshDataSourcesInterval" : "00:00:05",
	"extractRefreshTimeout" : "24:00:00",
	"maxRemoteJobConcurrency" : 10,
	"JSONLogForExtractRefresh" : false,
	"dataSources" : [
	]
}
```

### loggerSettings

Configuración: `loggerSettings`

Opciones:

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 210px;"><col></colgroup><tbody><tr><td><code>maxLogFileSizeInMB</code></td><td>Tamaño máximo de los archivos de registro en MB.Cuando un archivo de registro supera ese límite de tamaño, se crea un nuevo archivo de registro.<p>Valor predeterminado: 25&nbsp;MB.</p><p><i>Configurable</i></p></td></tr><tr><td><code>maxBackupLogFileCount</code></td><td>Número máximo de archivos de registro de Bridge permitidos.Cuando el número de archivos de registro supera el límite, se elimina el archivo de registro más antiguo.<p>El valor predeterminado es&nbsp;40.<br></p><p><i>Configurable</i><br></p></td></tr><tr><td><code>remoteRequestLogFileLifeSpan</code></td><td>Se crea un nuevo conjunto de archivos de registro por cada trabajo de actualización de Bridge que se envía al cliente:<p><code>tabbridgeclijob_&lt;process_id, and if the data source is JDBC-based: fjprotocolserver_&lt;process_id&gt;, and stdout_jprotocolserver_&lt;process_id&gt;</code>.</p><p>De forma predeterminada, la cantidad máxima de tiempo que los archivos de registro permanecen en la carpeta Registros antes de eliminarse es de 8 horas si la cantidad de archivos de registro excede <code>maxBackupLogFileCount</code>.De lo contrario, estos archivos de registro se conservan indefinidamente mientras el número de archivos de registro sea menor o igual a <code>maxBackupLogFileCount</code>.</p><p><code>&lt;process_id&gt;</code> representa el ID del proceso de Windows.</p><p>Valor predeterminado: 8 horas</p><p><i>Configurable</i></p></td></tr></tbody></table>

#### Ejemplo

El cliente crea registros de actividades como parte de su funcionamiento normal.Puede usar estos registros para supervisar las actualizaciones, solucionar problemas con Bridge, o bien si el servicio de asistencia de Tableau le solicita los registros para ayudarle a solucionar un problema.

Puede administrar el tamaño de los archivos de registro de Bridge o aumentar el tiempo que permanecen los archivos de registro antes de eliminarse en el archivo TabBridgeClientConfiguration.txt.

Nota: Los archivos de registro denominados tabprotosrv\* varían de otros archivos de registro de Bridge.El tamaño máximo es de 1 MB y el número máximo de archivos de registro permitidos es 8192.Estos valores tampoco se pueden configurar.

```
"loggerSettings" : {
	"maxLogFileSizeInMB" : 25,
	"maxBackupLogFileCount" : 40,
	"remoteRequestLogFileLifeSpan" : "00:00:00"
}
```

### dataSyncRestartInterval

Configuración: `dataSyncRestartInterval`

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 210px;"></colgroup><tbody><tr><td><p>Establece el intervalo de reinicio de la sincronización de datos.</p><p><i>Configurable</i></p></td></tr></tbody></table>

### internetConnectionMonitorInterval

Configuración: `internetConnectionMonitorInterval`

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 210px;"></colgroup><tbody><tr><td><p>Intervalo para que Bridge haga ping a Internet para determinar si hay una conexión válida.</p><p>Valor predeterminado: 30&nbsp;segundos</p><p><i>Configurable</i></p></td></tr></tbody></table>

### secureStorageMonitorInterval

Configuración: `secureStorageMonitorInterval`

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 210px;"></colgroup><tbody><tr><td>El intervalo para que Bridge determine el almacenamiento seguro.<p><i>No configurable</i></p></td></tr></tbody></table>

#### cleanUpTempDirOnStartUp

Configuración: `cleanUpTempDirOnStartUp`

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 210px;"></colgroup><tbody><tr><td><p>Determina si se eliminan los archivos temporales cuando se inicia el cliente de Bridge.</p><p>Valor predeterminado: true</p><p><i>Configurable</i></p></td></tr></tbody></table>

#### JSONLogForLiveQuery

Configuración: `JSONLogForLiveQuery`

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 210px;"></colgroup><tbody><tr><td>Cuando se establece en true, el cliente genera un archivo de registro adicional en formato JSON.El registro recoge las métricas de la solicitud de consulta en tiempo real, con una línea por extracción.<p><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> puede leer el formato del archivo de registro JSON y se puede utilizar como fuente de datos para crear visualizaciones en tiempo real.Para obtener más información, consulte Archivo JSON.</p><p>Cambiar el valor de esta opción de configuración requiere reiniciar el cliente de Bridge.</p><p>Valor predeterminado: true</p><p><i>Configurable</i></p></td></tr></tbody></table>

#### Ejemplo

```
"dataSyncRestartInterval" : "24:00:00",
"internetConnectionMonitorInterval" : "00:00:30",
"secureStorageMonitorInterval" : "00:00:30",
"cleanUpTempDirOnStartUp" : true,,
"JSONLogForLiveQuery" : true
}
```

## Archivo de configuración predeterminado

Para copiar el archivo de configuración predeterminado, haga clic en el icono **Copiar al portapapeles** que aparece en la esquina superior derecha.

```
{
	"serviceConnectionSettings" : {
		"serviceUrl" : "https://online.tableau.com/",
		"connection" : {
			"connectTimeout" : "00:01:00",
			"operationTimeout" : "00:15:00",
			"maxAttemptsToRedirectHttpRequests" : 20
		},
	},
	"dataSourceRefreshSettings" : {
		"shutdownTimeoutInSeconds" : "00:00:30",
		"downloadDataSourcesInterval" : "00:30:00",
		"checkRefreshDataSourcesInterval" : "00:00:05",
		"extractRefreshTimeout" : "24:00:00",
		"maxRemoteJobConcurrency" : 10,
		"JSONLogForExtractRefresh" : false,
		"dataSources" : [
		]
	},
	"loggerSettings" : {
	"maxLogFileSizeInMB" : 25,
		"maxBackupLogFileCount" : 40,
		"remoteRequestLogFileLifeSpan" : "08:00:00"
	},
	"dataSyncRestartInterval" : "24:00:00",
	"internetConnectionMonitorInterval" : "00:00:30",
	"secureStorageMonitorInterval" : "00:00:30",
	"cleanUpTempDirOnStartUp" : true,
	"JSONLogForLiveQuery" : true
}
```

## Otros artículos de esta sección