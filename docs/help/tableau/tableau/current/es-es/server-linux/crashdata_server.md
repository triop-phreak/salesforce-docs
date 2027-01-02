---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b94b4824f741b038260afed87d6fbfff4eb00f090d7243ed9ea5721133567781
title: Informador de bloqueo de servidor
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server-linux/crashdata_server.md
canonical_url: https://help.tableau.com/current/server-linux/es-es/crashdata_server.htm
source_site: help.tableau.com
content_type: documentation
content_hash: bf285c2c48c37ff918f2db7fdde31280972be8e1bbbc40dc5b4be5be2b97bcfd
description: Understand the Server Crash Reporter that sends crash logs to Tableau for diagnosis.
---
[Saltar al contenido principal](#main-content)

# Informador de bloqueo de servidor

El administrador de Tableau Server puede habilitar una opción para permitir el envío de registros y archivos relacionados a Tableau si el servidor experimenta algún problema que provoque un bloqueo. Tableau utiliza estos archivos para identificar y resolver los problemas que ocasionan los bloqueos. De forma predeterminada, esta opción está deshabilitada, y solo debe habilitarse en organizaciones no sujetas a normativas relativas a la privacidad de datos.

**Importante:** no habilite la generación de informes de bloqueo si sus datos están sujetos a alguna normativa de privacidad.

Si Tableau Server tiene un problema que provoca un bloqueo, se generan archivos de registros y de volcado. Si la función de carga de datos de bloqueo está habilitada, estos archivos se agrupan y comprimen automáticamente en un paquete cifrado que se envía en segundo plano a la hora programada. El paquete cifrado se envía en pequeños fragmentos para limitar el impacto en el rendimiento de red. Solo se empaqueta y se carga un informe de bloqueo a la vez (no se empaqueten más informes de bloqueo hasta que se haya cargado el paquete anterior), que posteriormente se envía en el orden "primero en entrar, primero en salir". Puede programar este envío en una ventana de poco uso para reducir aún más el impacto en los usuarios.

El paquete cifrado consta de archivos y registros de volcado de memoria que incluyen lo siguiente:

- Archivos de bloqueo/volcado de memoria
- Archivos de registro de error relacionados con el bloqueo
- Archivos de manifiesto relacionados con el bloqueo

Los archivos pueden contener datos que incluyan:

- Información específica del equipo (por ejemplo, hardware, sistema operativo, dominio...).
- Una instantánea del contenido de la memoria en el momento del bloqueo, incluyendo detalles de actividad de aplicación, como información sobre conexiones de datos, acciones que ha llevado a cabo el usuario en Tableau y datos tratados en Tableau.
- Información de Tableau, incluida información que identifique al cliente.

## Otros artículos de esta sección