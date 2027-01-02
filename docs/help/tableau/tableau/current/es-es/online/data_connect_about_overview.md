---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5ef9136cd7dd84c78c2a01177bddbab73366f3829bfeea67021e561db1616306
title: Acerca de Data Connect
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/online/data_connect_about_overview.md
canonical_url: https://help.tableau.com/current/online/es-es/data_connect_about_overview.htm
source_site: help.tableau.com
content_type: documentation
content_hash: fa5af627c83e2688fe384658bff3055a87ed94be5729c95968d83df0982b8bfa
description: Overview of Data Connect for accessing private network data, now closed to new deployments.
products:
  - Tableau Cloud
---
[Saltar al contenido principal](#main-content)

# Acerca de Data Connect

A partir de septiembre de 2025, Tableau Data Connect ya no está disponible para nuevas implementaciones. Recomendamos que los clientes existentes migren su implementación de Data Connect a [Conexión privada](https://help.tableau.com/current/online/es-es/private_connect_migrate_from_bridge.htm) o [Tableau Bridge](https://help.tableau.com/current/online/es-es/data_fresh_sync_section.htm). Data Connect se retirará en el futuro.

Data Connect permite a los usuarios de Tableau Cloud acceder a fuentes de datos en su red privada o servicio en la nube. Data Connect opera como un modelo de responsabilidad compartida. Con este modelo, los clientes suministran los recursos informáticos físicos o virtuales, y Tableau aloja y administra el clúster Kubernetes de Data Connect en esos recursos.

En su entorno, el clúster de Kubernetes de Data Connect supervisa un conjunto de contenedores. Los contenedores son compatibles con el entorno de ejecución, que consta de uno o más clientes de Bridge. El cliente de Bridge es el programa que ejecuta las tareas y permite una comunicación segura entre su organización a través del firewall.

Los servicios de Data Connect incluyen:

- Supervisión y solución de problemas del clúster: Tableau supervisa el estado y el uso del cliente de Bridge. Los datos de telemetría se recopilan para garantizar que los recursos se utilicen de la manera más efectiva y eficiente.
- Mantenimiento del clúster: las actualizaciones se implementan de forma automática, y la operación y el mantenimiento del clúster son propiedad de Tableau, que es quien se encarga de llevarlos a cabo en su totalidad. Data Connect optimiza automáticamente la implementación para la carga de trabajo según las necesidades y el grupo de computación disponible.
- Supervisión de alertas: el sistema de gestión de incidencias opera de forma continuada para resolver rápidamente los problemas y limitar su impacto empresarial.

## Compatibilidad de conectores

Data Connect admite los mismos conectores que admite Tableau Bridge para Linux. Para ver una revisión completa de las opciones de conectividad, consulte [Conectividad con Bridge](https://help.tableau.com/current/online/es-es/to_sync_local_data.htm).

## Apoyo al medio ambiente

Actualmente, Data Connect admite entornos locales y VCP: Amazon Web Services (AWS), Microsoft Azure y Google Cloud Platform (GCP). Los nodos de Data Connect son compatibles con un solo sitio de Tableau Cloud. Los nodos deben instalarse en la misma red que los datos. Por lo tanto, los clientes deben planificar al menos tres nodos por red privada para mantener la disponibilidad del servicio. Los nodos de Data Connect deben estar dedicados a Data Connect. No puede implementar ningún otro contenedor en el clúster propiedad de Tableau. Y no puede usar un clúster existente para Data Connect.

## Arquitectura

La arquitectura de Data Connect consta de tres componentes principales y tres límites de responsabilidad. Si bien existe cierta superposición, Tableau se encarga principalmente de las capas de aplicación y organización, y los clientes se ocupan de la infraestructura (computación, sistema operativo, redes y almacenamiento) y de su ubicación.

![](/tableau/current/es-es/online/es-es/Img/data_connect_setup_579x566.png)

1. Tableau Cloud se comunica con el servicio de orquestación de Kubernetes para implementar, supervisar y administrar la orquestación de Kubernetes.
2. Cuando inicializa Data Connect, se establece una conexión segura con el servicio del proveedor de orquestación a través del puerto 443.
3. Una vez configurado el servicio, un clúster de Kubernetes implementa uno o más contenedores con uno o más clientes Bridge. Estos clientes de Bridge serán responsables de ejecutar las cargas de trabajo de Tableau.
4. Los usuarios de Tableau Cloud inician sesión en Tableau Cloud para interactuar con el servicio de Data Connect.
5. Durante la configuración, los clientes de Bridge inicializan una conexión con Tableau Cloud mediante HTTPS. Tras la conexión, los clientes de Bridge inician una comunicación bidireccional segura con su entorno de Tableau Cloud mediante una conexión WebSocket (wss://).
6. Las consultas iniciadas desde Tableau Cloud se ejecutan en su base de datos para respaldar el análisis del usuario final.

## Seguridad

Consulte [Seguridad de Data Connect](https://help.tableau.com/current/online/es-es/data_connect_security.htm).

## Componentes de Data Connect

![](/tableau/current/es-es/online/es-es/Img/data_connect_object_relationship.png)

El componente principal de la solución Data Connect es un clúster. El clúster es un clúster de Kubernetes que está formado por uno o más nodos. Cada nodo de Kubernetes aloja al menos un contenedor, que a su vez aloja al cliente de Bridge. El cliente de Bridge realiza consultas en tiempo real y de extracción.

Una agrupación es una conjunto lógico de reglas de red que especifican qué clústeres deben completar consultas específicas. En el contexto de la planificación de la implementación, una agrupación aloja una colección de puntos finales (dominios o direcciones IP) con el fin de equilibrar la carga. Los dominios incluyen datos de nube privada, datos relacionales, datos de archivos, etc.

Para permitir que un clúster acceda y actualice las fuentes de datos, cada grupo se asigna a un clúster. Para distribuir la carga, puede agregar varios grupos a un clúster.

## Descripción general de la implementación

![](/tableau/current/es-es/online/es-es/Img/data_connect_admin-tasks.png)

Para comenzar, ejecute un script en cada uno de sus servidores Linux. Este script configura un clúster de Kubernetes administrado por Tableau en su entorno. El clúster de Kubernetes está administrado por Tableau.

Una vez configurado Kubernetes, implementa un contenedor Docker en el clúster. Luego, Tableau implementará y administrará de forma remota el cliente de Bridge dentro del contenedor. Una vez establecida esta configuración con Tableau, podrá asignar conexiones a sus fuentes de datos de red privada.

Para obtener más información sobre la implementación de Data Connect, descargue el documento técnico [Acceder a los datos de su red privada con Tableau Cloud: prácticas recomendadas para Data Connect y Tableau Bridge](https://www.tableau.com/es-es/learn/whitepapers/tableau-bridge-data-connect-best-practices-guide).

## Conectividad de base de datos

Las consultas se administran desde el cliente de Bridge en el clúster. Los datos se transmiten directamente desde el cliente de Bridge a Tableau Cloud. Data Connect no requiere acceso a redes externas ni máquinas remotas, ni agujeros en el firewall.

![](/tableau/current/es-es/online/es-es/Img/data_connect_query_data_flow.png)

1. El cliente de Bridge establece una conexión persistente con el servicio Tableau Cloud Data Connect mediante WebSockets seguros (wss://). A continuación, el cliente espera una petición de Tableau Cloud.
2. - Para fuentes de datos con conexiones en tiempo real o conexiones virtuales, Tableau Cloud inicia una consulta al cliente de Bridge.
    - Para las fuentes de datos con conexión de extracción que utilizan programas de actualización, el cliente recibe la solicitud de programa de actualización y se comunica con Tableau Cloud utilizando una conexión segura (https://) para los archivos de fuente de datos (.tds).
3. El cliente de Bridge se conecta a los datos de redes privadas mediante las credenciales que se incluyen en la solicitud de trabajo.
4. La base de datos devuelve los resultados de la consulta.
5. El cliente de Bridge recibe la carga útil y la devuelve al servicio Data Connect.