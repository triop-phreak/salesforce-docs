---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: bafdd6ac922fc92d5646c4dacdf88d14f94811d14271f795dec468776298c246
title: Utilidad de línea de comando de extracción de datos de Tableau
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/pro/desktop/extracting_TDE.md
canonical_url: https://help.tableau.com/current/pro/desktop/es-es/extracting_TDE.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 42f00686b5474f4d2d931c7cfc5d66f4c56728fbb7020606f6eac4ad3e7530d6
description: Automate extract refresh tasks using the Tableau Data Extract Command-Line Utility.
products:
  - Tableau Desktop
---
[Saltar al contenido principal](#main-content)

# Utilidad de línea de comando de extracción de datos de Tableau

Puede automatizar las tareas de actualización de extracciones con la utilidad de línea de comandos de extracción de datos de Tableau. Esta utilidad de línea de comandos se incluye en Tableau Desktop y permite actualizar fuentes de datos de extracción publicadas o anexar datos a estas desde un archivo.

Los requisitos para utilizar la utilidad de línea de comandos de extracción de datos de Tableau son los siguientes:

- Está disponible con Tableau Desktop en Windows y solo se puede ejecutar en un sistema Windows.
- No está disponible con la versión de prueba de Tableau Desktop.
- Puede utilizarse para extraer fuentes de datos que no usen OAuth.
- Puede utilizarla únicamente para actualizar fuentes de datos de conexión única. No funciona con las fuentes de datos de varias conexiones.

**Obsoleto en octubre de 2022:** Esta utilidad no está disponible en versiones posteriores debido al requisito de [autenticación multifactor](https://help.tableau.com/current/online/es-es/to_security_mfa.htm) en Tableau Cloud. Para actualizar las fuentes de datos o datos de conexiones virtuales a las que Tableau Cloud no puede acceder directamente, use Tableau Bridge. Para obtener más información, consulte [Configurar un programa de actualización de Bridge](https://help.tableau.com/current/online/es-es/to_sync_schedule.htm).  
  
Para iniciar trabajos de actualización usando un script, use tabcmd [refreshextracts](https://help.tableau.com/current/server/es-es/tabcmd_cmd.htm#refreshextracts-workbookname-or-datasourcename) o la API de REST [Ejecutar tarea de actualización de extracción](https://help.tableau.com/current/api/rest_api/en-us/REST/rest_api_ref.htm#run_extract_refresh_task).

## Ejecutar la utilidad

1. Abra la línea de comando como administrador y cambie al directorio bin de Tableau Desktop. Por ejemplo:
    
    `cd C:\Program Files\Tableau\Tableau 2022.4\bin`
2. Use uno de los comandos siguientes (agregue parámetros como se describe posteriormente en las tablas).
    
    - `tableau refreshextract`
    - `tableau addfiletoextract`

**Nota:** Al usar la utilidad, siempre especifique `tableau` en la línea de comando en scripts, nunca `tableau.exe`.

**Nota:** Para solucionar el problema, compruebe los registros en el archivo tableaucom.txt en la carpeta \\Mi repositorio de Tableau\\Logs.

**Nota:** En un ambiente de sitios múltiples, especifique el sitio al que se aplica el comando.

## La sintaxis y los parámetros para el comando tableau refreshextract

Utilice `tableau refreshextract` para actualizar una extracción en Tableau Server o Tableau Cloud. Actualizar un extracto actualiza un extracto existente con cualquier modificación que se haya realizado en la fuente de datos desde la última actualización.

Para ver la ayuda para este comando, escriba en la línea de comando de Windows el siguiente comando:

`tableau help refreshextract`

### Uso de parámetros

- Todas las opciones tienen una forma completa que puede usar con un guion doble (por ejemplo, `--server`).
- Algunas opciones también tienen una forma corta que se puede usar con un solo guion (por ejemplo, `-s`).
- Si el valor de una opción contiene espacios, enciérrelo entre comillas.
- La fuente de datos que se actualiza debe ser la original, no una con formato `.hyper`.

### opciones de comando tableau refreshextract

<table><colgroup><col style="width: 25%;"><col style="width: 30%;"><col style="width: 45%;"></colgroup><tbody><tr><td><b>Forma corta</b></td><td><b>Forma completa</b></td><td><b>Descripción</b></td></tr><tr><td>&nbsp;</td><td><code>--source-username &lt;user name&gt;</code></td><td><p>Nombre de usuario válido para la conexión a la fuente de datos.</p><p>Utilice esta opción con <code>--source-password</code>, o utilice</p><p><code>--original-file</code> en lugar de las opciones de nombre de usuario y contraseña.</p><p class="note"><b>Nota</b>: Debe proporcionar el nombre de usuario y la contraseña al actualizar un extracto publicado, aunque la fuente de datos se haya publicado originalmente con las credenciales incrustadas.</p></td></tr><tr><td>&nbsp;</td><td><code>--source-password "&lt;password&gt;"</code></td><td><p>La contraseña del usuario de la fuente de datos.</p></td></tr><tr><td>&nbsp;</td><td><p><code>--original-file &lt;path and file name&gt;</code></p><p>o</p><p><code>--original-file&nbsp;&lt;path and folder name&gt;</code></p></td><td><p>Ruta de acceso y nombre de archivo de la fuente de datos que se va a actualizar en el servidor. Por ejemplo: <code>--original-file c:\folder\file.csv</code></p><p>Para actualizar una fuente de datos de varios archivos, pase la ruta de acceso a una carpeta que contenga los archivos de datos. Por ejemplo: <code>--original-file c:\folder</code>.</p><p>Si el archivo se encuentra en un recurso compartido de la red, use el formato UNC para la ruta: <code>\\server\path\filename.csv</code></p></td></tr><tr><td>&nbsp;</td><td><code>--force-full-refresh</code></td><td><p>Si la fuente de datos se configura para actualizaciones incrementales, use esta opción para forzar una actualización de extractos completa. Si no se incluye esta opción, se realizará una actualización incremental. No todas las fuentes de datos admiten actualizaciones incrementales.</p></td></tr><tr><td><code>-s &lt;server http address&gt;</code></td><td><code>--server  &lt;URL&gt;</code></td><td><p>La URL para el Tableau Server en el que se publicaron los datos.</p><p>Para Tableau Cloud, especifique <code>https://online.tableau.com</code>.</p></td></tr><tr><td><code>-t &lt;site id&gt;</code></td><td><code>--site &lt;siteid&gt;</code></td><td><p>En un ambiente de sitios múltiples, especifica el sitio al que se aplica el comando. Para Tableau Cloud, use este argumento si su nombre de usuario está asociado con más de un sitio. Para Tableau Server, si no especifica un sitio, se asume el sitio predeterminado.</p><p>El ID de sitio es independiente del nombre de sitio, y se indica en la URL cuando ve el sitio en un explorador. Por ejemplo, si la URL para la página que ve tras iniciar sesión en Tableau Cloud es</p><pre xml:space="preserve">https://online.tableau.com/t/vernazza/views</pre><p>el ID de sitio es <i>vernazza</i>.</p></td></tr><tr><td>&nbsp;</td><td><code>--datasource &lt;datasource&gt;</code></td><td><p>Nombre de la fuente de datos, como aparece en Tableau Server o Tableau Cloud.</p></td></tr><tr><td>&nbsp;</td><td><code>--project &lt;projectname&gt;</code></td><td><p>El proyecto al cual pertenece la fuente de datos. Si se omite esta opción, se asume el proyecto predeterminado.</p><p>Si el proyecto que desea especificar es un proyecto secundario anidado a una jerarquía de proyecto, debe usar este parámetro junto con el parámetro <code>--parent-project-path</code>.</p></td></tr><tr><td>&nbsp;</td><td><code>--parent-project-path path/to/project</code>.</td><td><p>Si un proyecto en el que se publica la fuente de datos no está en el nivel superior de una jerarquía de proyecto, use este parámetro junto con el parámetro <code>--project</code> para especificar la ruta al proyecto anidado.</p><p>Use el siguiente carácter de barra&nbsp;(<code>/</code>) para delimitar los niveles de proyecto de la jerarquía. Use la barra invertida (<code>\</code>) para escapar de las instancias de caracteres de barra en los nombres de proyecto.</p><p>Por ejemplo, para un proyecto llamado Sandbox, en el proyecto Social, en el nivel superior de Marketing:</p><p><code>--project Sandbox --parent-project-path Marketing/Social</code>.</p></td></tr><tr><td><code>-u &lt;user name&gt;</code></td><td><code>--username &lt;username&gt;</code></td><td><p>Usuario de Tableau Server o Tableau Cloud válido.</p></td></tr><tr><td><code>-p "&lt;password&gt;"</code></td><td><code>--password  "&lt;password&gt;"</code></td><td><p>Contraseña para el usuario de Tableau Server o Tableau Cloud especificado.</p></td></tr><tr><td>&nbsp;</td><td><code>--proxy-username &lt;username&gt;</code></td><td><p>El nombre de usuario para un servidor proxy.</p></td></tr><tr><td>&nbsp;</td><td><code>--proxy-password "&lt;password&gt;"</code></td><td><p>La contraseña para un servidor proxy.</p></td></tr><tr><td><code>-c "&lt;path and file name&gt;"</code></td><td><code>--config-file  "&lt;path and file name&gt;"</code></td><td><p>La información de ruta y nombre de archivo de un archivo que contiene opciones de configuración para el comando. La ruta de acceso siempre se debe delimitar mediante comillas dobles. Para obtener más información, consulte <a href="#Using" class="xref">Uso de un archivo de configuración</a> a continuación.</p></td></tr></tbody></table>

### Comando de ejemplo tableau refreshextract

El siguiente comando actualiza un extracto llamado CurrentYrOverYrStats que se ha publicado en un Tableau Server local. Este comando especifica lo siguiente:

- El nombre de su Tableau Server.
- Nombre de usuario y contraseña de servidor.
- Nombre de proyecto.
- El nombre de la fuente de datos a actualizar, junto con el nombre de usuario y contraseña de la fuente de datos.

`C:\Program Files\Tableau\Tableau 2022.4\bin>tableau refreshextract --server https://our_server_name --username OurServerSignIn --password "OurServerPwd" --project "New Animations" --datasource "CurrentYrOverYrStats" --source-username OurDatabaseSignIn --source-password "OurDatabasePassword"   `

El siguiente comando actualiza un extracto llamado CurrentYrOverYrStats que se ha publicado en Tableau Cloud. Este comando especifica lo siguiente:

- Usuario y contraseña de Tableau Cloud.
- Sitio y nombres de proyecto de Tableau Cloud.
- La fuente de datos, que en este caso es hospedada por un proveedor de fuente de datos basado en la nube (por ejemplo, Salesforce.com), y el nombre de usuario y contraseña para iniciar sesión en la fuente de datos hospedada.

`C:\Program Files\Tableau\Tableau 2022.4\bin>tableau refreshextract --server https://online.tableau.com --username email@domain.com --password "OurServerPwd" --site vernazza --project "New Animations" --datasource "CurrentYrOverYrStats" --source-username database_user@hosted_datasource_provider.com --source-password "db_password"`

Para actualizar un extracto de fuentes de datos basadas en archivos, proporcione la ruta del archivo original en el que se basó para crear el extracto. Si el archivo se encuentra en un recurso compartido de la red, use el formato UNC en vez de una unidad asignada.

`C:\Program Files\Tableau\Tableau 2022.4\bin>tableau refreshextract --server https://online.tableau.com --username email@domain.com --password "OurServerPwd" --site vernazza --project "New Animations" --datasource "CurrentYrOverYrStats" --original-file "\\server\path\filename.csv"`

## Sintaxis para tableau addfiletoextract

Use `tableau addfiletoextract` para anexar contenido del archivo a un extracto publicado en Tableau Server o Tableau Cloud. Este comando combina ambos archivos.

Si desea simplemente actualizar un extracto existente con los últimos cambios, use el comando `refreshextract` en su lugar. Usar `addfiletoextract` para actualizar un extracto existente duplicará los datos en su lugar.

Para ver la ayuda para este comando, escriba en la línea de comando de Windows el siguiente comando:

`tableau help addfiletoextract`

Todas las opciones tienen una forma completa que puede usar con un guion doble (por ejemplo, `--server`). Algunas opciones también tienen una forma corta que se puede usar con un solo guion (por ejemplo, `-s`). Si el valor de una opción contiene espacios, enciérrelo entre comillas.

### opciones de comando addfiletoextract de tableau

<table><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Forma corta</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Forma completa</b></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><b>Descripción</b></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><code>--file &lt;path and file name&gt;</code></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>La información de ruta y nombre de archivo de un archivo de datos que contiene los datos que anexar. El archivo puede ser Excel, Access, una extracción de datos de Tableau o un archivo de texto delimitado. No puede estar protegido por contraseña. Use el formato UNC si el archivo está en un recurso de uso compartido de red. Por ejemplo: <code>\\server\path\filename.csv</code></p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><code>-s &lt;server http address&gt;</code></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><code>--server  &lt;URL&gt;</code></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>La URL para el Tableau Server en el que se publicaron los datos.</p><p>Para Tableau Cloud, especifique <code>https://online.tableau.com</code>.</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><code>-t &lt;site id&gt;</code></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><code>--site &lt;site id&gt;</code></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>En un ambiente de sitios múltiples, especifica el sitio al que se aplica el comando. Para Tableau Cloud, debe incluir este argumento si su nombre de usuario está asociado con más de un sitio. Para Tableau Server, si no especifica un sitio, se asume el sitio predeterminado.</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><code>--datasource &lt;datasource&gt;</code></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>Nombre de la fuente de datos, como aparece en Tableau Server o Tableau Cloud.</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><code>--project &lt;projectname&gt;</code></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>El proyecto al cual pertenece la fuente de datos. Si se omite esta opción, se asume el proyecto predeterminado.</p><p>Si el proyecto que desea especificar es un proyecto secundario anidado a una jerarquía de proyecto, debe usar este parámetro junto con el parámetro <code>--parent-project-path</code>.</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><code>--parent-project-path path/to/project</code>.</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>Si un proyecto en el que se publica la fuente de datos no está en el nivel superior de una jerarquía de proyecto, use este parámetro junto con el parámetro <code>--project</code> para especificar la ruta al proyecto anidado.</p><p>Use el siguiente carácter de barra&nbsp;(<code>/</code>) para delimitar los niveles de proyecto de la jerarquía. Use la barra invertida (<code>\</code>) para escapar de las instancias de caracteres de barra en los nombres de proyecto.</p><p>Por ejemplo, para un proyecto llamado Sandbox, en el proyecto Social, en el nivel superior de Marketing:</p><p><code>--project Sandbox --parent-project-path Marketing/Social</code>.</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><code>-u &lt;username&gt;</code></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><code>--username &lt;username&gt;</code></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>Usuario de Tableau Server o Tableau Cloud válido.</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><code>-p "&lt;password&gt;"</code></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><code>--password  "&lt;password&gt;"</code></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>Contraseña para el usuario de Tableau Server o Tableau Cloud especificado.</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><code>--proxy-username &lt;username&gt;</code></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>El nombre de usuario para un servidor proxy.</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><code>--proxy-password "&lt;password&gt;"</code></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>La contraseña para un servidor proxy.</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><code>-c "&lt;path and filename&gt;"</code></td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><code>--config-file "&lt;path and filename&gt;"</code></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1"><p>La información de ruta y nombre de archivo de un archivo que contiene opciones de configuración para el comando. La ruta de acceso siempre se debe delimitar mediante comillas dobles. Para obtener más información, consulte <a href="#Using" class="xref">Uso de un archivo de configuración</a> a continuación.</p></td></tr></tbody></table>

### Comando de ejemplo tableau addfiletoextract

`C:\Program Files\Tableau\Tableau 2022.4\bin>tableau addfiletoextract --server https://our_server_name --username OurServerSignIn --password "OurServerPwd" --project "New Animations" --datasource "CurrentYrOverYrStats" --file "C:\Users\user1\Documents\DataUploadFiles\AprMay.csv"`

`C:\Program Files\Tableau\Tableau 2022.4\bin>tableau addfiletoextract --server https://online.tableau.com --username email@domain.com --password "OurServerPwd" --site vernazza --project "New Animations" --datasource "CurrentYrOverYrStats" --file "C:\Users\user2\Documents\DataUploadFiles\AprMay.csv"`

## Uso de un archivo de configuración

Puede usar un editor de texto sencillo (como Bloc de notas o TextEdit) para crear un archivo de configuración (con la extensión .config) que se puede usar con `tableau refreshextract` o `tableau addfiletoextract`. Un archivo de configuración puede ser útil si espera actualizar la misma fuente de datos varias veces a través del tiempo. En lugar de tener que escribir las mismas opciones cada vez que ejecute un comando, especifica el archivo de configuración. Un archivo de configuración tiene la ventaja de no exponer nombres de usuario y contraseñas en la línea de comando.

### Crear el archivo de configuración

Por ejemplo, supongamos que creó un archivo llamado config.txt y lo guardó en su carpeta Documentos. Y en el archivo, incluyó la información de parámetros que se muestra a continuación.

Para un extracto publicado en Tableau Server:

`server=https://our_server_name   username=OurServerSignIn   password=OurServerPwd   project=New Animations   datasource=CurrentYrOverYrStats`

Para una extracción de una fuente de datos hospedada, publicada en Tableau Cloud, donde **servidor** es **https://online.tableau.com**:

`server=https://online.tableau.com   site=vernazza   username=email@domain.com   password=OurPassword   project=New Animations   datasource=CurrentYrOverYrStats   source-username=database_user@hosted_datasource_provider.com   source-password=db_password`

### Referencia al archivo de configuración desde la línea de comando

Después de crear el archivo de configuración, ejecute el comando `tableau refreshextract` o el comando `tableau addfiletoextract` apuntando al archivo de configuración como la única opción de uso en la línea de comando y delimitando mediante comillas dobles la ruta de acceso al archivo de configuración. La sintaxis es la siguiente:

`tableau refreshextract --config-file "<path>"`

Por ejemplo, para actualizar el extracto especificado en la muestra en la sección [Crear el archivo de configuración](#Create), ejecutaría el siguiente comando (asegurándose de trabajar en directorio bin de su versión de Tableau Desktop):

`C:\Program Files\Tableau\Tableau 2022.4\bin>tableau refreshextract --config-file "C:\Users\user1\Documents\config.txt"`

### Diferencias de sintaxis para archivos de configuración

La sintaxis para especificar opciones dentro de un archivo de configuración difiere de la sintaxis que usa en la línea de comando en las siguientes formas:

- Los nombres de opciones no comienzan con guiones.
- Debe usar un signo igual (sin espacios) para separar los nombres de opciones de los valores de opciones.
- Los signos de pregunta no son necesarios (o permitidos) alrededor de valores, incluso cuando incluyen espacios (como para la opción `project` en el ejemplo anterior).

## Use el Programador de tareas de Windows para actualizar extractos

Puede usar el Programador de tareas de Windows, en combinación con Utilidad de línea de comando de extracción de datos de Tableau, para automatizar actualizaciones regulares a las fuentes de datos de Tableau Desktop desde dentro de su firewall corporativo. De este modo, puede configurar tareas para que ocurran una vez al día, una vez a la semana, una vez al mes o tras un evento del sistema específico. Por ejemplo, puede ejecutar la tarea al iniciar el equipo.

Para obtener más información, consulte la página [Programador de tareas: cómo…](http://technet.microsoft.com/es-es/library/cc766428.aspx) en la biblioteca de Microsoft TechNet.