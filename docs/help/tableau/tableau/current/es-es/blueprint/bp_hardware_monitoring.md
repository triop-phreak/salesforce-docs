---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e8fc199167283bf89cdd3c756a186dbb7a3027d5b2aeb3c3be5608ffbea12a41
title: Supervisión del hardware
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/blueprint/bp_hardware_monitoring.md
canonical_url: https://help.tableau.com/current/blueprint/es-es/bp_hardware_monitoring.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 08dacb94c45f299c78d2790afacc5051dd7d762a55233f93f7bbc31ea66eb26c
description: Blueprint guidance on routinely monitoring the hardware underlying Tableau Server for capacity and reliability.
---
[Saltar al contenido principal](#main-content)

# Supervisión del hardware

> [!TIP]
> 
> Este contenido es parte de Tableau Blueprint, un marco de madurez que le permite ampliar y mejorar la forma en que su organización utiliza los datos para generar impacto. Para comenzar su recorrido, complete nuestra [evaluación](https://www.tableau.com/es-es/learn/webinars/tableaus-blueprint-self-assessment).

Cualquier aplicación es tan confiable y eficiente como el hardware en el que se ejecuta. Es importante supervisar periódicamente la infraestructura subyacente de la implementación de Tableau Server. De esta manera, podrá identificar las limitaciones de capacidad a fin de prevenir una sobrecarga del sistema, independientemente de si se trata de servidores físicos o máquinas virtuales, en las instalaciones físicas o en la nube. Los administradores de sistemas deben supervisar la CPU, el uso de la memoria, las entradas y salidas del almacenamiento, el espacio de almacenamiento y el uso del ancho de banda de la red.

## Tableau Server

A partir de la versión 2019.3 e incluida con la licencia de [Tableau Advanced Management](https://help.tableau.com/current/server/es-es/itm_intro.htm), [Tableau Resource Monitoring Tool](https://help.tableau.com/v0.0/server/es-es/rmt-intro.htm) proporciona una visión integral del estado de Tableau Server con una interfaz de usuario web para todas sus funcionalidades. [Tableau Resource Monitoring Tool Agent](https://help.tableau.com/current/server/es-es/rmt-concepts.htm#agent-service) se ejecuta en cada uno de los nodos del clúster de Tableau. De esta manera, permite controlar los datos del uso, el rendimiento y las actividades del hardware recopilados por el [servidor maestro de Tableau Resource Monitoring Tool](https://help.tableau.com/current/server/es-es/rmt-concepts.htm#master-service). Para el procesador, la memoria, la cola de disco y la red se toman muestras con WMI varias veces por segundo para generar promedios. Si el entorno deja de funcionar, se registra como un evento crítico y se supervisa con un intervalo de sondeo de 15 segundos de forma predeterminada. Además, se sigue una regla de tres instancias. Si se encuentra en un estado sin conexión o no responde en 30 segundos, durante tres intervalos de sondeo consecutivos, se crea un incidente crítico. Para obtener más información, consulte [Rendimiento](https://help.tableau.com/current/server/es-es/rmt-charts.htm#performance) y [Entorno caído](https://help.tableau.com/current/server/es-es/rmt-incidents-environment-down.htm).

![Descripción general de los entornos de Tableau Resource Monitoring Tool.](/tableau/current/es-es/blueprint/es-es/Img/rmt-charts-environment-overview-performance.png)

PRÁCTICA RECOMENDADA:

Para mantener suficiente espacio libre y reducir la probabilidad de que ocurran problemas de contención de recursos, calcule los siguientes valores según las especificaciones del hardware y configure los [umbrales de incidentes de hardware](https://help.tableau.com/current/server/es-es/rmt-incidents-hardware.htm) en Tableau Resource Monitoring Tool de la siguiente manera:

- CPU mayor que un 80 % durante 5 minutos
- Menos del 25 % de memoria disponible
- Menos del 20 % del disco disponible

Según el enfoque de supervisión de la empresa, puede realizar el control del hardware con un servicio de supervisión empresarial basado en un agente o con [PerfMon](https://help.tableau.com/current/server/es-es/perf_collect_perfmon.htm) en Windows ([libros de trabajo de muestra](https://help.tableau.com/current/server/es-es/perf_analyze_sample_workbook.htm)). Los administradores de Linux usarán las herramientas sysstat o vmstat a fin de recopilar datos para analizarlos en un libro de trabajo similar a la versión de Windows. Si realiza la implementación en una plataforma virtual, como VMware, HyperV o Citrix, o en la nube pública, incluidos [AWS](https://docs.aws.amazon.com/es_es/AWSEC2/latest/UserGuide/monitoring_ec2.html) (CloudWatch), [Microsoft Azure](https://docs.microsoft.com/es-es/azure/virtual-machines/windows/monitor) (Azure Portal), y [Google Cloud Platform](https://cloud.google.com/products/management/) (Google Stackdriver), estas plataformas tienen sus propias utilidades para supervisar el estado de las máquinas virtuales. Por lo general, poseen la capacidad de supervisar la infraestructura de manera automática y enviar alertas cuando se exceden los umbrales predefinidos de uso entre un 75 % y un 85 %.

Como alternativa, [TabMon](https://github.com/tableau/TabMon) es una herramienta de supervisión de clústeres de Tableau Server de código abierto disponible gratuitamente. Esta proporciona resultados estructurados que puede analizar con Tableau Desktop. Para obtener más información, mire [A Tour of the TabMon Sample Workbook](https://www.youtube.com/watch?v=62fZ3py0ZDA) (Recorrido por el libro de trabajo de muestra de TabMon). En este video, se explica cómo supervisar en el nivel de los procesos de Tableau Server la CPU, el uso de la memoria, las E/S de almacenamiento, el espacio de almacenamiento y el ancho de banda de la red. Con esta información podrá comprender cuándo es necesario adaptar Tableau Server. En el archivo TabMon.config, debe configurar la supervisión cada 300 segundos y mantener los datos durante intervalos de 30 días para administrar el tamaño de la base de datos.

## Tableau Cloud

Uno de los beneficios de Tableau Cloud es que está administrado y optimizado por Tableau, dado que es una plataforma de análisis SaaS. Si se conecta a datos locales, se debe supervisar la actividad y disponibilidad de Tableau Bridge. Como administrador de sitio, puede supervisar el cliente de Tableau Bridge de diferentes maneras:

- [Supervisar el tráfico a fuentes de datos](https://help.tableau.com/current/online/es-es/adminview_bridge_datasources.htm) con conexiones en tiempo real mediante la vista administrativa incorporada
- [Supervisar el estado del cliente en la página de configuración del sitio](https://help.tableau.com/current/online/es-es/to_enable_bridge_live_connections.htm#understand-client-status)
- [Supervisar el rendimiento de las extracciones de Tableau Bridge](https://help.tableau.com/current/online/es-es/adminview_bridge_extract.htm) mediante la vista administrativa incorporada
- Configurar propietarios de las fuentes de datos para las notificaciones de las actualizaciones de extracción

Es necesario tener en cuenta que los propietarios de fuentes de datos son los usuarios que reciben correos electrónicos cuando se producen errores relacionados con las fuentes de datos. Esto resulta especialmente relevante en el modelo administrado de forma centralizada. Los propietarios de los clientes de Tableau Bridge son los administradores de sitio y, a menudo, es necesario interactuar con ellos cuando se producen errores que se deben resolver. No se notifica automáticamente a los propietarios de las fuentes de datos que no son propietarios del cliente de Tableau Bridge. Por eso, suelen configurar envíos de correos electrónicos automáticos a los administradores de sitio a fin de informarles sobre los problemas.

Como publicador de una fuente de datos, si cree que una extracción está demorando más de lo normal, hay distintas acciones que puede realizar para solucionar el problema. Una actualización de extracción desde Tableau Bridge tiene dos etapas: tomar la extracción de forma local con Tableau Bridge y, luego, enviarla a Tableau Cloud y ponerla a disposición. Una medida eficaz para determinar la posible causa del problema es tomar la misma extracción en Tableau Desktop y comparar la duración de la extracción con el tiempo que demora Tableau Bridge en completarla. En ese caso, cualquier anomalía se puede informar a la persona de contacto de Tableau para su revisión y resolución.