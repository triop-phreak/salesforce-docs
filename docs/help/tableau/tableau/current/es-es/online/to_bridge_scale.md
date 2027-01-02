---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8c6933d08a47d24e1327169d78aa0bc5604bb97a9384e322f9839f9973ce4aca
title: Planificar la implementación de Bridge
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/online/to_bridge_scale.md
canonical_url: https://help.tableau.com/current/online/es-es/to_bridge_scale.htm
source_site: help.tableau.com
content_type: documentation
content_hash: dc5d9d7a32d4a145a1c2569f96656769565444959fb14221ccd4e12063f96fc2
description: Plan and optimize your Tableau Bridge deployment.
products:
  - Tableau Cloud
---
[Saltar al contenido principal](#main-content)

# Planificar la implementación de Bridge

Como administrador de sitio, si va a configurar Tableau Bridge por primera vez o actualizar, hay un conjunto de recomendaciones, procedimientos recomendados y tareas de planificación que se deben seguir para optimizar Bridge para su organización.

Para obtener una descripción general sobre Bridge, consulte [Usar Bridge para mantener los datos actualizados](https://help.tableau.com/current/online/es-es/qs_refresh_local_data.htm).

Antes de implementar Bridge, revise la siguiente información para ayudarle, como administrador de sitio, a comprender los diferentes componentes de Bridge, cómo funcionan juntos estos componentes y cómo afectan a la implementación de Bridge.

### Software de Bridge

Bridge es un software independiente, que se proporciona sin coste adicional, para usarlo junto a Tableau Cloud.Bridge es un cliente ligero que se instala detrás de un firewall para habilitar la conectividad entre los datos de redes privadas y Tableau Cloud.

Para aprovechar las últimas actualizaciones de funciones y seguridad, instale siempre la versión más reciente del cliente de Bridge desde la página [Descargas](https://www.tableau.com/es-es/support/releases/bridge).Para obtener más información, consulte el tema [Instalar Bridge](https://help.tableau.com/current/online/es-es/to_bridge_install.htm).

En la mayoría de los casos, será propietario de la configuración y administración de varios clientes, o grupos de clientes, en su organización.

- los clientes solo se pueden registrar en un sitio a la vez.
- No hay límite en el número de clientes que se puede registrar en un sitio.

### Controladores de bases de datos

Para facilitar la conectividad entre los datos de redes privadas y Tableau Cloud, Bridge requiere que los controladores se comuniquen con algunas bases de datos.Algunos programas de controladores se instalan con el cliente.Otros deben descargarse e instalarse por separado.Para obtener más información, consulte la sección [Instalar Bridge](https://help.tableau.com/current/online/es-es/to_bridge_install.htm#database-drivers) en el tema Instalar Bridge.

### Capacidad de agrupación

De forma predeterminada, las tareas de actualización de datos, las consultas en tiempo real y las fuentes de datos o las conexiones virtuales que usan conexiones de extracción actualizadas con programas de actualización de Bridge se distribuyen y se equilibra su carga en los clientes disponibles en un grupo.Tableau Cloud envía cada trabajo a uno de los clientes conectados del grupo.No puede elegir qué cliente ejecuta un trabajo.Los clientes que se muestran como **Desconectado** no reciben trabajos.

| Tarea de actualización de los datos | Compatibilidad de agrupaciones | Capacidad de simultaneidad |
| --- | --- | --- |
| Consulta en tiempo real | Sí | 16 consultas en tiempo real por cliente |
| Conexión de extracción: programa de actualización de Bridge (fuentes de datos publicadas) | Sí | 10 actualizaciones por cliente ([se pueden configurar](https://help.tableau.com/current/online/es-es/to_sync_change_computer_site.htm#poolcapacity)) |
| Conexión de extracción: programa de Bridge heredado | No |  1 actualización por cliente |

Nota sobre la concurrencia de consultas en directo:

- La capacidad de 16 consultas en directo por cliente es una configuración predeterminada, no un ajuste configurable por el cliente.
- Cuando un cliente alcanza este límite, las solicitudes entrantes adicionales esperan en una cola en ese cliente específico; no se rechazan y no se reasignan ni se mueven a otro cliente.
- Tableau Cloud selecciona entre los clientes conectados del grupo sin tener en cuenta la carga actual del cliente.
- También se aplica simultáneamente a su implementación un límite independiente por sitio.

Tableau Bridge está diseñado para escalarse de manera vertical y horizontal.Al configurar la implementación de Bridge, tenga en cuenta lo siguiente:

- Para un grupo más pequeño de clientes que se ejecutan en equipos de especificación superior, cada cliente se puede escalar verticalmente para ejecutar más trabajos de actualización programados en paralelo.
- Para un grupo más grande de clientes que se ejecutan en equipos de especificación inferior, aunque cada cliente puede ejecutar menos trabajos de actualización en paralelo, cada cliente todavía proporciona un alto rendimiento y capacidad para el grupo en su conjunto.

Para obtener información sobre la capacidad del sitio de Tableau, consulte [Capacidad de trabajos simultáneos](https://help.tableau.com/current/online/es-es/to_site_capacity.htm#concurrent-jobs-capacity).

### Acceso a los datos y autenticación

Los datos subyacentes a los que se conecta una fuente de datos o conexión virtual a menudo requieren autenticación.Si se requiere autenticación, el publicador o el propietario pueden configurar cómo se obtienen las credenciales de la base de datos.

Para las fuentes de datos

Las opciones de configuración para la autenticación en fuentes de datos son: Preguntar al usuario o Contraseña insertada.

Si la fuente de datos se configura para preguntar a los usuarios, las credenciales de la base de datos no se almacenan con la conexión.Esto significa que un usuario que abra la fuente de datos (o libro de trabajo que usa la fuente de datos) debe escribir sus propias credenciales de la base de datos para tener acceso a los datos.Si se configura una fuente de datos con la contraseña insertada, las credenciales de la base de datos se guardan con la conexión y las puede usar cualquier persona que tenga acceso a la fuente de datos (o libro de trabajo que usa la fuente de datos).Para obtener más información, consulte [Establecer las credenciales para acceder a los datos publicados](https://help.tableau.com/current/pro/desktop/es-es/publishing_sharing_authentication.htm).

**Para conexiones virtuales**

Las credenciales de la base de datos se almacenan con una conexión virtual y las usa cualquier persona que acceda a esta.

### Administración de contenido

En la mayoría de los casos, el administrador del sitio posee y administra los clientes de Bridge.Los propietarios de contenido administran las propias fuentes de datos o conexiones virtuales para tareas que van desde la publicación hasta la actualización de las credenciales de la base de datos y los programas de actualización.

### Límites de tiempo de espera

Tableau Cloud (no Bridge) aplica un límite de tiempo de espera de 15 minutos.Este límite se aplica por solicitud a las consultas en directo y a las actualizaciones de extracción de fuentes de datos insertadas (EDS), e incluye cualquier tiempo de espera en la cola del cliente de Bridge.Una sesión de usuario puede durar más en general porque puede contener varias solicitudes individuales.Este límite de 15 minutos no se aplica a las actualizaciones de extracción de fuentes de datos publicadas (PDS), que tienen un tiempo de espera predeterminado de 24 horas (configurable por el cliente).

Cuando se alcanza el límite de 15 minutos:

- Recibirá un error de tiempo de espera en la interfaz.
- Tableau Cloud deja de esperar la respuesta.Sin embargo, no hace nada para cancelar o detener la consulta en ejecución en la base de datos subyacente.
- La consulta continúa ejecutándose en la base de datos y consume capacidad del cliente de Bridge hasta que se completa.
- Cuando la consulta finalmente responde, el resultado tardío se descarta.

Para obtener más información, consulte [Cambiar la configuración del cliente de Bridge](https://help.tableau.com/current/online/es-es/to_sync_change_computer_site.htm#timeout).

### Recomendaciones de hardware

En la tabla siguiente se muestran directrices de hardware para entornos virtuales que ejecutan Bridge.Estas directrices se basan en el número de actualizaciones simultáneas que necesita que cada cliente pueda ejecutarse en paralelo.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><thead><tr class="TableStyle-Basic-Border-Head-Header1"><th class="TableStyle-Basic-Border-HeadE-Column1-Header1" rowspan="2">&nbsp;</th><th class="TableStyle-Basic-Border-HeadD-Column1-Header1" colspan="2" style="text-align: center;">Actualizaciones que se ejecutan en paralelo por cliente</th></tr><tr class="TableStyle-Basic-Border-Head-Header1"><th class="TableStyle-Basic-Border-HeadE-Column1-Header1" style="text-align: left;">&lt;=5</th><th class="TableStyle-Basic-Border-HeadD-Column1-Header1">&lt;=10</th></tr></thead><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Microprocesadores virtuales</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">4</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">8</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">RAM</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">16 GB</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">32 GB</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">NVMe SSD</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">150 GB</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">300 GB</td></tr></tbody></table>

**Consideraciones del espacio en disco**

El espacio libre necesario viene determinado por el tamaño combinado de las extracciones de datos (archivos .hyper) que se crean en paralelo en el cliente Bridge.Este proceso es similar al de crear una extracción en Tableau Desktop, donde el archivo de extracción debe guardarse en el disco temporalmente.

Para planificar el espacio en disco, calcule el tamaño máximo de las fuentes de datos que espera actualizar simultáneamente.Asegúrese de que la unidad del sistema tenga al menos esa cantidad de espacio libre, además de un búfer, para acomodar los archivos temporales.

En el caso de Tableau Bridge en Windows, es importante tener en cuenta el uso temporal del disco en la planificación.Consulte la sección siguiente, [Planificación del espacio en disco para Windows](#disk-windows).

**Entornos virtuales**

Todos los productos de Tableau operan en entornos virtualizados cuando se configuran con el sistema operativo Windows subyacente adecuado y los requisitos mínimos de hardware.

- Amazon EC2
- Entornos Citrix (sin streaming)
- Google Cloud Platform
- Microsoft Azure
- Microsoft Hyper-V
- Parallels
- VMware

## Implementación de Linux

Para usar Bridge en Linux, debe crear una imagen de Docker personalizada, instalar el paquete RPM y luego ejecutar Bridge desde dentro de la imagen del contenedor.El proyecto Bridge en Linux es compatible con Red Hat y Amazon Linux.Para obtener más información, consulte [Instalar Bridge para Linux para contenedores](https://help.tableau.com/current/online/es-es/to_bridge_linux_install.htm).

## **Implementación de Windows**

Tableau recomienda instalar el cliente Bridge en un equipo detrás de su firewall.Ejecute solo un cliente de Bridge por equipo y configúrelo en modo Servicio.No ejecute varios clientes en el mismo equipo.Esto incluye iniciar sesión desde cuentas de usuario de Windows independientes o usar diferentes cuentas de Tableau Cloud.Hacerlo desestabiliza el cliente y provoca interrupciones inesperadas del servicio.

**Nota:** Si varios clientes se ejecutan con diferentes cuentas de usuario de Windows, Tableau Cloud enumera cada uno como un cliente independiente añadiendo un número al nombre del equipo (como MYPC\_1), y ambos pueden aparecer como Conectado.Si observa esto, cierre sesión y cierre Bridge en todas las cuentas de usuario secundarias para evitar conflictos con su implementación en **modo de servicio**.

- Microsoft Windows 10 o posterior, 64 bits
- Windows Server 2016, Windows Server 2019, Windows Server 2022
    
    **Nota:** Windows Server 2025 no es compatible aún. Para obtener más información, consulte el artículo de Knowledge del producto, [Tableau Server no es compatible con Windows Server 2025](https://help.salesforce.com/s/articleView?id=004811287&type=1).
- Las CPU deben admitir conjuntos de instrucciones SSE4.2 y POPCNT

Para obtener más información, consulte [Requisitos del cliente de Windows](https://help.tableau.com/current/online/es-es/to_bridge_client.htm#reqs).[Requisitos del cliente de Windows](https://help.tableau.com/current/online/es-es/to_bridge_client.htm#reqs)

### Planificación del espacio en disco para Windows

La principal preocupación para la planificación del espacio en disco al implementar Tableau Bridge en Windows es garantizar que haya suficiente espacio libre disponible en la unidad del sistema (normalmente C:), independientemente de dónde esté instalada la aplicación de Tableau Bridge:

- Comportamiento predeterminado: a diferencia de Tableau Server, que mueve todos los archivos a la unidad de instalación elegida, el cliente de Tableau Bridge utiliza la configuración de perfil predeterminada de Windows del usuario que lo ejecuta.
- Lugar de utilización: Los archivos temporales (TEMP/TMP) y la carpeta Mi repositorio de Tableau Bridge consumen un espacio en disco significativo necesario para las actualizaciones de extracciones.
- Dependencia de la unidad del sistema: A menos que el administrador de Windows haya cambiado explícitamente la configuración de perfil predeterminada del usuario, los directorios TEMP y los perfiles de usuario residirán en la unidad del sistema (p. ej., C:), incluso si el cliente Bridge está instalado en una unidad separada (p. ej., D:).

Confirme siempre que la unidad del sistema (C:) tiene suficiente espacio libre en disco para manejar los archivos temporales generados durante la creación de extracciones, ya que esta es la ubicación predeterminada para las carpetas TEMP/TMP.

### Cuentas necesarias para Windows

Hay dos tipos de cuentas que requiere la implementación de Bridge: una cuenta de servicio de Windows y una cuenta de Tableau Cloud.

**Cuenta de servicio de Windows**

Los clientes de Bridge se pueden ejecutar en dos modos: Aplicación y Servicio.Para ejecutar el cliente en modo Servicio, se requiere una cuenta de servicio de Windows con el privilegio “iniciar sesión como usuario”.El modo Servicio permite que el cliente se ejecute continuamente sin un usuario dedicado que haya iniciado sesión.Se recomienda el modo Servicio para admitir 1) fuentes de datos o conexiones virtuales con conexiones en tiempo real a datos de redes privadas y 2) equilibrado de carga (agrupación) de clientes.Para obtener más información acerca de cada modo, consulte [Acerca del cliente de Bridge](https://help.tableau.com/current/online/es-es/to_bridge_client.htm).

**Nota:** Recomendamos que no se ejecuten más de 10 clientes en una sola cuenta de Servicio de Windows.

**Cuenta de Tableau Cloud**

Tableau Cloud autentica al cliente por el usuario que ha iniciado sesión y administra el cliente.Por lo tanto, es necesaria una cuenta de administrador de sitio de Tableau Cloud para realizar determinadas tareas de administración, como agregar o quitar un cliente de un grupo, tanto en el cliente como en el sitio de Tableau Cloud.

Se requiere uno de los siguientes roles en el sitio para administrar Bridge:

- Creator del administrador de sitio
- Explorer del administrador de sitio

Los roles en el sitio que no son administradores, Creator y Explorer pueden publicar fuentes de datos, actualizar datos y usar Bridge para facilitar las conexiones en tiempo real y de extracción entre Tableau Cloud y datos de redes privadas.Se requiere un rol Creator o Explorer y Data Management para publicar conexiones virtuales y actualizar los datos con Bridge.

#### Capacidad de creación de programas

Dado que los clientes de Bridge se pueden conectar y desconectar fácilmente, puede aprovechar los scripts para programar la capacidad de Bridge (es decir, el número de equipos cliente en ejecución) antes de las cargas de trabajo de actualización de datos previstas.

Por ejemplo, si los clientes de Bridge se ejecutan en máquinas virtuales en AWS, los siguientes recursos de AWS pueden ayudarle a empezar a programar: 

- [Programador de instancias de AWS](https://docs.aws.amazon.com/es_es/solutions/latest/instance-scheduler/welcome.html)
- [¿Cómo detengo e inicio mis instancias con el programador de instancias de AWS?](https://aws.amazon.com/es/premiumsupport/knowledge-center/stop-start-instance-scheduler/?nc1=h_ls)
- [¿Cómo detengo e inicio instancias de Amazon EC2 a intervalos regulares con Lambda?](https://aws.amazon.com/es/premiumsupport/knowledge-center/start-stop-lambda-cloudwatch/)

### Nueva implementación de Bridge en Windows

Para implementar Bridge, haga lo siguiente:

1. Para cada equipo, inicie sesión con su Cuenta de servicio de Windows e instale el cliente más reciente.
2. Después de la instalación, inicie sesión en el cliente con sus credenciales de administrador del sitio de Tableau Cloud para asegurarse de que el cliente [se ejecuta en modo Servicio](https://help.tableau.com/current/online/es-es/to_bridge_client.htm) (activado de forma predeterminada).
3. Abra un navegador, inicie sesión en Tableau Cloud con sus credenciales de administrador de sitio y vaya a la página de configuración de Bridge para asegurarse comprobar lo siguiente:
    
    1. [Los clientes instalados están correctamente vinculados al sitio.](https://help.tableau.com/current/online/es-es/to_enable_bridge_live_connections.htm#step-1-ensure-clients-can-connect-to-the-site)
    2. [Los clientes forman parte del grupo de clientes.](https://help.tableau.com/current/online/es-es/to_enable_bridge_live_connections.htm#step-2-enable-pooling)
4. [Supervise](https://help.tableau.com/current/online/es-es/to_enable_bridge_live_connections.htm#monitor-data-freshness-tasks) las consultas en tiempo real de Bridge mediante la vista administrativa de Fuentes de datos conectadas de Bridge y actualice los trabajos desde la página Trabajos en Tableau Cloud.

## Actualizar una implementación de Bridge existente

Al igual que con las versiones anteriores, las mejoras empresariales de esta versión están diseñadas para complementar su implementación de Bridge existente.Al igual que con otras implementaciones, recomendamos los siguientes pasos.

**Notas:** 

- Los sitios con grupos predeterminados no se pueden configurar para acceder a una red privada específica.Para reducir el alcance del acceso de este grupo y habilitar capacidades de programación más avanzadas, le recomendamos que cree nuevos grupos y los asigne a dominios específicos.Para obtener más información, consulte [Paso 2: Configurar una agrupación](https://help.tableau.com/current/online/es-es/to_enable_bridge_live_connections.htm#step2).
- Debido a que las agrupaciones de Bridge se asignan y actualizan datos de dominios específicos, recomendamos encarecidamente que las fuentes de datos extraídas que contienen conexiones a varios dominios se actualicen de una de las siguientes maneras:
    
    - Consolide las ubicaciones de datos subyacentes para que las conexiones estén en el mismo dominio
    - Cambie el tipo de conexión de cada conexión para usar consultas en tiempo real
    - Convierta cada conexión a una fuente de datos
    - Configure reglas de enrutamiento de ámbito de proyecto para dirigir el tráfico entre dominios.Para obtener más información, consulte [Administrar reglas de enrutamiento.](https://help.tableau.com/current/online/es-es/routing_rules.htm)
- Al usar 1) Tableau Desktop en un Mac, 2) publicar una fuente de datos basada en archivos desde un recurso compartido de archivos de red de Windows y luego 3) configurar un programa de actualización de Bridge, se producirá un error en la actualización. Si esta fuente de datos basada en archivos es un recurso crítico para el negocio de su organización, considere la posibilidad de configurar un programa de Bridge heredado en su lugar. Para obtener más información, consulte [Configurar un programa de Bridge heredado](https://help.tableau.com/current/online/es-es/to_sync_schedule.htm#Set).
- Las fuentes de datos existentes, incluidas todas las fuentes de datos basadas en archivos, que ya están configuradas con programas de Bridge heredados y asociadas con clientes específicos, continuarán ejecutándose como se esperaba. **Importante:** La compatibilidad con los programas de Bridge heredados se eliminará en la versión 2025.2. Para garantizar una transición sin problemas, le recomendamos que utilice programas de actualización de Bridge. Para obtener más información, consulte [Migrar desde programas de Bridge heredados a programas de actualización de Bridge](https://help.tableau.com/current/online/es-es/to_sync_schedule.htm#migrate).

### Pasos de actualización

1. Agregue los nuevos clientes.
2. Cree nuevas agrupaciones, asigne los dominios a una agrupación y asigne los clientes de la versión a las agrupaciones.
    
    Siga los procedimientos descritos en [Paso 2: Configurar una agrupación](https://help.tableau.com/current/online/es-es/to_enable_bridge_live_connections.htm#step2), [Paso 3: Configurar reglas de enrutamiento para sus agrupaciones](https://help.tableau.com/current/online/es-es/to_enable_bridge_live_connections.htm#step3) y [Paso 4: Agregar clientes existentes a un grupo](https://help.tableau.com/current/online/es-es/to_enable_bridge_live_connections.htm#step4).
3. Si tiene programas heredados de Bridge, solicite a los propietarios de las fuentes de datos que los conviertan (los programas heredados).Consulte [Migrar desde programas de Bridge heredados a programas de actualización de Bridge](https://help.tableau.com/current/online/es-es/to_sync_schedule.htm#migrate-from-bridge-legacy-to-online-schedules).
    
    > [!IMPORTANT]
    > 
    > **Importante:** Recomendamos que los propietarios de fuentes de datos comiencen el proceso convirtiendo los programas de actualización de las fuentes de datos de extracción que son menos esenciales para el día a día de la organización.Esto se debe a que la conversión de los programas de Bridge heredados a programas de actualización de Bridge eliminará inmediatamente los programas de actualización actuales.
4. Actualice los clientes existentes.Para obtener más información, consulte [Instalar Bridge](https://help.tableau.com/current/online/es-es/to_bridge_install.htm#upgrade).
5. Agregue los clientes existentes a una agrupación.

Después de la actualización, asegúrese de que los clientes actualizados se ejecutan como un servicio de Windows y, a continuación, agregue esos clientes al grupo.Para obtener más información, consulte [Paso 4: Agregar clientes existentes a un grupo](https://help.tableau.com/current/online/es-es/to_enable_bridge_live_connections.htm#step4).

## Otros artículos de esta sección