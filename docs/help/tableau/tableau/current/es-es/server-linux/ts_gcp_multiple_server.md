---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8d81606e8121f0962c725dbd553026d27f883335f924c7f811bfccc59bf04c9d
title: Implementar automáticamente Tableau Server en Google Cloud Platform en un entorno distribuido
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server-linux/ts_gcp_multiple_server.md
canonical_url: https://help.tableau.com/current/server-linux/es-es/ts_gcp_multiple_server.htm
source_site: help.tableau.com
content_type: documentation
content_hash: fd5472b73b8bbf5084aa407857ba95078ed8abc94e27ef66fbef3c16f0d6bf80
description: Se siguen admitiendo implementaciones en nubes públicas, pero el contenido para implementaciones de nubes públicas de terceros ya no se actualiza
---
[Saltar al contenido principal](#main-content)

# Implementar automáticamente Tableau Server en Google Cloud Platform en un entorno distribuido

## Este es contenido archivado

Se siguen admitiendo implementaciones en nubes públicas, pero el contenido para implementaciones de nubes públicas de terceros ya no se actualiza.

Para obtener el contenido de implementación más reciente de Tableau Server, consulte la sección [Implementación](https://help.tableau.com/current/server-linux/es-es/install.htm) de la ayuda de Tableau Server.

Para aquellos clientes que tengan acceso, recomendamos Tableau Cloud. Para obtener más detalles, consulte:

- [Guía de migración manual de Tableau Cloud](https://help.tableau.com/current/guides/migration/es-es/emg_intro.htm)
- [Prueba de Tableau Cloud para administradores](https://help.tableau.com/current/server-linux/es-es/install.htm)
- [Tableau Cloud: Primeros pasos para administradores](https://www.tableau.com/es-es/learn/get-started/online-admin)

## Introducción

Puede ejecutar Tableau Server en dos máquinas virtuales en un entorno distribuido, también conocido como clúster. Sin embargo, si desea ejecutar Tableau Server en un entorno distribuido de alta disponibilidad (HA), debe iniciar tres o más equipos virtuales (VM) de Google Compute Engine (GCE) del mismo tipo y capacidad y debe configurarlos como nodos adicionales. Para este caso se supone que dispone de tres máquinas virtuales de Google Compute Engine con Tableau Server instalado en cada instancia. Una instancia está configurada como el nodo inicial y las otras dos como nodos adicionales.

Use los pasos siguientes para instalar e implementar Tableau Server en un clúster de tres máquinas virtuales de Google Compute Engine en una configuración de alta disponibilidad y capacidad de ampliación.

## Paso 1: Crear una Virtual Private Cloud (VPC) de Google Cloud Platform

Debe tener una nube privada virtual de Google Cloud Platform con modo personalizado, con una subred privada y otra pública en tres zonas distintas. Para obtener más información sobre cómo planear y crear una red VPC en modo personalizado con subredes personalizadas, consulte [Uso de redes VPC](https://cloud.google.com/vpc/docs/using-vpc) en el sitio web de Google.

![Diagrama de tres zonas de disponibilidad.](/tableau/current/es-es/server-linux/es-es/Img/ts_gcp_three_zone.png)

## Paso 1: crear un proyecto alineado con Google Cloud Platform HIPAA

En referencia al tutorial [Configuración de un proyecto de Google Cloud alineado con HIPAA](https://cloud.google.com/solutions/setting-up-a-hipaa-aligned-project) y, usando el Cloud Healthcare Data Protection Toolkit, esta arquitectura le ayuda a crear una infraestructura basada en Google Cloud con pocos pasos al tratar la configuración como código. En el siguiente diagrama se muestra cómo la arquitectura le ayuda a cumplir las prácticas recomendadas de seguridad y cumplimiento mediante el uso de bloques de creación reutilizables: un script de configuración de Google Cloud Deployment Manager y plantillas de configuración parametrizadas.

![Diagrama de tres zonas de disponibilidad.](/tableau/current/es-es/server-linux/es-es/Img/ts_gcp_three_zone.png)

## Paso 2: Implementar tres máquinas virtuales de Google Compute Engine

Implemente tres máquinas virtuales (VM) de Google Compute Engine del mismo tipo y capacidad, en la subred privada, donde cada máquina virtual está en su propia zona. Seleccione máquinas virtuales que cumplan los [requisitos del sistema](https://help.tableau.com/current/server-linux/es-es/ts_gcp_virtual_machine_selection.htm) para Tableau Server. Instalará Tableau Server en cada una de las máquinas virtuales de Google Compute Engine y usará un nodo como el servidor inicial y los otros dos nodos como servidores adicionales.

Para obtener más información sobre la instalación de Tableau Server en un entorno distribuido de Linux, consulte [Instalaciones distribuidas y de alta disponibilidad de Tableau Server](https://help.tableau.com/current/server-linux/es-es/distrib_ha.htm) e [Instalar y configurar nodos adicionales](https://help.tableau.com/current/server-linux/es-es/install_additional_nodes.htm).

![Diagrama de arquitectura con tres zonas principales.](/tableau/current/es-es/server-linux/es-es/Img/ts_gcp_three_zone_primary_worker.png)

## Paso 3: Crear un equilibrador de carga de Google Cloud Platform para el clúster de Tableau Server

Lea [Configuración de un equilibrador de carga](https://cloud.google.com/iap/docs/load-balancer-howto) en el sitio web de Google y siga los pasos para iniciar el equilibrador de carga en la Virtual Private Cloud (VPC) de Google Cloud Platform.

1. Cree e inicie un equilibrador de carga que se conecte a Internet o un equilibrador de carga de acceso interno:
    
    - Para iniciar un equilibrador de carga que se conecte a Internet, siga los pasos en [Configuración del equilibrador de carga HTTP(S)](https://cloud.google.com/compute/docs/load-balancing/http/) en el sitio web de Google y seleccione las dos subredes públicas. Asegúrate de configurar el equilibrador de carga con SSL, según se explica en [Certificados SSL](https://cloud.google.com/compute/docs/load-balancing/http/ssl-certificates) en el sitio web de Google.
    - Para iniciar un equilibrador de carga de acceso interno, siga los pasos en [Configuración del equilibrador de carga interno](https://cloud.google.com/compute/docs/load-balancing/internal/) en el sitio web de Google y seleccione las dos subredes privadas.
2. Asegúrese de que las reglas del firewall de red VPC estén configuradas para permitir el acceso a través del puerto 80 o 443 únicamente, con el origen limitado a hosts o rangos de hosts que tendrán acceso a Tableau Server. Para obtener más información sobre las reglas del firewall, consulte [Información general de las reglas de firewall](https://cloud.google.com/vpc/docs/firewalls) en el sitio web de Google.
3. Especifique la ruta de ping como /.
4. Seleccione las instancias de Tableau Server y siga las instrucciones en [Crear un equilibrador de carga entre regiones](https://cloud.google.com/compute/docs/load-balancing/http/cross-region-example) en el sitio web de Google, de modo que el equilibrador de carga pueda equilibrar el tráfico entre instancias en varias zonas.
5. Actualice Tableau Server para usar el equilibrador de carga. Para obtener más información, consulte [Añadir un equilibrador de carga](https://help.tableau.com/current/server-linux/es-es/distrib_lb.htm) en la ayuda de Tableau Server.