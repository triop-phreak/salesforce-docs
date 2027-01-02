---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8b7ed9588977ce5b53a9692e19ad995a5cf961cf04eca8a5b404a2ecd68bfea1
title: Planificar la implementación de Data Connect
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/online/data_connect_get_started.md
canonical_url: https://help.tableau.com/current/online/es-es/data_connect_get_started.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 23d5b3b2b44730606261cdf200a3e54fbfc491263884d530db9c0193feb50f09
description: Plan a Data Connect deployment, covering infrastructure, networking, and capacity.
products:
  - Tableau Cloud
---
[Saltar al contenido principal](#main-content)

# Planificar la implementación de Data Connect

A partir de septiembre de 2025, Tableau Data Connect ya no está disponible para nuevas implementaciones. Recomendamos que los clientes existentes migren su implementación de Data Connect a [Conexión privada](https://help.tableau.com/current/online/es-es/private_connect_migrate_from_bridge.htm) o [Tableau Bridge](https://help.tableau.com/current/online/es-es/data_fresh_sync_section.htm). Data Connect se retirará en el futuro.

Data Connect es un servicio de suscripción paga disponible para clientes de Tableau Cloud Enterprise y Tableau. Después de comprar Data Connect, el administrador del sitio podrá configurar el servicio en la página de configuración de Tableau Cloud.

### Especificaciones de infraestructura

- **Computación**: una ubicación para alojar Data Connect. Puede ser un equipo sin sistema operativo o una máquina virtual, y puede estar ubicada en una red privada o en la nube.
- **Sistema operativo (SO)**: una instalación actualizada de una distribución de Linux compatible que incluya los parches más recientes.
- **Almacenamiento**: el espacio de almacenamiento asignado para alojar el sistema operativo, Data Connect y las extracciones que crea al realizar las actualizaciones.
- **Red**: el equipo debe poder conectarse a la fuente de datos y a dos ubicaciones públicas de Internet.

### Especificaciones del nodo

<table style="width: 100%;" class="simple-table"><colgroup><col style="width: 50%;"><col style="width: 460px;"></colgroup><tbody><tr><td>Número de nodos</td><td><p>Carga de trabajo de producción mínima: tres nodos por red</p><p>Carga de trabajo mínima de desarrollo/prueba: un nodo por red</p></td></tr><tr><td>Microprocesadores virtuales</td><td>Mínimo: 8&nbsp;microprocesadores virtuales<br>Recomendado: 16&nbsp;microprocesadores o más</td></tr><tr><td>Memoria</td><td>Mínimo: 16&nbsp;GB<br>Recomendado: 64&nbsp;GB o más</td></tr><tr><td>Volumen de la raíz</td><td><p>Mínimo: 100 GB</p><p>Recomendado: 200 GB</p></td></tr><tr><td>Volumen variable</td><td><p>Mínimo: 100 GB</p><p>Recomendado: 200 GB</p></td></tr><tr><td><p>Almacenamiento (dos discos)</p><p><b>Importante</b>: El disco secundario no debe tener formato.</p></td><td><p>Disco raíz <br>Mínimo: 200&nbsp;GB de espacio en disco <br>Recomendado: más de 300&nbsp;GB</p><p>Disco secundario<br>Mínimo: 200&nbsp;GB<br>Recomendado: más de 500&nbsp;GB</p></td></tr><tr><td>Permiso</td><td>Acceso raíz al host</td></tr></tbody></table>

### Sistema operativo Linux

<table style="width: 100%;" class="simple-table"><colgroup><col style="width: 50%;"><col style="width: 50%;"></colgroup><tbody><tr><td>Distribuciones compatibles</td><td>RHEL-8<br>RHEL-9<br>Ubuntu-20.04<br>Ubuntu-22.04</td></tr></tbody></table>

### Especificaciones de red

Para obtener más información sobre las relaciones de componentes de Data Connect, consulte [Arquitectura](https://help.tableau.com/current/online/es-es/data_connect_about_overview.htm#Architec).

<table style="width: 100%;" class="simple-table"><colgroup><col style="width: 50%;"><col style="width: 50%;"></colgroup><tbody><tr><td>Filtrado de proxy</td><td>Consulte <a href="https://help.tableau.com/current/online/es-es/to_bridge_security.htm">Filtrado de proxy de reenvío opcional</a>.</td></tr><tr><td>Comunicación bidireccional con Tableau Cloud en el puerto 443 (capa de aplicación)</td><td rowspan="2">El intervalo de direcciones IP es único para cada pod de Tableau Cloud. Para determinar su rango de dirección IP, consulte <a href="https://help.tableau.com/current/pro/desktop/es-es/publish_tableau_online_ip_authorization.htm" target="_blank">Autorizar el acceso a datos en la nube publicados en Tableau Cloud</a>.</td></tr><tr><td>Solicitudes salientes de validación de certificación en el puerto 80 (capa de aplicación)</td></tr><tr><td>Autenticación de cliente TLS saliente en el puerto 443 con autenticación TLS mutua <br>(Capa de organización)</td><td>52.42.211.235<br>52.10.6.79 <br>35.167.70.143</td></tr><tr><td>Listado saliente de los nombres de dominio completamente calificados (FQDN)<br>(Capa de organización)</td><td>tunnel.rafay-edge.net<br>api.rafay.dev<br>control.rafay.dev<br>fluentd-aggr.rafay-edge.net<br>influxdb01.core.rafay-edge.net<br>debug.core.rafay-edge.net<br>edge.core.rafay-edge.net<br>registry.rafay-edge.net<br>app.rafay.dev<br>console.rafay.dev<br>*.connector.kubeapi-proxy.rafay.dev<br>*.user.kubeapi-proxy.rafay.dev<br>event.core.rafay-edge.net<br>repo.rafay-edge.net<br>*.connector.cdrelay.rafay.dev<br>*.user.cdrelay.rafay.dev<br>*.connector.infrarelay.rafay.dev<br>*.user.infrarelay.rafay.dev</td></tr><tr><td><p>Red interna</p></td><td><p>Los nodos del clúster necesitarán el mismo acceso de red a la fuente de datos que requiere <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>.</p></td></tr><tr><td><p>Reglas de red de entrada</p><p>Para permitir la comunicación entre los nodos del entorno, configure reglas de red en los nodos de estos puertos.<br></p></td><td><p>Intervalo de puertos:</p><ul><li>53, TCP</li><li>6443, TCP</li><li>2379-2380, TCP</li><li>10250, 10255, TCP</li><li>10259, 10251, TCP</li><li>10257, 10252, TCP</li><li>30000-32767, TCP</li><li>8285, 8472, UDP</li><li>8500, TCP</li><li>8600, UDP</li><li>8301, TCP/UDP</li><li>9099, TCP</li><li>5656, TCP</li><li>4789, UDP</li></ul></td></tr><tr><td>Permisos de Tableau Cloud</td><td>Rol de administrador de sitio y credenciales para acceder a la fuente de datos.</td></tr><tr><td>Fuente de datos</td><td>Un método de autenticación para la fuente de datos que Data Connect admita actualmente y al que se pueda acceder a través de la red desde el clúster.</td></tr></tbody></table>

### Acceso a la base de datos

Data Connect usa conectores de Tableau para conectarse a las distintas bases de datos con el objetivo de mantener los datos actualizados. Algunos de estos conectores requieren controladores para comunicarse con las bases de datos. Para descargar los controladores para conectores compatibles con Data Connect, consulte la página [Descarga de controladores](http://www.tableau.com/es-es/support/drivers) de Tableau y filtre por Linux. Data Connect solo admite controladores de Linux. Asegúrese de utilizar las instrucciones enumeradas para cada base de datos.

### Autenticación de base de datos

Los datos subyacentes a los que se conecta una fuente de datos, flujo de datos de Prep Conductor o conexión virtual a menudo requieren autenticación. Si se requiere autenticación, el publicador o el propietario pueden configurar cómo se obtienen las credenciales de la base de datos.

#### Fuentes de datos

Las opciones de configuración para la autenticación en fuentes de datos son: _Preguntar al usuario_ o _Contraseña insertada_.

- Si la fuente de datos se configura para preguntar a los usuarios, las credenciales de la base de datos no se almacenan con la conexión. Esto significa que un usuario que abra la fuente de datos (o libro de trabajo que usa la fuente de datos) debe escribir sus propias credenciales de la base de datos para tener acceso a los datos.
- Si se configura una fuente de datos con la contraseña insertada, las credenciales de la base de datos se guardan con la conexión y las puede usar cualquier persona que tenga acceso a la fuente de datos (o actualice la fuente de datos).

Para obtener más información, consulte [Establecer las credenciales para acceder a los datos publicados](https://help.tableau.com/current/pro/desktop/es-es/publishing_sharing_authentication.htm).

#### Tableau Prep Conductor y conexiones virtuales

Las credenciales de la base de datos se almacenan en un flujo de preparación o en una conexión virtual. Para los flujos de Prep, las credenciales se utilizan cuando se ejecuta un flujo de Prep Conductor. Para las conexiones virtuales, estas credenciales las utiliza cualquier persona que acceda a la conexión virtual.

Para obtener más información sobre la administración de credenciales de fuentes de datos, consulte [Seguridad de Data Connect](https://help.tableau.com/current/online/es-es/data_connect_security.htm).

## Planificación de la capacidad

Hay varias herramientas disponibles para que los administradores gestionen la capacidad de sus cargas de trabajo en Data Connect.

![Los componentes del servicio de Data Connect incluyen redes privadas, grupos, clústeres y nodos.](/tableau/current/es-es/online/es-es/Img/data_connect_object_relationship.png)

### Administración de clústeres

Los clústeres de Data Connect son un clúster de nodos que acceden a datos dentro de una red privada específica. Esos nodos pueden acceder a cualquier base de datos dentro de su red a la que hayan sido configurados para acceder. Todos los clientes de Bridge en todos los nodos de ese clúster pueden manejar cargas de trabajo para cualquier sitio que tenga acceso al clúster. Para aumentar la capacidad de un clúster, puede agregar nodos al clúster para aumentar el rendimiento o aumentar el tamaño del equipo (CPU, memoria, etc.).

### Equilibrio de carga con agrupaciones

Cada clúster utiliza una agrupación para equilibrar la carga del tráfico entre todos los clientes de Bridge del clúster. Tener varios nodos dentro de cada clúster garantiza que tenga varios clientes de Bridge disponibles para manejar el tráfico asociado con la agrupación. Por cada dominio agregado a un grupo, todo el tráfico hacia ese dominio se equilibra en todo el clúster. Los dominios no se pueden agregar a más de una agrupación en un sitio. Este diseño garantiza que el tráfico se dirija de forma adecuada.

### Límites del sitio

Se aplican límites de sitio a los trabajos entregados por Data Connect para garantizar una buena experiencia para todos los clientes en Tableau Cloud. Los límites que se aplican son los mismos que los que se aplican para Tableau Bridge porque Data Connect implementa Tableau Bridge en su nombre para atender las consultas de bases de datos. Para obtener más información sobre esos límites, consulte [Capacidad del sitio de Bridge](https://help.tableau.com/current/online/es-es/to_bridge_site_capacity.htm).

Para obtener más información sobre la planificación de la capacidad, descargue el documento técnico. [Acceder a los datos de su red privada con Tableau Cloud](https://www.tableau.com/es-es/learn/whitepapers/tableau-bridge-data-connect-best-practices-guide).