---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f8c291b01a4aa12c0da96e4c2429f541552bb1ea027fd4fea15fb6da3967cb55
title: Establezca la zona horaria del sitio para las extracciones
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/online/tz_for_extracts.md
canonical_url: https://help.tableau.com/current/online/es-es/tz_for_extracts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 42b91a4f78d51175c88037ebf0f57315c0ed8d92f14da83e070f11c2aeaf24f3
description: Set the site time zone for extract-based data sources on Tableau Cloud.
products:
  - Tableau Cloud
  - Tableau Server
---
[Saltar al contenido principal](#main-content)

# Cambiar la configuración de hora

Hay configuraciones doblemente relacionadas con la hora que puede realizar al trabajar con Tableau Cloud.

## Establezca la zona horaria del sitio para las extracciones

La zona horaria predeterminada para las fuentes de datos basadas en extracciones en un sitio es la hora universal coordinada (UTC). Los administradores pueden establecer una zona horaria diferente.

Para establecer la zona horaria del sitio para las extracciones:

1. Inicie sesión en Tableau como administrador.
2. En el sitio que desea usar, haga clic en `Settings`.
3. En la sección `Site Time Zone for Extracts`, seleccione una zona horaria y, a continuación, haga clic en `Save`.

En los campos calculados, funciones como NOW() o TODAY() dependen de la zona horaria. Para obtener más información sobre las extracciones, consulte [Extraer los datos](https://help.tableau.com/current/pro/desktop/es-es/extracting_data.htm) en la ayuda de Tableau Desktop.

La configuración de zona horaria, además de utilizarse para fuentes de datos basadas en extracciones, también afecta a las extracciones internas. Por ejemplo, cuando Tableau se conecta a fuentes de datos basadas en archivos, como archivos de texto, crea automáticamente una extracción de forma interna. De manera similar, esto sucede cuando Tableau usa una extracción interna para integrar datos de diferentes fuentes.

La configuración de la zona horaria también afecta a la forma en que se representan los subtítulos del filtro de fecha relativa.

**Nota:** Al ver un libro de trabajo en un navegador, los subtítulos de filtro de fecha relativa (por ejemplo, “Últimos 7 días”) se muestran con su zona horaria local. Sin embargo, los archivos exportados (Descargar > Imagen o Descargar > PDF) se representan en el pod de Tableau Cloud, que utiliza la zona horaria del pod. Esto puede hacer que el subtítulo de filtro exportado difiera de la vista de su navegador hasta en un día. Esto solo afecta al texto del subtítulo y los datos subyacentes siguen siendo precisos. Para mantener los subtítulos coherentes en el navegador y las vistas exportadas, utilice un filtro **Rango de fechas** con fechas de inicio y finalización fijas en su lugar.

## Sincronice el reloj de su equipo con UTC

Las marcas de tiempo que se muestran en su sitio de Tableau Cloud están en la hora universal coordinada (UTC) del pod en el que está implementado su sitio. Para asegurarse de que la hora de su equipo coincida con la hora utilizada por su sitio, puede sincronizar el reloj del sistema de su equipo con UTC utilizando una de las siguientes sugerencias:

- Si su equipo está implementado en Amazon Web Services (AWS), puede sincronizar el reloj del sistema de su equipo utilizando fuentes de Network Time Protocol (NTP) como se describe en la publicación de blog [Keeping Time With Amazon Time Sync Service](https://aws.amazon.com/blogs/aws/keeping-time-with-amazon-time-sync-service/) en el sitio web de AWS.
- Si su equipo está implementado fuera de AWS, puede sincronizar el reloj del sistema de su equipo usando uno de los servidores de tiempo del Instituto Nacional de Estándares y Tecnología (NIST) como se describe en [Configurar el reloj de su equipo a través de Internet usando las herramientas integradas en su sitema operativo](https://www.nist.gov/pml/time-and-frequency-division/time-distribution/internet-time-service-its) en la página del sitio web del NIST.