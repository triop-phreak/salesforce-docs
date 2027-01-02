---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b511581b5668c04886d4d5e4f03997ba10fcede3ca7b4ea12eea852099fb51bc
title: Seguridad de Data Connect
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/online/data_connect_security.md
canonical_url: https://help.tableau.com/current/online/es-es/data_connect_security.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b3c52758b6abc3d7f9bb7705d8569e62a7094b61e351ce89d594b12b4048d2b3
description: Understand Data Connect security architecture, layers, and authentication.
products:
  - Tableau Cloud
---
[Saltar al contenido principal](#main-content)

# Seguridad de Data Connect

A partir de septiembre de 2025, Tableau Data Connect ya no está disponible para nuevas implementaciones. Recomendamos que los clientes existentes migren su implementación de Data Connect a [Conexión privada](https://help.tableau.com/current/online/es-es/private_connect_migrate_from_bridge.htm) o [Tableau Bridge](https://help.tableau.com/current/online/es-es/data_fresh_sync_section.htm). Data Connect se retirará en el futuro.

Data Connect opera como un modelo de responsabilidad compartida. Con este modelo, usted proporciona los recursos informáticos físicos o virtuales, y Tableau aloja y administra el clúster Kubernetes de Data Connect en esos recursos. Tableau reduce la sobrecarga administrativa al administrar, supervisar y mantener de forma remota el clúster de Kubernetes. Gracias a la capacidad de realizar acciones correctivas para ofrecer una disponibilidad continua, Tableau elimina la necesidad de supervisar el tráfico y el estado de la conexión. Además, para reducir la latencia y la congestión de la red, Data Connect le permite seleccionar el centro de datos y las ubicaciones y entornos de borde que más se adaptan a sus requisitos de rendimiento. En este modelo, Tableau es responsable de operar el servicio Data Connect de forma segura y usted es responsable de administrar la infraestructura y las capas de red.

![Varios componentes del entorno de Data Connect y la responsabilidad de administrar esos componentes.](/tableau/current/es-es/online/es-es/Img/data_connect-security_894x611.png)

## Diseños de seguridad

Data Connect aplica los siguientes diseños de seguridad:

- El servicio Data Connect es un servicio de plano de control y no tiene acceso a sus datos. El componente subyacente del servicio Data Connect es Tableau Bridge.
- Para facilitar la transferencia segura de datos, Data Connect utiliza Tableau Bridge, que aprovecha los sockets web seguros para establecer conexiones persistentes con Tableau Cloud.
- El servicio Data Connect no interactúa con las credenciales de la base de datos ni con el acceso a la base de datos. Las credenciales de la base de datos se almacenan de forma segura en Tableau Cloud y se transmiten al cliente de Tableau Bridge seleccionado para realizar la actualización.
- Toda comunicación se inicia desde detrás de su firewall y, por lo tanto, no requiere reglas de firewall entrantes explícitas adicionales para administrar las excepciones.

Entre otras operaciones, el cliente de Bridge es responsable de acceder a sus datos y establecer conexiones web socket seguras con Tableau Cloud. Consulte [Seguridad de Bridge](https://help.tableau.com/current/online/es-es/to_bridge_security.htm).

## Arquitectura

![](/tableau/current/es-es/online/es-es/Img/data_connect_setup_579x566.png)

1. Tableau Cloud se comunica con el servicio de orquestación de Kubernetes para implementar, supervisar y administrar la orquestación de Kubernetes.
2. Cuando inicializa Data Connect, se establece una conexión segura con el servicio del proveedor de orquestación a través del puerto 443.
3. Una vez configurado el servicio, un clúster de Kubernetes implementa uno o más contenedores con uno o más clientes Bridge. Estos clientes de Bridge serán responsables de ejecutar las cargas de trabajo de Tableau.
4. Los usuarios de Tableau Cloud inician sesión en Tableau Cloud para interactuar con el servicio de Data Connect.
5. Durante la configuración, los clientes de Bridge inicializan una conexión con Tableau Cloud mediante HTTPS. Tras la conexión, los clientes de Bridge inician una comunicación bidireccional segura con su entorno de Tableau Cloud mediante una conexión WebSocket (wss://).
6. Las consultas iniciadas desde Tableau Cloud se ejecutan en su base de datos para respaldar el análisis del usuario final.

## Capas de seguridad

La solución Data Connect tiene tres capas. La _aplicación_ instalada en su infraestructura, la _orquestación_ que se utiliza para implementar y administrar aplicaciones y la _infraestructura_ de la red y el hardware de soporte.

- Capa de aplicación: autenticación de base de datos, envío de datos a Tableau Cloud y consideraciones de red, consulte [Seguridad de Bridge](https://help.tableau.com/current/online/es-es/to_bridge_security.htm).
- Capa de orquestación: consulte la sección, [Orquestación de contenedores](#orchestration), más abajo.
- Capa de infraestructura: en el modelo de responsabilidad compartida de Data Connect, la seguridad de la propia infraestructura será su responsabilidad. Los detalles de seguridad sobre cómo la capa de orquestación de Data Connect interactúa con su infraestructura se cubren en las secciones siguientes.

## Configuración del servicio

Durante la configuración de Data Connect, usted será responsable de configurar e iniciar el servicio desde dentro de su red. Este proceso proporciona el nivel correcto de acceso y especifica qué nodos de acceso a datos integrar con su sitio de Tableau Cloud. Para obtener detalles que describan la configuración del servicio para Data Connect, consulte [Paso 1: Configurar su clúster](https://help.tableau.com/current/online/es-es/data_connect_setup.htm#setup-cluster).

Al inicializar la solución Data Connect, ocurre lo siguiente:

- Se valida el estado del nodo de Data Connect.
- Se establece una conexión segura con el servicio del proveedor de orquestación a través del puerto 443.
- El software de operaciones de Kubernetes se descarga e instala en el equipo. Este software permite a Tableau implementar y administrar Data Connect de forma remota.
- La información del nodo Data Connect se consulta a través de la conexión segura para mantener el estado del servicio.

Sus datos nunca se transfieren a través de la conexión de orquestación.

## Comunicaicón de Tableau Cloud

Toda comunicación desde su infraestructura a Tableau Cloud se inicia desde detrás de su firewall. No es necesario gestionar excepciones adicionales.

Para obtener más información sobre la comunicación de Data Connect y las configuraciones de su infraestructura, consulte [Especificaciones de red](https://help.tableau.com/current/online/es-es/data_connect_get_started.htm#Networki).

## Autenticación de Tableau Cloud

Data Connect crea tokens de autenticación que se usan para proteger la conexión de Tableau Bridge a Tableau Cloud. Estos tokens son específicos del sitio y los utiliza el grupo de clientes de Bridge con el que están asociados. Los tokens se almacenan en [Kubernetes Secrets](http://kubernetes.io/docs/concepts/configuration/secret/) en el clúster, que es administrado por Data Connect. Los clientes de Bridge que se implementan en ese clúster acceden a estos tokens para iniciar sesión en Tableau Cloud, pero los tokens no se almacenan en los clientes.

Para que el servicio Data Connect funcione sin problemas, los administradores de sitio de todos los sitios que utilizan Data Connect deben actualizar el token de su agrupación cada 90 días en Tableau Cloud. Si los tokens no se actualizan, los clientes de Bridge de ese grupo no podrán autenticarse en el sitio de Tableau Cloud y los trabajos que utilicen esa agrupación fallarán.

## Autenticación de base de datos

Puede encontrar más detalles sobre la autenticación en [Seguridad de Bridge](https://help.tableau.com/current/online/es-es/to_bridge_security.htm).

En el contexto de la autenticación de la base de datos, es importante comprender que Data Connect solo admite programas de actualización de Bridge y no admite programas heredados de Bridge.

## Orquestación de contenedores

La capa de orquestación es exclusivamente una capa de control y no tiene acceso a la capa de datos y, por lo tanto, no interactúa con los datos del cliente. El único aspecto de Data Connect que interactúa con la capa de datos es la aplicación instalada en su infraestructura. Esta aplicación es el cliente de Bridge.

## Preguntas frecuentes sobre seguridad

### ¿Qué código se suministra a los contenedores?

Además del software necesario para las operaciones de Kubernetes (kops), se implementa Tableau Bridge para Linux para contenedores. Debe aprovisionar los controladores de base de datos cuando cree la imagen base.

### ¿Cómo puedo gestionar las vulnerabilidades detectadas en el software implementado por Data Connect?

Usted suministra todo el software implementado por Data Connect a través de la imagen base. Para cambiar el software implementado, debe proporcionar una nueva imagen base. Luego, la imagen se implementará en todos los nodos de Data Connect en ese grupo.

### ¿Qué nivel de acceso informático requiere Data Connect?

Data Connect requiere acceso de nivel administrativo a su infraestructura. Este acceso permite a Tableau actualizar y mantener el servicio.