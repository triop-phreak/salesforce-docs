---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a752c8b6e71d7a4328d0e55fe89c7c18fbd427dfb56a0b9a3b72488baa1a78aa
title: Implementar automáticamente Tableau Server en el Alibaba Cloud en un entorno distribuido
collection: tableau
version: next
locale: es-es
portal_url: https://docs.salesforce.com/tableau/next/es-es/server-linux/ts_alibaba_multiple_server.md
canonical_url: https://help.tableau.com/v0.0/server-linux/es-es/ts_alibaba_multiple_server.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2a6e228a362472a21b284407dc521f465e2ce747a4418823ac24b4e886860adf
description: Se siguen admitiendo implementaciones en nubes públicas, pero el contenido para implementaciones de nubes públicas de terceros ya no se actualiza
---
[Saltar al contenido principal](#main-content)

# Implementar automáticamente Tableau Server en el Alibaba Cloud en un entorno distribuido

## Este es contenido archivado

Se siguen admitiendo implementaciones en nubes públicas, pero el contenido para implementaciones de nubes públicas de terceros ya no se actualiza.

Para obtener el contenido de implementación más reciente de Tableau Server, consulte la sección [Implementación](https://help.tableau.com/current/server-linux/es-es/install.htm) de la ayuda de Tableau Server.

Para aquellos clientes que tengan acceso, recomendamos Tableau Cloud. Para obtener más detalles, consulte:

- [Guía de migración manual de Tableau Cloud](https://help.tableau.com/current/guides/migration/es-es/emg_intro.htm)
- [Prueba de Tableau Cloud para administradores](https://help.tableau.com/current/server-linux/es-es/install.htm)
- [Tableau Cloud: Primeros pasos para administradores](https://www.tableau.com/es-es/learn/get-started/online-admin)

## Introducción

Puede ejecutar Tableau Server en dos máquinas virtuales en un entorno distribuido, también conocido como clúster. Sin embargo, si desea ejecutar Tableau Server en un entorno distribuido de alta disponibilidad (HA), debe iniciar tres o más instancias de la consola de Alibaba Cloud Elastic Compute Service (ECS) del mismo tipo y capacidad, y configurarlos como nodos adicionales. Este escenario supone que tiene tres instancias de ECS con Tableau Server instalado en cada una. Una instancia está configurada como el nodo inicial y las otras dos como nodos adicionales.

Use los pasos siguientes para instalar e implementar Tableau Server en un clúster de tres instancias de ECS en una configuración de alta disponibilidad y capacidad de ampliación.

## Paso 1: Crear una Virtual Private Cloud (VPC) de Alibaba

Debe tener una Virtual Private Cloud (VPC) de Alibaba con una subred privada y otra pública en tres zonas distintas. Para obtener más información sobre cómo planear y crear una red VPC en modo personalizado con subredes personalizadas, consulte [Planificar y diseñar VPC](https://www.alibabacloud.com/help/doc-detail/54095.htm) en el sitio web de Alibaba.

![Arquitectura multizona con subredes públicas y privadas en cada zona.](/tableau/next/es-es/server-linux/es-es/Img/ts_alibaba_three_zone.png)

## Paso 2: implementar tres instancias de ECS

Implemente tres instancias de ECS del mismo tipo y capacidad en la subred privada, y distribuya los nodos entre las zonas disponibles. Seleccione instancias que cumplan los [requisitos del sistema](https://help.tableau.com/v0.0/server-linux/es-es/ts_alibaba_virtual_machine_selection.htm) para Tableau Server. Instalará Tableau Server en cada una de las instancias de ECS y usará un nodo como el servidor inicial y los otros dos nodos como servidores adicionales.

Para obtener más información sobre la instalación de Tableau Server en un entorno distribuido de Linux, consulte [Instalaciones distribuidas y de alta disponibilidad de Tableau Server](https://help.tableau.com/v0.0/server-linux/es-es/distrib_ha.htm) e [Instalar y configurar nodos adicionales](https://help.tableau.com/v0.0/server-linux/es-es/install_additional_nodes.htm).

![Un diagrama de red que ilumina la arquitectura de implementación de un Tableau Server en Alibaba Cloud.](/tableau/next/es-es/server-linux/es-es/Img/ts_alibaba_three_zone_primary_worker.png)

## Paso 3: Crear un equilibrador de carga de servidor de Alibaba para el clúster de Tableau Server

Lea [Implement high availability by using Server Load Balancer](https://www.alibabacloud.com/help/doc-detail/59331.html) (Implementar alta disponibilidad mediante un equilibrador de carga de servidor) en el sitio web de Alibaba y siga los pasos para iniciar el equilibrador de carga en la Virtual Private Cloud (VPC) de Alibaba.

1. Cree e inicie un equilibrador de carga público accesible desde Internet. Siga los pasos de [Implementación de alta disponibilidad mediante un equilibrador de carga de servidor](https://www.alibabacloud.com/help/doc-detail/59331.htm) en el sitio web de Alibaba.
2. Asegúrese de que el grupo de seguridad ECS esté configurado para permitir el acceso a través del puerto 80 o 443 únicamente, con el origen limitado a hosts o rangos de hosts que tendrán acceso a Tableau Server. Para obtener más información sobre los grupos de seguridad ECS, consulte [Cases for configuring ECS security groups](https://www.alibabacloud.com/help/doc-detail/65408.html) (Casos de configuración de grupos de seguridad ECS) en el sitio web de Alibaba.
3. Especifique la ruta de ping como /.
4. Seleccione las instancias de Tableau Server y siga las instrucciones de [Achieve cross-region load balancing through Global Traffic Manager](https://www.alibabacloud.com/help/doc-detail/85980.html) (Lograr equilibrio de carga entre regiones mediante Global Traffic Manager) en el sitio web de Alibaba, de modo que el equilibrador de carga pueda equilibrar el tráfico entre instancias en varias zonas.
5. Actualice Tableau Server para usar el equilibrador de carga. Para obtener más información, consulte [Añadir un equilibrador de carga](https://help.tableau.com/v0.0/server-linux/es-es/distrib_lb.htm) en la ayuda de Tableau Server.