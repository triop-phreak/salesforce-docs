---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 306f274a88618c91527b718817b1b56ec52965e66dd4651bb499c926f77d793a
title: Ampliación de Tableau Server en AWS
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server-linux/ts_aws_scaling.md
canonical_url: https://help.tableau.com/current/server-linux/es-es/ts_aws_scaling.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 74a2a0aec22c6f144d2f415b82135ec26bcb57f100cce0cba8ca78ef58317ee8
description: Se siguen admitiendo implementaciones en nubes públicas, pero el contenido para implementaciones de nubes públicas de terceros ya no se actualiza
---
[Saltar al contenido principal](#main-content)

# Ampliación de Tableau Server en AWS

## Este es contenido archivado

Se siguen admitiendo implementaciones en nubes públicas, pero el contenido para implementaciones de nubes públicas de terceros ya no se actualiza.

Para obtener el contenido de implementación más reciente de Tableau Server, consulte la sección [Implementación](https://help.tableau.com/current/server-linux/es-es/install.htm) de la ayuda de Tableau Server.

Para aquellos clientes que tengan acceso, recomendamos Tableau Cloud. Para obtener más detalles, consulte:

- [Guía de migración manual de Tableau Cloud](https://help.tableau.com/current/guides/migration/es-es/emg_intro.htm)
- [Prueba de Tableau Cloud para administradores](https://help.tableau.com/current/server-linux/es-es/install.htm)
- [Tableau Cloud: Primeros pasos para administradores](https://www.tableau.com/es-es/learn/get-started/online-admin)

## Introducción

Tableau Server está diseñado para ampliarse verticalmente con más núcleos de microprocesador y memoria, y horizontalmente al añadir servidores. Esta arquitectura le permite sacar el máximo beneficio del uso de los recursos informáticos mientras le ofrece la capacidad para ampliar de forma masiva.

Para integrar redundancia, necesita añadir servidores adicionales que alojen copias del repositorio, el almacén de archivos y otros procesos. En este escenario, debe aislar el servidor inicial en su propio nodo, y lo mejor es que ejecute la menor cantidad de procesos de servidor que sea posible.

**Nota:** Aunque puede separar una licencia de ocho núcleos en dos máquinas de cuatro núcleos, recomendamos que amplíe solo en incrementos de máquinas de ocho núcleos.

## Equilibrado de carga

En AWS, el equilibrado de carga elástica (ELB: Elastic Load Balancing, en inglés) distribuye automáticamente el tráfico de la aplicación entrante en varias instancias de Amazon EC2 en la nube. Le permite lograr mayores niveles de tolerancia de fallos en sus aplicaciones y ofrece sin problemas la cantidad necesaria de capacidad de equilibrado de carga para distribuir el tráfico de la aplicación.

Puede utilizar el ELB para distribuir solicitudes en varias puertas de enlace en un clúster de Tableau Server. En la siguiente figura, los tres nodos tienen puertas de enlace, que se usan para enrutar las solicitudes a los procesos de servidor disponibles. A diferencia del proceso del repositorio, no hay ningún proceso de puerta de enlace pasivo o en espera; todas las puertas de enlace están activas. Cuando añade un equilibrador de carga a un clúster de Tableau Server, la URL a la que acceden los usuarios de Tableau Server pertenece al equilibrador de carga, no al Tableau Server inicial.

![Un diagrama de flujo que ilustra la arquitectura de equilibrio de carga en tres servidores de Tableau.](/tableau/current/es-es/server-linux/es-es/Img/ts_aws_elb.png)

## Alta disponibilidad

Ahora que ha proporcionado redundancia para el almacén de archivos, el repositorio y la puerta de enlace mediante la adición de más nodos, también puede integrar redundancia para el Tableau Server inicial. Puede realizar esto creando una copia de seguridad del Tableau Server inicial. Aunque el servidor de copia de seguridad se debe licenciar durante la instalación, no cuenta como uno de los tres entornos permisibles de acuerdo con el acuerdo de licencia de usuario final (EULA) de Tableau.

Para realizar la configuración con el fin de obtener una alta disponibilidad, necesita ejecutar un clúster de conmutación por error. Si realiza la configuración para obtener una alta disponibilidad, es posible que el Tableau Server inicial ejecute pocos procesos de Tableau Server, o ninguno. Para obtener más información, consulte [Alta disponibilidad](https://help.tableau.com/current/server/es-es/distrib_ha.htm) en la ayuda de Tableau Server.