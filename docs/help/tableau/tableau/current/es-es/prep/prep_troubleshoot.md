---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b2ce8a31d6b395f3cc7b8576fa906644c794ff939d7111ba62a4cd5da6456187
title: Solucionar problemas de Tableau Prep Builder
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/prep/prep_troubleshoot.md
canonical_url: https://help.tableau.com/current/prep/es-es/prep_troubleshoot.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ada0c8db3e3dd1d871ef011def3b44a646c52e080474d3eaaeb1ffb94a476616
description: Troubleshoot Tableau Prep Builder issues and collect logs and crash dumps.
---
[Saltar al contenido principal](#main-content)

# Solucionar problemas de Tableau Prep Builder

Este artículo muestra los problemas que podría encontrarse al usar Tableau Prep Builder y sugerencias sobre cómo solucionarlos.

Al solucionar problemas con el flujo, ya sea para depurar usted mismo o para ponerse en contacto con el soporte técnico, normalmente necesitará recopilar los archivos de registro y los archivos de volcado de memoria para su análisis, así como documentar los pasos necesarios para reproducir el error. Proporcionar los pasos exactos que realizó antes de que se produjera el error, así como proporcionar el archivo de flujo, es la mejor manera de ayudar al desarrollador o al equipo de soporte técnico a diagnosticar el problema.

## Recopilar archivos de registro y de volcado de memoria

Los archivos de registro de Tableau Prep se almacenan en la carpeta Mi repositorio de Tableau Prep. De forma predeterminada, la ubicación es:

**Windows**: `C:\Users\<username>\Documents\My Tableau Prep Repository\Logs`.

**MacOS**: `/users/<username>/Documents/My Tableau Prep Repository/Logs`

Para diagnosticar correctamente el problema, deberá recopilar todos los archivos de registro. Si ejecuta Tableau Prep Builder, esto es todo lo que hay en la carpeta “Mi repositorio de Tableau Prep/Registros”. Si ejecuta Tableau Prep desde la línea de comandos, incluya los archivos de registro de “Mi repositorio de Tableau Prep/Repositorio de línea de comandos/Registros”.

Esta tabla describe los diferentes archivos de registro que se generan.

<table style="width: 100%;" class="simple-table"><colgroup><col><col><col></colgroup><tbody><tr><th>Nombre de archivo de registro</th><th>Proceso que genera el archivo de registro</th><th>Descripción</th></tr><tr><td>app.log</td><td>Tableau Prep.exe</td><td>Archivo de registro de la interfaz de usuario. Esto es producido por el código JavaScript que se ejecuta en el proceso Electron.</td></tr><tr><td>backendProcessManager.log</td><td>Tableau Prep.exe</td><td>Esto es producido por el código JavaScript que se inicia y supervisa el proceso de Java.</td></tr><tr><td><p>preprestapi.log</p></td><td><p>Java.exe</p></td><td><p>Este es el archivo de registro producido por el código Java. Las entradas de registro relacionadas con el uso de la API de REST, la compilación, la administración de caché y el inicio y apagado del proceso tabminerva (anteriormente prepservice) deben estar aquí.</p></td></tr><tr><td>log.txt</td><td><p>prepservice.exe</p><p>tabminerva.exe</p></td><td><p>Este registro se genera con el código C++.</p><p>Este registro incluye toda la interacción con la pila de tecnología compartida de Tableau, incluidas las conexiones a bases de datos, las consultas, la ejecución, el almacenamiento en caché externo, la canalización de consultas, los protocolos, etc.</p></td></tr><tr><td>tdeserver.txt</td><td>tdeserver64.exe</td><td><p>Este es el archivo de registro creado por el antiguo motor de datos de Tableau. Tableau Prep todavía utiliza el motor de datos de Tableau.</p></td></tr><tr><td>tabprotosrv.txt</td><td>tabprotosrv.exe</td><td><p>Registro del servidor de protocolo. Cualquier elemento en el que utilice un controlador de base de datos alojado generará líneas de registro en este archivo.</p></td></tr><tr><td>hyperd.log</td><td>hyperd.exe</td><td><p>El registro de Hyper. Las consultas y los errores relacionados con las consultas están aquí.</p></td></tr></tbody></table>

### Habilitar el registro de consultas

A partir de Tableau Prep Builder versión 2026.2, puede activar la configuración Habilitar registro de consultas en el menú Ayuda > Configuración y rendimiento sin tener que reiniciar la aplicación. Cuando está activada, esta configuración genera un archivo de consulta XML para cada consulta que ejecuta Tableau Prep Builder. Esto puede ser útil a la hora de diagnosticar problemas con su flujo. Los registros se generan y almacenan en la carpeta Consulta.

![Menú Ayuda en Tableau Prep que muestra las opciones del menú Configuración y Rendimiento.](/tableau/current/es-es/prep/es-es/Img/prep_enable_query_logging.png)

Encontrará estos registros de consultas en las siguientes ubicaciones:

**Windows**: `C:\Users\<username>\Documents\My Tableau Prep Repository\Query`

**MacOS**: `/users/<username>/Documents/My Tableau Prep Repository/Query`

### Ejecutar LogShark

LogShark es una utilidad de línea de comandos de código abierto gratuita que puede usar para extraer información de los archivos de registro de Prep para solucionar problemas y obtener información sobre errores y uso. Usando el complemento de LogShark`Prep.twbx`, puede generar libros de trabajo con un panel de error y flujo para ayudarlo a analizar y visualizar los problemas de Prep.

Para obtener información sobre cómo instalar y ejecutar LogShark, consulte [Cómo configurar su equipo para LogShark](https://tableau.github.io/Logshark/docs/logshark_prefunc).

### Creación de archivos de volcado de memoria

Además de los archivos de registro, también debe recopilar archivos de volcado de memoria de bloqueo. Todo lo que no esté en los archivos de registro se puede detallar aquí y puede ayudar a solucionar problemas de inicio de la aplicación, excepciones o problemas al consultar .hyper.

Al crear archivos de volcado de bloqueo, es útil crearlos para los siguientes procesos.

<table style="width: 100%;" class="simple-table"><colgroup><col><col></colgroup><tbody><tr><th>Proceso</th><th>Descripción</th></tr><tr><td>tabminerva.exe (anteriormente prepservice.exe)</td><td>Este es el proceso nativo que aloja el resto de la lógica empresarial de Tableau Prep. También es el proceso que contiene la tecnología nativa compartida de Tableau, incluidos los conectores de bases de datos.</td></tr><tr><td>hyperd.exe</td><td>Este es el proceso de la base de datos Hyper. Cada vez que una consulta falla. Los volcados de memoria de Hyper pueden ser útiles cuando se produce un error, ya que gran parte de lo que hace Tableau Prep implica consultas a Hyper.</td></tr></tbody></table>

Para crear archivos de volcado de bloqueo, haga lo siguiente, en función de su sistema operativo.

#### Windows

1. Abra el Administrador de tareas.
2. Haga clic con el botón derecho del ratón en el encabezado de la columna y seleccione Nombre del proceso y Línea de comandos. Aquí se muestran los diferentes procesos y se permite seleccionar el que se desea usar para crear un archivo de volcado de memoria de bloqueo.
3. Haga clic con el botón derecho en el proceso tabminerva.exe (antes prepservice.exe).
4. Seleccione Crear archivo de volcado.
    
    Se abrirá un cuadro de diálogo y se mostrará la ubicación del archivo de volcado de memoria en el sistema.

#### MacOS

En MacOS, hay dos tipos de archivos de diagnóstico útiles para solucionar problemas de Tableau Prep:

- Informe de bloqueo: registra la pila de llamadas en el momento del bloqueo, de forma similar a un seguimiento de pila.
- Archivo principal: una instantánea completa de la memoria del proceso en el momento de la finalización.

Ambos requieren la finalización del proceso de Tableau Prep. Deberá volver a iniciar Tableau Prep después de recopilar estos archivos.

**Requisito previo**: Se requiere acceso de administrador para la recopilación de archivos principales.

**Paso 1**: Crear un informe de error

1. Abra Terminal.
2. Ejecute el comando: `pgrep tabminerva | xargs kill -SEGV`
    
    Esto finaliza el proceso de tabminerva.exe enviándole una señal de error de segmentación, lo que hace que MacOS genere un informe de bloqueo automáticamente.
3. Busque el informe de bloqueo guardado en: `~/Library/Logs/DiagnosticReports/`
    
    El nombre del archivo sigue el formato tabminerva\_YYYY-MM-DD-HHMMSS\_machinename.crash o tabminerva\_YYYY-MM-DD-HHMMSS\_machinename.ips

Al enviar este archivo al equipo de soporte de Tableau o al equipo de desarrollo, asegúrese de indicar que envió intencionalmente una señal de error de segmentación para generar el informe. Esto lo distingue de un bloqueo real.

**Paso 2**: Crear un archivo principal

Use una de las siguientes opciones para crear su archivo principal.

**Crear un archivo de núcleo y finalizar la sesión de Tableau Prep**

1. Abra Terminal.
2. Ejecute el comando `sudo chmod 1777 /cores` para conceder acceso de escritura al directorio de archivos principal.
3. Ejecute el comando `ulimit -c unlimited` para eliminar el límite en el tamaño del archivo principal para la sesión de terminal actual.
4. Ejecute el comando `pgrep tabminerva | xargs kill -SEGV` para finalizar el proceso y generar el archivo central.
5. Encuentre el archivo principal en `/cores/` y llamado `core.<process_id>`.

**Crear un archivo de núcleo y mantener Tableau Prep en funcionamiento**

Esta opción utiliza una utilidad gcore para capturar un volcado de memoria de un proceso en ejecución sin finalizarlo. Este proceso requiere la instalación de la herramienta de línea de comandos de Xcode. Para comprobar si tiene esta opción instalada, abra el terminal y ejecute `Bash xcode-select --install`.

1. Abra Terminal.
2. Ejecute el comando: `sudo gcore -o /tmp/tabminerva.core $(pgrep tabminerva)`
    
    Esto guarda el archivo principal en `/tmp/tabminerva.core`. Tableau Prep sigue ejecutándose con normalidad.

## Errores comunes al utilizar la línea de comandos para ejecutar flujos

Puede ejecutar flujos desde la línea de comandos para actualizar sus archivos de salida en lugar de abrir Tableau Prep Builder para ejecutar cada flujo de forma manual. Aunque este proceso ayuda a crear eficiencia en el proceso del flujo, si la sintaxis no es correcta o si faltan las credenciales para sus conexiones o ubicaciones de salida, recibirá errores cuando se ejecute este proceso.

Para obtener una lista de todas las opciones de línea de comandos admitidas en Tableau Prep, consulte [Referencia de la línea de comandos de Tableau Prep](https://help.tableau.com/current/prep/es-es/prep_command_line_reference.htm).

La tabla siguiente describe errores comunes y cómo resolverlos. Para obtener información sobre cómo ejecutar flujos desde la línea de comandos, consulte [Actualizar los archivos de salida del flujo desde la línea de comandos](https://help.tableau.com/current/prep/es-es/prep_run_commandline.htm).

<table style="width: 100%;" class="simple-table"><colgroup><col><col><col></colgroup><tbody><tr><th>Error</th><th>Causa</th><th>Cómo corregirlo</th></tr><tr><td>"Faltan argumentos"</td><td>Falta uno de los argumentos necesarios de la línea de comandos.</td><td>Utilice "tableau-prep-cli -help" para ver una lista de los argumentos para la línea de comandos.</td></tr><tr><td>"No se puede leer el archivo de conexiones."</td><td>Existen algunos errores en la sintaxis o en el formato del archivo credentials.json para las conexiones de entrada.</td><td>Compruebe la sintaxis de las conexiones de entrada en el archivo .json. Para obtener más información y ejemplos, consulte <a href="https://help.tableau.com/current/prep/es-es/prep_run_commandline.htm" target="_blank" class="xref">Actualizar los archivos de salida del flujo desde la línea de comandos</a>.</td></tr><tr><td><p>"Existen errores en el flujo. No se puede ejecutar el flujo.</p><p>Compruebe que el archivo de credentials.json incluye todas las credenciales necesarias. Abra el flujo en Tableau Prep Builder para ver los detalles del error."</p></td><td><p>Faltan credenciales en el archivo credentials.json para las conexiones de entrada o el flujo tiene errores.</p></td><td><p>Compruebe que el archivo .json dispone de las credenciales para todas las conexiones y abra el archivo de flujo en Tableau Prep Builder para ver si hay algún error en el flujo.</p><p>Si el flujo tiene errores, debe corregirlos y volver a publicar el flujo en Tableau Server y, a continuación, vuelva a ejecutar el proceso de nuevo.</p></td></tr><tr><td>"No se ha podido encontrar ninguna coincidencia para &lt;nombre de host de las conexiones de entrada&gt;"</td><td>Falta una entrada en el archivo credentials.json para el nombre de host (nombre de servidor).</td><td><p>Asegúrese de que el archivo credentials.json incluye las credenciales correctas para el nombre de host (nombre de servidor).</p><p>Para obtener más información y ejemplos, consulte <a href="https://help.tableau.com/current/prep/es-es/prep_run_commandline.htm" target="_blank" class="xref">Actualizar los archivos de salida del flujo desde la línea de comandos</a></p></td></tr><tr><td>"No dispone de credenciales para todas las conexiones del archivo tfl/tflx. No se han encontrado las conexiones siguientes: &lt;nombre de host de las conexiones de entrada&gt;"</td><td>Falta el archivo credentials.json o no dispone de las credenciales adecuadas para el nombre de host (nombre de servidor) mostrado en el mensaje de error.</td><td><p>Asegúrese de que el archivo credentials.json incluye las credenciales correctas para el nombre de host (nombre de servidor) incluido en el mensaje de error.</p><p>Para obtener más información y ejemplos, consulte <a href="https://help.tableau.com/current/prep/es-es/prep_run_commandline.htm" class="xref">Actualizar los archivos de salida del flujo desde la línea de comandos</a>.</p></td></tr><tr><td>"Error al iniciar sesión en el servidor &lt;Url del servidor&gt; como el usuario &lt;nombre de usuario&gt;. Compruebe las credenciales."</td><td>El archivo credentials.json no dispone de las credenciales correctas para Tableau Server.</td><td><p>Asegúrese de que el archivo credentials.json incluye todas las credenciales y elementos correctos para la conexión de salida.</p><p>Para obtener más información y ejemplos, consulte <a href="https://help.tableau.com/current/prep/es-es/prep_run_commandline.htm" class="xref">Actualizar los archivos de salida del flujo desde la línea de comandos</a></p></td></tr><tr><td>"No se ha podido iniciar sesión correctamente como &lt;nombre de usuario&gt; en el servidor &lt;Url del servidor&gt;(&lt;Url del contenido&gt;)"</td><td>El archivo credentials.json no dispone de las credenciales correctas para Tableau Server.</td><td><p>Asegúrese de que el archivo credentials.json incluye todas las credenciales y elementos correctos para la conexión de salida.</p><p>Para obtener más información y ejemplos, consulte <a href="https://help.tableau.com/current/prep/es-es/prep_run_commandline.htm" class="xref">Actualizar los archivos de salida del flujo desde la línea de comandos</a></p></td></tr><tr><td>"No disponemos de las credenciales para que Tableau Server publique el extracto de uno o más nodos de salida en el archivo tfl/tflx."</td><td>El archivo credentials.json no se ha pasado como un argumento de línea de comandos o le faltan las credenciales para la conexión de salida.</td><td><p>Asegúrese de que la ruta del archivo credentials.json se ha incluido en la línea de comandos y compruebe que el archivo credentials.json incluye todas las credenciales y elementos correctos para la conexión de salida.</p><p>Para obtener más información y ejemplos, consulte <a href="https://help.tableau.com/current/prep/es-es/prep_run_commandline.htm" class="xref">Actualizar los archivos de salida del flujo desde la línea de comandos</a></p></td></tr><tr><td>"El servidor Loom rest api no se ha iniciado"</td><td>La instalación o la configuración del entorno no son correctos.</td><td><p>Asegúrese de que Tableau Prep Builder se ha instalado correctamente y de que está ejecutando el comando como administrador.</p><p>Para obtener información sobre cómo instalar Tableau Prep Builder, consulte <a href="https://help.tableau.com/current/desktopdeploy/es-es/desktop_deploy_download_and_install.htm" target="_blank">Instalar Tableau Desktop o Tableau Prep Builder desde la interfaz de usuario</a>.</p></td></tr><tr><td>"Error. El archivo de flujo no existe."</td><td>La ruta del archivo de flujo es incorrecta.</td><td>Asegúrese de que se ha incluido la ruta correcta para el archivo de flujo en la línea de comandos.</td></tr><tr><td>"Error. El archivo de conexiones no existe."</td><td>La ruta del archivo credentials.json es incorrecta.</td><td>Asegúrese de que se ha incluido la ruta correcta para el archivo credentials.json en la línea de comandos.</td></tr><tr><td>"No se ha podido encontrar ninguna coincidencia para &lt;mapr01:5181&gt;,&lt;mapr02:5181&gt;,&lt;mapr03:5181&gt;"</td><td>Debe especificar un identificador de puerto específico al conectarse a Apache Drill mediante ZooKeeper.</td><td>Incluya un archivo credentials.json en la línea de comandos en que se especifique "puerto": 31010 para las credenciales de entrada.</td></tr></tbody></table>

## Errores comunes de Tableau Prep

En la tabla siguiente se describen algunos errores comunes que puede encontrar al usar Tableau Prep, junto con las soluciones que puede probar.

<table style="width: 100%;" class="simple-table"><colgroup><col><col><col><col></colgroup><tbody><tr><th>Error</th><th>Causa</th><th>Cómo corregirlo</th><th>Artículo de Knowledge</th></tr><tr><td>No puede conectarse a Tableau Server. Compruebe que el servidor se esté ejecutando y que la URL sea correcta. <code>tableauErrorCode=0xD5A9A6F9; tableauStatusCode=UNAUTHENTICATED; exceptionName=VizportalAuthenticationException</code></td><td>Un proxy o firewall impide que el navegador insertado de Tableau Prep Builder complete el protocolo de enlace de inicio de sesión de Tableau Cloud.</td><td><p>Trabaje con TI para agregar URL de Tableau Cloud a través del proxy.</p><p>Cierre sesión y vuelva a iniciarla desde Tableau Prep Builder.</p><p>Si se ha implementado un script de configuración de proxy automático, compruebe que maneja la autenticación sin solicitar credenciales.</p></td><td><a href="https://kb.tableau.com/articles/issue/Unable-to-sign-in-to-Tableau-Online-from-Tableau-Prep-Builder-in-an-authentication-required-Proxy-environment?lang=es-es" target="_blank">No se puede iniciar sesión en Tableau Online desde Tableau Prep Builder en un entorno de proxy que requiere autenticación</a></td></tr><tr><td><p>Puede que falte el certificado SSL requerido o que no coincida con el certificado de Tableau Server para [serverhostname].</p><p>También se ve como “No se puede encontrar la ruta de certificado solicitada para el ID de flujo” al ejecutar flujos en el servidor.</p></td><td>Falta el archivo de cadena del certificado SSL en Tableau Server o el archivo de cadena no está instalado en el equipo que ejecuta Tableau Prep Builder. En algunos casos, el problema se debe a que un equilibrador de carga de AWS utiliza una política TLS incompatible.</td><td><p>Compruebe que el archivo de cadena de certificados SSL esté cargado en Tableau Server.</p><p>Instale el certificado en el equipo que ejecuta Prep Builder (si al hacer doble clic y seleccionar “Instalar certificado” se devuelve “El archivo no es válido para su uso como se sigue: Certificado de seguridad”, el archivo de certificado en sí puede tener un formato malformado. Trabaje con TI para exportar un archivo de cadena válido.</p><p>Si está detrás de un equilibrador de carga de AWS, cambie la política a ELBSecurityPolicy-TLS-1-2-2017-01.</p></td><td><a href="https://kb.tableau.com/articles/issue/error-the-required-ssl-certificate-might-be-missing-or-doesn-t-match-the-tableau-server-certificate-for-serverhostname-signing-in-from-tableau-prep?lang=es-es" target="_blank">Error: Puede que falte el certificado SSL requerido o que no coincida con el certificado de Tableau Server: Iniciar sesión desde Tableau Prep</a></td></tr><tr><td><p>Tableau Prep Builder ha dejado de ejecutarse porque un proceso subyacente se ha detenido de forma inesperada. Si el problema continúa, pruebe a reiniciar el producto.</p></td><td><p>Esto puede deberse a múltiples factores: configuración de VPN/red (confirmada con Cato Network VPN bloqueando la comunicación del host local), interferencia antivirus o un archivo de puerto dañado al abrir un archivo .tfl específico.</p><p><b>Nota</b>: Tableau Prep Builder nunca debe instalarse en un nodo de Tableau Server. Esta es una causa conocida de este error.</p></td><td><p>Reinstale, verifique las exclusiones de AV, verifique la comunicación IPv4/IPv6 del host local</p><p>Si es específico de VPN, pruebe con una VPN alternativa para aislar. Involucre al equipo de red para verificar si hay bloqueos de localhost</p><p>Si está vinculado a un archivo .tfl específico, recopile registros de Prep y volcados de IPS para investigar los bloqueos del proceso de tabminerva</p><p>Compruebe que Tableau Prep Builder no esté instalado en ningún nodo de Tableau Server.</p></td><td><a href="https://kb.tableau.com/articles/issue/error-tableau-prep-stopped-running-because-an-underlying-process-stopped-unexpectedly-when-starting-tableau-prep?lang=es-es" target="_blank">Error: Tableau Prep dejó de ejecutarse porque un proceso subyacente se detuvo inesperadamente al iniciar Tableau Prep</a></td></tr><tr><td>Error en la evaluación de AqlProcessor: Canceled”: el flujo falla después de un paso de tabla dinámica</td><td>Problema conocido al cambiar el valor de una columna de tabla dinámica después del paso de tabla dinámica.</td><td><p>Nota: Esta solución se aplica a las versiones 2022.2 y posteriores.</p><p>Actualice a una versión cubierta por la corrección.</p><p>Como solución alternativa en versiones anteriores, evite modificar los valores de columna de tabla dinámica en pasos descendentes de la tabla dinámica.</p></td><td><a href="https://kb.tableau.com/articles/Issue/error-system-error-an-error-occurred-while-communicating-with-data-source-loomdatasource-occurs-when-changing-the-value-of-a-pivoted-column-after-the-pivot-step?lang=es-es" target="_blank">Error: Error del sistema: se produjo un error al comunicarse con la fuente de datos (LoomDataSource) al cambiar el valor de una columna dinámica después del paso de tabla dinámica</a></td></tr><tr><td>Este flujo requiere más memoria de la asignada actualmente para realizar esta acción. Considere filtrar sus datos o dividir el flujo en partes más pequeñas.</td><td>El tamaño o la complejidad del flujo requiere más memoria de la que está disponible para completar el trabajo de flujo en Tableau Cloud.</td><td><p>Simplifique el flujo. Intente eliminar campos no utilizados, aplicar filtros, mover filtros o agregaciones antes de una combinación para reducir la tabla.</p><p>Intente dividir el flujo en flujos más pequeños, utilizando las salidas de flujo como entrada para un flujo final.</p><p>Para obtener más ideas, consulte <a href="https://www.tableau.com/es-es/blog/best-practices-authoring-data-preparation-flow" target="_blank">Prácticas recomendadas para mejorar el rendimiento de los flujos de preparación de datos</a>.</p></td><td><a href="https://help.salesforce.com/s/articleView?id=001474406&amp;type=1" target="_blank">Error “No se pueden asignar ###### bytes de memoria: se ha superado el límite del límite de memoria global de ###### bytes” al intentar ejecutar un flujo</a></td></tr><tr><td>No se puede publicar la fuente de datos”: el flujo se ejecuta correctamente localmente o al generarse en un archivo .hyper, pero falla al publicar en Tableau Cloud.</td><td>El flujo falla debido a que el tamaño del archivo temporal supera los límites de Tableau Cloud. También se ve cuando un flujo falla con errores SQL relacionados con la memoria (por ejemplo, grandes operaciones JOIN) que solo aparecen en Tableau Cloud, no localmente.</td><td><p>Cambie la salida a un archivo .hyper local para confirmar que el problema es específico de la nube.</p><p>Reduzca la complejidad del flujo, divida en flujos más pequeños, elimine columnas no utilizadas o utilice conexiones en tiempo real.</p></td><td>N/D</td></tr><tr><td>Prep Builder no se abre en Windows. Los registros de depuración muestran un error relacionado con la ruta de una carpeta temporal relativa.</td><td><p>La variable de entorno Windows TEMP se establece en una ruta relativa (p. ej., <code>%USERPROFILE%\AppData\Local\Temp</code>) o contiene una entrada de ruta duplicada.</p><p>Tableau Prep Builder necesita una ruta absoluta.</p></td><td><p>Compruebe que la variable de entorno TEMP de Windows está establecida en una ruta absoluta (por ejemplo, <code>C:\Users[username]\AppData\Local\Temp</code>)</p><p>Elimine cualquier entrada duplicada de la variable TEMP.</p></td><td>N/D</td></tr></tbody></table>

## Otros artículos de esta sección