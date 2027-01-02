---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: df77b0ab3af9b82306a831ef7c4550c26eae4ab41a1b2b9bd8f67c4e15d19626
title: Administrar agrupaciones
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/online/to_bridge_manage.md
canonical_url: https://help.tableau.com/current/online/es-es/to_bridge_manage.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9d3400770a30ebca94237e41665c7d739f3950aad10690f766e4e52ee20cabb7
description: Manage and monitor pooled Tableau Bridge clients.
products:
  - Tableau Cloud
---
[Saltar al contenido principal](#main-content)

# Administrar agrupaciones

Hay varias maneras de administrar los clientes de Bridge agrupados.

## Supervisar tareas de actualización de datos

Puede supervisar la actividad del cliente mediante una combinación de la página Trabajos y las vistas administrativas integradas.

### Consultas en tiempo real

Para supervisar la actividad de consulta en tiempo real, puede usar la vista administrativa [Tráfico a las fuentes de datos conectadas a Bridge](https://help.tableau.com/current/online/es-es/adminview_bridge_datasources.htm).

### Trabajos de actualización

Para supervisar los trabajos de actualización, puede utilizar los siguientes recursos:

- Página **Trabajos**: la página Trabajos puede mostrarle los trabajos de actualización completados, en curso, pendientes, cancelados y suspendidos de Bridge que usen programas de actualización de Bridge.Para obtener más información, consulte [Acerca de los trabajos de actualización de Bridge](https://help.tableau.com/current/online/es-es/server_backgrounder_job_management.htm#bridge).
- **Tareas en segundo plano para la vista administrativa para no extracciones**: después de filtrar las actualizaciones de extracción mediante Bridge, esta vista administrativa muestra los trabajos de actualización de Bridge que usen programas de actualización.Para obtener más información, consulte [Tareas de fondo para no extractos](https://help.tableau.com/current/online/es-es/adminview_backgrnd_nonextract.htm).
- Vista administrativa **Extracciones de Bridge**: esta vista administrativa muestra los trabajos de actualización de Bridge que utilizan programas de Bridge y programas de Bridge (heredados).Para obtener más información sobre esta vista, consulte [Extracciones de Bridge](https://help.tableau.com/current/online/es-es/adminview_bridge_extract.htm).
- **Cree una fuente de datos o una vista usando registros de cliente:** usando archivos de registro JSON generados por un cliente, cree sus propias fuentes de datos y vistas para supervisar trabajos de actualización.Para obtener más información, consulte la sección [Actualizar trabajos por cliente](#json).

### Casos de conexiones múltiples

Para las conexiones de actualización de extracciones de Bridge que contienen fuentes de datos insertadas, puede conectarse a más de un cliente Bridge, lo que permite combinar y acceder a datos de múltiples fuentes como si fueran una sola fuente.Este comportamiento difiere de las fuentes de datos publicadas.

Se deben asignar varias conexiones de fuentes de datos publicadas a un cliente Bridge.No se admiten asignaciones de grupos que tengan conexiones en conflicto.

**Escenario 1**

Fuente de datos 1: fuente de datos insertada para Snowflake que tiene conexión directa a una fuente de datos a través de Tableau Cloud.

Fuente de datos 2: fuente de datos publicada para Snowflake que tiene una conexión a bases de datos locales unidas.

**Mapeo de grupos**

- Para las fuentes de datos insertadas, no agregue Snowflake a la Lista de redes privadas permitidas.Edite el tipo de conexión desde la pestaña Conexiones y establezca el tipo de red como Tableau Cloud.

**Nota**: No necesita usar Bridge si la fuente de datos puede acceder a Tableau Cloud directamente.

- Para las fuentes de datos publicadas de Snowflake que tienen conexiones de unión a bases de datos locales, agregue la conexión a la Lista de redes privadas permitidas, edite el tipo de conexión desde la pestaña Conexiones y establezca el tipo de red como Red privada.

**Caso 2: _No compatible_**

- Fuente de datos publicada con dos conexiones: la conexión uno está asignada a grupo1 y la conexión dos está asignada a grupo2.

Una fuente de datos publicada compartida se enruta estrictamente por su propio proyecto.Por lo tanto, distintos libros de trabajo ubicados en diferentes proyectos que se conectan a él no se pueden enrutar a grupos distintos.Para lograr un enrutamiento independiente entre distintos grupos, publique una copia de la fuente de datos directamente en el proyecto de cada libro de trabajo.Para obtener más información, consulte la sección “Fuentes de datos compartidas” de [Administrar reglas de enrutamiento](https://help.tableau.com/current/online/es-es/routing_rules.htm).

### Actualizar trabajos por cliente

Como alternativa a la supervisión de los trabajos de actualización mediante las vistas de administrador enumeradas anteriormente, considere la posibilidad de crear sus propias fuentes de datos y vistas para supervisar las actualizaciones realizadas por un cliente de Bridge.Puede hacer esto usando Tableau Desktop para conectarse a los archivos de registro JSON de un cliente en el equipo donde se ejecuta el cliente.

**Nota:** Los archivos de registro JSON de un cliente no capturan actualizaciones para conexiones virtuales.

Los archivos de registro JSON se componen de objetos, "k" y "v".Los objetos "k" capturan trabajos de actualización y los objetos "v" capturan detalles de actualización.Las actualizaciones y sus detalles incluyen:

- Tipo de programa: actualización de Bridge o Bridge heredado
- Tipo y nombre de la fuente de datos
- Hora de la actualización y hora de finalización, la duración, el tiempo de carga y publicación
- Errores

#### LiveQueryMetrics

Los clientes de Bridge registran la actividad de consultas en directo en archivos de registro `LiveQueryMetrics` independientes:

- Cada entrada de registro corresponde a una sola solicitud de consultas en directo y actualizaciones de extracción de fuentes de datos insertadas (EDS).
- Las actualizaciones de extracción de fuentes de datos publicadas (PDS) no aparecen aquí; se registran exclusivamente en `ExtractRefreshMetrics`, y los campos entre estos dos tipos de registro no se corresponden de uno a uno.
- La duración incluye el tiempo que la solicitud pasó esperando en la cola local del cliente de Bridge.
- `ProcessingTime` mide solo el tiempo de ejecución activo después de que la solicitud sale de la cola y se ejecuta.
- El campo `Timed-out` nunca se establece en true.
- Los identificadores de usuario y de sitio se omiten en estos registros.

#### Paso 1: Antes de comenzar

Si desea crear una vista a partir de los datos de un archivo de registro, puede pasar al **Paso 2**.

Si los datos de un cliente están en varios archivos de registro, deberá unir las filas de los archivos.Puede crear un script para unir los archivos de registro localmente o usar Tableau Desktop para realizar la unión de filas como se describe en el procedimiento a continuación.

**Notas:**

- El procedimiento que se describe a continuación asume que está ejecutando Tableau Desktop en el mismo equipo que el cliente.
- Si está trabajando con varios archivos de registro de diferentes clientes en un grupo, además de unir filas de varios archivos de registro para un cliente, puede unir columnas de los archivos de registro de varios clientes para supervisar las actualizaciones en un grupo.
- Actualmente, no se admite la conexión a archivos JSON directamente desde el entorno de creación web de Tableau Cloud.Para obtener más información, consulte [Creator: conectarse a datos en la web](https://help.tableau.com/current/pro/desktop/es-es/creator_connect.htm#open-the-connect-to-data-page).

#### Paso 2: Conectarse a registros JSON

Para crear una fuente de datos y una vista, conéctese a los archivos de registro de un cliente mediante Tableau Desktop.

1. Inicie Tableau Desktop y, en Conectar, seleccione Archivo de JSON.Haga lo siguiente:
    
    1. En el cuadro de diálogo Seleccionar niveles de esquema, seleccione el esquema de nivel superior para incluir los detalles del objeto "k" y, opcionalmente, seleccione el esquema de nivel "v" para incluir los detalles del objeto "v" y, a continuación, haga clic en Aceptar.
    2. Navegue hasta el archivo de registro al que desea conectarse (por ejemplo, C:\\Users\\jsmith\\Documents\\Mi repositorio de Tableau Bridge\\Registros), selecciónelo y luego haga clic en Abrir.
2. (Opcional) En la página de la fuente de datos, haga clic con el botón derecho en los archivos de registro y haga clic en Convertir a unión de filas para configurar una unión.Haga lo siguiente:
    
    1. Seleccione la pestaña Comodín (automático).
    2. Junto a Buscar en, compruebe que la ruta muestre la carpeta de registro del cliente.
    3. En Patrón de coincidencia, escriba ExtractRefreshMetrics\_\* y haga clic en Aceptar.
3. Seleccione la pestaña de hoja para empezar su análisis y comenzar a crear la vista.
4. Cuando termine, publique la fuente de datos y visualícela en Tableau Cloud por separado.Para asegurarse de que su fuente de datos se mantenga actualizada, puede configurar un programa de Bridge (heredado) para la fuente de datos después de la publicación.

Tenga en cuenta que las fuentes de datos y las vistas que cree pueden cambiar sin previo aviso porque se pueden generar nuevos archivos de registro y los archivos de registro antiguos se pueden eliminar después de que se cumplan ciertos límites específicos del registro.Para obtener más información sobre estos límites y cómo ajustarlos, consulte [Cambiar la configuración del cliente de Bridge](https://help.tableau.com/current/online/es-es/to_sync_change_computer_site.htm).

## Administrar grupos y clientes

En la sección Agrupación, puede ver hasta cinco tablas de información relacionada con la agrupación y el cliente en su implementación de Bridge.

**Acerca de los grupos**

La primera tabla consta de clientes registrados en el sitio organizados por los grupos a los que están asignados.

![Cuadro de diálogo de agrupación con opción para agregar una nueva agrupación y tabla con el nombre de la agrupación, los clientes de la agrupación, los clientes activos y el estado de la agrupación.](/tableau/current/es-es/online/es-es/Img/bridge_pools_extended.png)

La segunda tabla, Clientes no asignados, muestra los clientes no asignados a un grupo.En la mayoría de los casos, estos clientes deben asignarse a un grupo antes de que puedan equilibrar la carga de consultas en tiempo real y trabajos de actualización de extracción.En otros casos, los clientes de esta tabla pueden dedicarse a actualizar las fuentes de datos mediante programas de Bridge (heredados).

![Una tabla muestra los clientes no asignados, incluido el nombre del equipo, el propietario, la versión, el estado de la conexión y la fecha de la última conexión.](/tableau/current/es-es/online/es-es/Img/bridge_pools_unassigned.png)

La tercera tabla, Grupo predeterminado, muestra los clientes en el grupo predeterminado.Los clientes configurados para usar la agrupación antes de Bridge 2021.4 se incluyen en este grupo de forma predeterminada.Debido a que el dominio del grupo predeterminado no se puede configurar para acceder a una red privada específica, le recomendamos que reduzca su alcance de acceso creando nuevas agrupaciones y asignándolas a dominios específicos.

![Una tabla de agrupación predeterminada que muestra los nombres de los equipos, los propietarios, las versiones, el estado de la conexión y la hora de la última conexión.](/tableau/current/es-es/online/es-es/Img/bridge_pools_default.png)

Los clientes que ve en las tres primeras tablas pueden indicarle la siguiente información:

- Nombre del cliente, también conocido como el nombre del equipo en el que está instalado y ejecutándose el cliente.
- Nombre del propietario, que en la mayoría de los casos es un administrador del sitio.Este es el usuario que se ha autenticado (ha iniciado sesión) en Tableau Cloud desde el cliente.
- El estado del grupo, que se aplica solo a la primera tabla, puede indicar si 1) hay clientes asignados en el grupo, 2) los clientes están conectados y disponibles para manejar tareas de actualización de datos o 3) el grupo está fuera de línea porque todos los clientes del grupo están desconectados.
- Versión de cliente:
    
    - un icono de advertencia (![Un cuadrado amarillo con un signo de exclamación.](/tableau/current/es-es/online/es-es/Img/bridge_settings_version_warning.png)) se muestra en esta columna cuando el cliente no está ejecutando la última versión de Bridge.Aunque no es necesario, se recomienda encarecidamente actualizar para aprovechar las últimas actualizaciones de seguridad y de las funciones.Puede descargar la última versión de Bridge desde la página [Descargas](https://www.tableau.com/es-es/support/releases/bridge) del sitio web de Tableau.
        
        **Nota:** El icono de advertencia aparece solamente cuando hay un cliente más nuevo disponible para la descarga.El icono de advertencia no indica que haya problemas con el cliente o las fuentes de datos o conexiones virtuales de Bridge relacionadas.
- Estado de conexión: para saber más, consulte la sección que aparece más abajo, [Estado de conexión de los clientes](#status).
- Ultima conexión: muestra el día y la hora en que Tableau Cloud conectó por última vez con el cliente.

#### Acerca de las reglas de enrutamiento

Las reglas de enrutamiento controlan qué agrupación atiende las consultas en directo y las actualizaciones de extracción para un dominio y, opcionalmente, para uno o más proyectos.Las reglas de enrutamiento reemplazan la lista de admisión de red privada.Las entradas existentes de la lista de admisión se convirtieron en reglas Permitir que apuntan a las mismas agrupaciones.Adminístrelas en **Configuración** del sitio > **Reglas de enrutamiento**.

#### Administrar reglas de enrutamiento con agrupaciones

**Tipos de regla:**

- Una regla de permiso envía el tráfico coincidente a una agrupación seleccionada.
- Una regla de bloqueo impide por completo que Bridge enrute el tráfico coincidente.Una regla de bloqueo no tiene asignación de grupo y se aplica en todo el sitio (no puede bloquear un dominio solo para proyectos específicos).

**Definición y unicidad de la regla:**

- Cada regla consta de un dominio (o dirección IP) más un conjunto opcional de proyectos, incluidos los subproyectos anidados.Si deja los proyectos en blanco, coincidirán todos los proyectos del sitio.
- Cada combinación de dominio y proyecto debe ser única.Esta singularidad permite que distintos grupos den servicio al mismo dominio para diferentes proyectos.
- No se puede guardar una regla duplicada, y se muestra un icono de advertencia en la interfaz hasta que la combinación sea única.

**Requisitos previos de la agrupación:**

- Antes de añadir una regla de tipo Permitir, asegúrese de que exista al menos un grupo con nombre.La agrupación predeterminada permanece disponible por motivos de compatibilidad con versiones anteriores, pero se recomienda usar agrupaciones con nombre.

**Ver y organizar:**

- Utilice el menú desplegable **Ver por** para agrupar las reglas por Reglas de enrutamiento, Dominios, Agrupaciones o Tipo de regla.
- Una advertencia en la columna **Estado** notifica problemas de configuración (como un proyecto al que se hace referencia que se ha eliminado).Edite la regla para resolver el problema.

**Alcance de la evaluación:**

- El enrutamiento basado en proyectos evalúa el proyecto que contiene la fuente de datos publicada o la conexión virtual consultada, no el proyecto del libro de trabajo o flujo que accede a ella.
- El contenido creado en la web solo coincide por dominio.

Para conocer los pasos y los detalles, consulte [Administrar reglas de enrutamiento](https://help.tableau.com/current/online/es-es/routing_rules.htm).

## Estado de conexión de los clientes

Cuando los clientes figuran en la lista, los cuadrados de color y las etiquetas de estado indican la _disponibilidad_ del cliente para admitir tareas de actualización de datos.

- Verde o "Conectado": un estado verde o Conectado indica que el cliente está _disponible_ para admitir consultas en tiempo real y actualizaciones de extracción.
- Rojo o "Desconectado": un estado de color rojo o desconectado puede indicar que se ha producido uno de varios eventos posibles cuyo resultado es la desconexión temporal del cliente.El escenario más común es si el cliente no se está ejecutando o no pudo establecer comunicación con Tableau Cloud después iniciarlo.Puede situar el cursor del ratón encima del estado para ver una descripción emergente de la condición.
    
    **Nota:** Cuando un cliente se encuentra en estado desconectado, es posible que las consultas en tiempo real se interrumpan.En casos como este, las vistas que dependen de fuentes de datos o conexiones virtuales con consultas en tiempo real pueden no mostrarse correctamente hasta que se resuelva el problema.

Los estados descritos anteriormente reflejan y corresponden al estado que ve en el cliente.

![Una ventana de Tableau Bridge muestra un estado de conexión de "Conectado", con opciones para "Batters (TestV1)" y "Solo Mariners (Batters—TestV1)".](/tableau/current/es-es/online/es-es/Img/bridge_client_status.png)

### Comprobaciones de estado y generación de informes de estado

- **Informes de estado**: los clientes de Bridge más recientes envían una actualización de estado cada 5 segundos, que Tableau Cloud pone en caché durante 5 segundos.
- **Tiempo de espera de comprobación de estado**: si la caché caduca sin una nueva actualización, Cloud activa una comprobación con un tiempo de espera de 4 segundos.Si el cliente no responde a tiempo, la nube lo marca como desconectado.Ninguno de los dos valores es configurable.
- **Keep-alive de WebSocket**: el ping de WebSocket de 20 segundos solo mantiene abierta la conexión.No sirve como comprobación de estado.

#### Comportamiento de los clientes desconectados

- **Pertenencia al grupo**: los clientes desconectados permanecen en su grupo, pero no reciben nuevas solicitudes.
- **Recuperación automática**: los clientes vuelven automáticamente cuando se reconectan, notifican su estado o responden a una comprobación de estado.
- **Retrasos en la transferencia de resultados de gran tamaño**: las respuestas de estado pueden retrasarse mientras un cliente envía resultados grandes (que se transmiten a través de una sola conexión en fragmentos de 8 MB como solicitudes independientes), lo que activa temporalmente el estado Desconectado.

#### Renovación de la conexión

- **Renovación periódica**: Bridge renueva periódicamente su conexión WebSocket.
- **Transición suave**: la conexión anterior se marca como desconectada (no el propio cliente).La conexión anterior continúa procesando sus solicitudes en curso durante un máximo de 2 horas, mientras que la nueva conexión acepta inmediatamente las nuevas solicitudes.