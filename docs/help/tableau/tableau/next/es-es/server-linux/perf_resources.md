---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 769d0859fabbbee5365d2aab6024117499e7e76ca0dd36d654c7249a750ef4cb
title: Herramientas de supervisión del rendimiento
collection: tableau
version: next
locale: es-es
portal_url: https://docs.salesforce.com/tableau/next/es-es/server-linux/perf_resources.md
canonical_url: https://help.tableau.com/v0.0/server-linux/es-es/perf_resources.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5104a25a3f98f8bf21f8ef16036aaa4ad8508807ba882c880e1e3767b90f8615
description: Overview of external tools for monitoring and tuning Tableau Server performance.
---
[Saltar al contenido principal](#main-content)

# Herramientas de supervisión del rendimiento

En este tema se describen los recursos externos que puede usar para controlar y ajustar el rendimiento.

Tableau Server incluye varias herramientas que puede usar para monitorizar el rendimiento y la salud del servidor. Para obtener más información sobre estas herramientas, consulte [Información general de supervisión del rendimiento](https://help.tableau.com/v0.0/server-linux/es-es/perf_monitor.htm).

**Exención de responsabilidad**: en este tema se incluye información sobre productos de terceros y admitidos por la comunidad. Tenga en cuenta que, aunque hacemos todo lo posible por que las referencias al contenido de terceros y de la comunidad sean precisas, es posible que la información que proporcionamos aquí cambie sin previo aviso. Para obtener la información más actualizada, consulte la documentación de los productos indicados. Para obtener más información sobre las herramientas admitidas por la comunidad, consulte [Support levels for IT and developer tools](https://www.tableau.com/es-es/support-levels-it-and-developer-tools) (Niveles de soporte en herramientas para desarrolladores y TI).

- [TabJolt](https://github.com/tableau/tabjolt). Una herramienta de prueba de carga y rendimiento que puede usar para comprender el escalado Tableau Server teniendo en cuenta sus cargas de trabajo y su entorno, así como para definir sus necesidades de escalabilidad y capacidad. Estos son algunos casos de uso clave para usar TabJolt:
    
    - Para establecer una referencia para el rendimiento del servidor y probar implementaciones antes de pasarlas a entornos de producción.
    - En una nueva instancia de Tableau Server, para comprender cómo se escala el nuevo servidor en su entorno, específicamente, para su hardware y sus cargas de trabajo.
    - Antes de actualizar, para comprender cómo se escalará la nueva versión en su entorno.
    - Para detectar la mejor configuración de la implementación del servidor teniendo en cuenta su hardware, sus cargas de trabajo y sus entornos.
- [Replayer](https://community.tableau.com/s/question/0D54T00000CWd7cSAD/replayer). Una herramienta que puede reproducir tráfico de usuario real basado en registros desde un Tableau Server por medio de cualquier otro servidor o configuración. Reproduce sesiones de uno o varios usuarios de Tableau Server. Replay se puede usar con varios fines, entre otros:
    
    - Reproducir sesiones específicas de Tableau Server y filtrar la sesión por tiempo de inicio o identificador de solicitud.
    - Simular condiciones de carga para probar cómo escalar y equilibrar sus instalaciones de Tableau Server.
    - Realizar pruebas de regresión ejecutando y comparando situaciones de usuario de principio a fin en las actualizaciones de Tableau Server.
    - Capturar e informar de las excepciones HTTP que se producen en una sesión de usuario único.
    - Reproducir un defecto para agilizar su solución y verificar que se ha arreglado.
- [Scout](https://community.tableau.com/s/question/0D54T00000G54CP/getting-started-scout). Una herramienta de exploración que captura métricas de rendimiento en cualquier libro de trabajo tanto en Tableau Desktop como en Tableau Server. Scout sirve para varias cosas, por ejemplo:
    
    - Buscar libros de trabajo lentos en el servidor.
    - Validar mejoras o regresiones de rendimiento después de hacer cambios en la topología o la configuración del servidor.
    - Comprobar si los libros de trabajo y dashboards se cargan correctamente después de actualizar al nuevo Tableau Server.
    - Comprobar si los libros de trabajo siguen funcionando bien después de hacer cambios en las fuentes de datos.
- [Sitescope](https://software.microfocus.com/es-es/products/sitescope-application-monitoring/overview). Una herramienta de supervisión de aplicaciones sin agentes.
- [Zabbix](http://www.zabbix.com/). Una herramienta de supervisión en tiempo real de código abierto.
- [Splunk](http://www.splunk.com/). Una herramienta para supervisar y analizar datos de máquinas, incluidos registros.
- [Graylog](https://www.graylog.org/). Una herramienta de gestión de registros de código abierto.