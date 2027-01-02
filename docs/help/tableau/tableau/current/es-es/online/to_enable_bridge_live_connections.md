---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 835d69e77c0ebc4639e51e35f6ecaf13a438b771d27968a2d1b531f0016f5360
title: Configurar agrupaciones
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/online/to_enable_bridge_live_connections.md
canonical_url: https://help.tableau.com/current/online/es-es/to_enable_bridge_live_connections.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 78a3716d8dca65ebfbf76ae2ef13045545a1e81a2bf0fba7cb4c866996f3dfc5
description: Configure pools for load balancing Tableau Bridge clients.
products:
  - Tableau Cloud
---
[Saltar al contenido principal](#main-content)

# Configurar agrupaciones

En este tema se describe cómo los administradores de sitio pueden configurar y administrar la agrupación de clientes de Bridge.La agrupación permite a los clientes de todo el sitio equilibrar la carga de las tareas de actualización de datos para las fuentes de datos o las conexiones virtuales que se conectan a datos de redes privadas.

El propósito de una agrupación es distribuir (o equilibrar la carga) de las tareas de actualización de los datos entre los clientes disponibles dentro de la agrupación cuyo acceso se amplía hasta un dominio dentro de la red privada.Los grupos se pueden asignar a dominios, lo que proporciona la capacidad de dedicar grupos para mantener actualizados datos específicos y mantener la seguridad al restringir el acceso a dominios protegidos en su red privada.Los grupos se pueden asignar a dominios mediante reglas de enrutamiento, lo que proporciona la capacidad de dedicar grupos para mantener actualizados datos específicos y mantener la seguridad al restringir el acceso a dominios protegidos en su red privada.

Tableau Cloud distribuye las tareas entre los clientes disponibles en un grupo de forma aleatoria.Si la conexión de un cliente se interrumpe a mitad de una operación, las tareas en curso fallan.Sin embargo, las consultas en tiempo real se reintentan inmediatamente en otro cliente de la agrupación sin necesidad de intervención manual.

Aunque el cliente del grupo que realiza la tarea de selección de datos se elige al azar, si por cualquier motivo un cliente ya no puede realizar la tarea, la tarea se redirige automáticamente a otro cliente disponible del grupo para administrar la tarea.No se necesita intervención adicional por su parte ni por parte de los usuarios para administrar la agrupación de clientes o darle soporte.

La agrupación está optimizada para mantener actualizadas las fuentes de datos o las conexiones virtuales que se conectan a los datos en una o más redes privadas.La compatibilidad con la agrupación no se extiende a las fuentes de datos que utilizan programas de Bridge (heredados).

En general, las agrupaciones están optimizadas para las siguientes situaciones:

- **Bridge se utiliza como un servicio esencial.**Si en su organización se necesita esa conexión en tiempo real, debe admitir actualizaciones programadas y consultas en tiempo real, aunque un cliente deje de estar disponible.
- **El cliente está al máximo de capacidad.**Si el tráfico del sitio supera la capacidad actual del cliente.
- **Programas administrados por Tableau Cloud para fuentes de datos basadas en archivos.**A partir de la versión 2021.4.3 del cliente de Bridge, las agrupaciones de Bridge habilitan programas de actualización de Bridge para fuentes de datos basadas en archivos.
- **Mantenimiento de los datos actualizados en varias redes privadas.**
- **Conexiones virtuales.**(Requiere Data Management) Se requiere Bridge para actualizar los datos en las conexiones virtuales que se conectan a los datos de redes privadas.Para obtener más información sobre las conexiones virtuales, consulte [Acerca de las conexiones virtuales y las directivas de datos](https://help.tableau.com/current/online/es-es/dm_vconn_overview.htm).

### Antes de configurar la agrupación

Para poder configurar una agrupación de clientes para el sitio, revise lo siguiente:

- Los clientes deben estar instalados y en ejecución.Para obtener más información acerca del software y hardware, consulte [Planificar la implementación de Bridge](https://help.tableau.com/current/online/es-es/to_bridge_scale.htm#system).
- Los clientes están configurados para ejecutarse como un servicio.Para obtener más información, consulte [Modo Aplicación versus modo Servicio](https://help.tableau.com/current/online/es-es/to_bridge_client.htm#mode).
- El usuario autenticado en un cliente es un administrador de sitio de Tableau Cloud.Para obtener más información acerca de la implementación de Bridge, consulte [Planificar la implementación de Bridge](https://help.tableau.com/current/online/es-es/to_bridge_scale.htm).
- Para mantener actualizadas las conexiones virtuales, asegúrese de que todos los clientes del grupo estén ejecutando Bridge 2021.4 (o versiones posteriores).
- Para equilibrar la carga de fuentes de datos basados en archivos, asegúrese de lo siguiente:
    - Todos los clientes del grupo estén ejecutando Bridge 2021.4.3 (o versiones posteriores).
    - Las referencias a los datos del archivo deben usar la ruta UNC completa que incluye el nombre del servidor o el nombre del host.Para obtener más información, consulte [Acerca del cliente de Bridge](https://help.tableau.com/current/online/es-es/to_bridge_client.htm).
    - Las fuentes de datos basadas en archivos son solo extracciones.

#### Nota sobre los roles de usuario

Solo los administradores del sitio, o los usuarios con el rol Administrador del sitio o Creador de administradores de sitio, pueden configurar y mantener clientes agrupados.Independientemente del tipo de usuario autenticado en el cliente, solo los administradores de sitio pueden agregar nuevas agrupaciones, agregar clientes a una agrupación, quitar clientes de una agrupación y supervisar clientes en una agrupación.

#### Nota sobre los trabajos de actualización

La página Trabajos puede mostrarle los trabajos de actualización completados, en curso, pendientes, cancelados y suspendidos de Bridge que usen programas de actualización de Bridge.Esto incluye actualizaciones para fuentes de datos basadas en archivos y no basadas en archivos.Para obtener más información, consulte [Acerca de los trabajos de actualización de Bridge](https://help.tableau.com/current/online/es-es/server_backgrounder_job_management.htm#bridge).Para obtener más información sobre las diversas formas en que puede supervisar la actividad de Bridge, consulte [Supervisar tareas de actualización de datos](https://help.tableau.com/current/online/es-es/to_bridge_manage.htm#monitor).

### Paso 1: asegurarse de que los clientes puedan conectarse al sitio

Para que Bridge funcione con su sitio, debe permitir que los clientes se autentiquen en el sitio.

1. Inicie sesión en Tableau Cloud con las credenciales de administrador de su sitio y vaya a la página Configuración.
2. Haga clic en la pestaña **Autenticación** y compruebe que la casilla de verificación **Permitir que los clientes se conecten automáticamente a este sitio de Tableau Cloud** del encabezado Clientes conectados esté seleccionada.Para obtener más información sobre esta casilla de verificación, consulte [Acceder a los sitios desde clientes conectados](https://help.tableau.com/current/online/es-es/to_connected_clients.htm).
    
    **Nota:** Si se habilita, la opción de clientes conectados debe estar habilitada para admitir la autenticación multifactor con la autenticación de Tableau.Si los clientes conectados están deshabilitados para el sitio, Bridge solo puede admitir la autenticación de nombre de usuario y contraseña de Tableau.

### Paso 2: Configurar una agrupación

Las agrupaciones, que requieren clientes de Bridge 2021.4 (o posteriores), ayudan a redirigir consultas en tiempo real y trabajos de actualización de extracción a la red privada adecuada.Utilice agrupaciones para acceder a los datos distribuidos en varias redes privadas, habilite la actualización de extracción para fuentes de datos basadas en archivos y para respaldar tareas de actualización de datos para conexiones virtuales.

1. En la pestaña Bridge, en Agrupación, haga clic en el botón Agregar nueva agrupación.
2. En el cuadro de diálogo, ingrese un nuevo nombre de agrupación en el cuadro de texto Grupo y haga clic en Guardar.

Una vez que haya configurado al menos un grupo, como parte del proceso de publicación, Tableau Cloud asocia ciertas fuentes de datos o conexiones virtuales con Bridge y agrupaciones de clientes automáticamente.

### Paso 3: Configurar reglas de enrutamiento para sus agrupaciones

Las reglas de enrutamiento indican a Tableau Cloud qué grupo debe atender consultas en directo y actualizaciones de extracción para un dominio de red privada (o dirección IP) y, opcionalmente, uno o más proyectos.Administre estas reglas en Tableau Cloud en **Configuración > Reglas de enrutamiento** del sitio.Para ver los pasos de configuración detallados, consulte [Administrar reglas de enrutamiento](https://help.tableau.com/current/online/es-es/routing_rules.htm).

La cantidad total de grupos y reglas de enrutamiento combinados de su organización no puede superar los 100.

#### Base de enrutamiento

Las decisiones de enrutamiento se toman estrictamente en función del nombre de host o la dirección IP y, al usar reglas de enrutamiento, del proyecto que contiene la fuente de datos o la conexión virtual.Las cadenas de conexión y los parámetros de conexión individuales no se evalúan ni se utilizan para enrutar.

#### Tipos de regla

- **Permitir**: asigna el tráfico de red privada coincidente a un grupo con nombre designado.
- **Bloquear**: bloquea la conectividad de Bridge con el dominio especificado en todo el sitio.A las reglas de bloqueo no se les asigna un grupo y se aplican en todo el sitio (no puede bloquear un dominio solo para proyectos específicos).

#### Dominios compartidos entre agrupaciones

Sin la creación de alcances de proyectos, un dominio se asigna a un solo grupo.Con las reglas de enrutamiento, varias agrupaciones pueden compartir el mismo dominio siempre que cada regla empareje el dominio con un conjunto único de proyectos.

Ejemplo: enrutar el mismo dominio a diferentes agrupaciones

Cuando varios proyectos necesitan acceder al mismo host subyacente mediante recursos de cliente dedicados:

- Regla 1: Host `database.myco.lan` + Proyecto A → se enruta al Grupo A
- Regla 2: Host `database.myco.lan` + proyecto B → se enruta al grupo B

Cada regla empareja el dominio del host con un proyecto distinto.Por lo tanto, ambas agrupaciones pueden compartir el dominio sin entrar en conflicto.

#### Administrar especificaciones de dominio y de IP

Al configurar las reglas de enrutamiento, especifique los nombres de servidor o las direcciones IP utilizados en la conexión de fuente de datos o conexión virtual:

- **Nombre de dominio exacto**: puede ser FQDN o PQDN (por ejemplo, mssql.myco.lan, fitness-challenge).Los números de puerto no están permitidos.
- **Comodines**: utilice un comodín inicial seguido directamente de un punto para cubrir los subdominios (por ejemplo, \*.myco.lan).
- **Dirección IPv4 exacta**: direcciones IPv4 literales (p. ej., 192.168.0.50).No se admiten direcciones IPv6.
- **Intervalos de subred**: use la notación CIDR para definir intervalos de IP (por ejemplo, 10.0.0.0/16).

Nota: No utilice `*.tableau.com` en las reglas de enrutamiento.El dominio `*.online.tableau.com` se utiliza para el filtrado de proxy de las conexiones salientes.

#### Sintaxis y directrices de las reglas de enrutamiento

Utilice las siguientes reglas al especificar los dominios y proyectos para enrutar o restringir el tráfico de Bridge:

- El recuento total combinado de grupos y reglas de enrutamiento no puede superar los 100.
- Cada combinación de dominio y proyecto debe ser única; no se pueden guardar combinaciones duplicadas.
- El dominio o la IP especificados deben ser accesibles para todos los clientes de Bridge dentro del grupo asignado.
- El enrutamiento basado en proyectos evalúa el proyecto que contiene la fuente de datos publicada o la conexión virtual, no el libro de trabajo o el flujo que la utiliza.El contenido creado en la web solo coincide por dominio.
- Asegúrese de que exista al menos un grupo con nombre antes de crear una regla de tipo Permitir.La agrupación predeterminada permanece disponible por motivos de compatibilidad con versiones anteriores, pero se recomiendan las agrupaciones con nombre.
- Un comodín inicial opcional (\*) incluye todos los subdominios y debe ir seguido directamente de un punto (`*.myco.com`).
- No incluya números de puerto.Los nombres de dominio exactos pueden ser FQDN o PQDN.
- Las entradas de dominio admiten caracteres alfanuméricos (`A–Z, a–z, 0–9`) y símbolos comunes (`- . * / @ # % & ( ) + = [ ] { } ; : " , < > ? | \`).

**Nota:** No utilice `*.tableau.com` en las reglas de enrutamiento.El dominio `*.online.tableau.com` se utiliza para el filtrado de proxy de las conexiones salientes.

<table style="width: 90%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');margin-left: 0;margin-right: auto;" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1" style="width: 143px;"><col class="TableStyle-Basic-Border-Column-Column1" style="width: 338px;"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">Escenario</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">Descripción</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="font-weight: bold;">Ejemplo</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Nombre de dominio exacto</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Puede ser FQDN o PQDN.Los números de puerto no están permitidos.</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p><code>myco.com</code></p><p><code>

marketing.myco.com</code></p><p><code>oracle.myco.com</code></p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Rango de nombres de dominio</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Utilice un comodín inicial opcional (*) para incluir todos los subdominios.El * debe ir seguido directamente de un punto.</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="font-weight: normal;"><code>*.myco.com</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Dirección IPv4 exacta</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Utilice un literal IPv4 (no se permiten abreviaturas).No se admiten direcciones IPv6.</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="font-weight: normal;"><p><code>255.255.0.1</code></p><p><code>


192.168.0.0</code></p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Rango de direcciones IPv4</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Utilice la notación CIDR de máscara de subred para incluir un rango de direcciones IPv4.</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="font-weight: normal;"><code>255.255.0.1/16</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Regla de bloqueo</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Denegación en todo el sitio.Bloquea la conectividad de Bridge con los hosts coincidentes en todo el sitio, independientemente del grupo.No acepta una asignación de grupo.</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1" style="font-weight: normal;"><code>oracle.myco.com</code> (bloqueado)</td></tr></tbody></table>

#### Ejemplos de reglas de enrutamiento

**Ejemplo 1: Datos de la base de datos**

Supongamos que quiere que Bridge:

- Realice tareas de actualización de los datos ubicados en `data.lan` y `sqlserver.myco.lan.`
- Evite las tareas de actualización de los datos ubicados en `oracle.myco.lan`.

Para permitir que Bridge admita este escenario, configure las siguientes reglas en **Configuración > Reglas de enrutamiento** del sitio:

<table style="width: 90%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');margin-left: 0;margin-right: auto;" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1" style="width: 143px;"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">Dominio</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">Tipo de regla</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">Agrupación</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">Proyecto</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="font-weight: bold;">Resultado</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><code>*.lan</code></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Permitir</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Grupo A</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Todos</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Actualiza los datos en <code>data.lan</code>.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><code>sqlserver.myco.lan</code></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Permitir</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: normal;">Grupo B</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Todos</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Actualiza los datos en <code>sqlserver.myco.lan</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><code>*.myco.lan</code></td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Bloquear</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">(Ninguno - en todo el sitio)</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Todos</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Bloquea las tareas de actualización de datos en todo el sitio para <code>*.myco.lan</code> (incluido<code> oracle.myco.lan</code>), mientras que <code>sqlserver.myco.lan</code> permanece desbloqueado mediante su regla Permitir explícita.</td></tr></tbody></table>

**Ejemplo 2: Datos de archivo**

Supongamos que tiene datos de archivo (`\\fileserv.myco.lan\Shared\employees.csv`).Para habilitar el acceso de Bridge a este recurso compartido de archivos, cree una regla Permitir asignada a su grupo de destino mediante uno de los siguientes patrones de dominio:

- Opción 1: `*.lan`
- Opción 2: `*.myco.lan`
- Opción 3: `fileserv.myco.lan`

Nota: El equipo host debe permitir el acceso de red a la carpeta compartida, las referencias deben usar la ruta de acceso UNC completa y las fuentes de datos basadas en archivos solo admiten actualizaciones de extracción.

### Paso 4: Agregar clientes existentes a un grupo

Siga el procedimiento a continuación para asignar clientes que aún no estén asignados a un grupo.

**Nota:** Para admitir las tareas de actualización de datos para todos los datos, asegúrese de que los clientes del grupo estén ejecutando Bridge 2021.4 (o versiones posteriores).

1. En la pestaña Bridge en la **tabla Clientes no asignados**, navegue hasta el cliente que desea asignar a un grupo y haga clic en Asignar.
2. En el menú desplegable Grupo, seleccione el grupo que desea asociar con el cliente.
3. Repita el paso 2 para cada cliente no asignado que desee asignar a un grupo.

## Solucionar problemas de agrupación

**Los trabajos de actualización de Bridge fallan con uno de los errores enumerados a continuación.**

Los siguientes errores se pueden ver en la página Trabajos y en la vista administrativa Tareas en segundo plano que no son extracciones.

- "errorID-NO\_POOLED\_AGENTS\_ASSIGNED"
    
    Este error es específico de las agrupaciones predeterminadas y se puede producir por una de dos razones: 
    
    - Cuando la dirección del servidor o la dirección IP de una fuente de datos no coincide con una regla de enrutamiento activa.Esto hace que los trabajos de actualización se enruten al grupo predeterminado, donde puede que no haya clientes asignados.Asegúrese de que exista una regla de enrutamiento Permitir para el dominio y el proyecto de la fuente de datos, y de que la regla apunte a un grupo activo.
    - Cuando no hay clientes en la agrupación predeterminada.Para resolver este problema, agregue al menos un cliente de Bridge 2020.2 (o posterior) a la agrupación predeterminada.Para obtener más información, consulte [Paso 4: Agregar clientes existentes a un grupo](#step4).
- "errorID=NO\_POOLED\_AGENTS\_ASSIGNED\_NAMED\_POOL"
    
    Este problema puede producirse si no hay clientes en la agrupación designada.Para resolver este problema, agregue al menos un cliente de Bridge 2021.4 (o posterior) a la agrupación designada.Para obtener más información, consulte [Paso 4: Agregar clientes existentes a un grupo](#step4).
- "errorID-NO\_AGENT\_IN\_POOL\_SUPPORTS\_REMOTE\_EXTRACT\_REFRESH"
    
    Este problema puede producirse cuando un trabajo de actualización intenta ejecutarse sin al menos un cliente de Bridge 2020.2 (o posterior) en el grupo.Para resolver este problema, agregue al menos un cliente de Bridge 2020.2 (o posterior) al grupo.Para obtener más información, consulte [Paso 3: Configurar reglas de enrutamiento para sus agrupaciones](#step3).
- "errorID-NO\_POOLED\_AGENTS\_CONNECTED"
    
    Este problema puede producirse cuando ninguno de los clientes del grupo está disponible para ejecutar tareas de actualización de datos.Para obtener más información, consulte la sección anterior [Configurar agrupaciones](#status).
- "errorID-REMOTE\_EXTRACT\_REFRESH\_ALL\_AGENTS\_BUSY" o "errorMessage: Máxima simultaneidad alcanzada" en el cliente
    
    Estos problemas pueden producirse si el número de trabajos de actualización que se ejecutan en un momento dado supera la capacidad de la agrupación de clientes.Para intentar solucionar el problema, siga estos pasos: 
    
    - Agregue clientes adicionales al grupo.Para obtener más información, consulte [Paso 4: Agregar clientes existentes a un grupo](#step4).
    - Aumente el tamaño de la configuración **connectionPool** en cada cliente.Para obtener más información, consulte [Cambiar la configuración del cliente de Bridge](https://help.tableau.com/current/online/es-es/to_sync_change_computer_site.htm#poolcapacity).
- **"errorID= AGENTS\_IN\_POOL\_REQUIRE\_UPGRADE"**
    
    A partir de Tableau 2021.4, este problema puede ocurrir cuando los clientes del grupo deben actualizarse a Bridge 2021.4 (o posterior) para ejecutar tareas de actualización de datos.Para obtener más información sobre la actualización de clientes, consulte [Instalar Bridge](https://help.tableau.com/current/online/es-es/to_bridge_install.htm#upgrade-bridge).
- **Reglas de enrutamiento duplicadas o errores de proyecto no coincidente**
    
    Si las consultas no se enrutan o generan un error:
    
    - **Reglas duplicadas**: compruebe que no existan reglas duplicadas que combinen exactamente el mismo dominio y proyecto.
    - **Coincidencia de proyecto**: compruebe que la fuente de datos o la conexión virtual resida en el proyecto especificado por la regla.Si el contenido se mueve a otro proyecto, actualice la regla según corresponda.
    
    Para obtener más instrucciones para solucionar problemas, consulte [Administrar reglas de enrutamiento](https://help.tableau.com/current/online/es-es/routing_rules.htm)

**Se está cerrando la sesión de los clientes de Bridge**

Este problema puede suceder si implementa un gran número de clientes en la misma cuenta de servicios de Windows.Cuando hay más de 10 clientes que se ejecutan en una cuenta de servicios de Windows, las medidas de seguridad de la cuenta pueden hacer que los clientes cierren sesión.Para obtener más información, consulte [Cuenta de servicio de Windows](https://help.tableau.com/current/online/es-es/to_bridge_scale.htm#windows).

**Otros posibles problemas de agrupación**

Cuando intente diagnosticar problemas relacionados con la agrupación, considere revisar los siguientes archivos de registro para un cliente en el equipo del cliente Bridge: _tabbridgeclijob\_<process\_id>_, _jprotocolserver\_<process\_id_\>, _stdout\_jprotocolserver\_<process\_id>_.Para obtener más información, consulte [Cambiar la configuración del cliente de Bridge](https://help.tableau.com/current/online/es-es/to_sync_change_computer_site.htm#log-config).

**Agregar un nuevo grupo genera un error. Se produjo un error interno del sistema.**

Se produce si el recuento total combinado de grupos y reglas de enrutamiento supera el límite de 100.