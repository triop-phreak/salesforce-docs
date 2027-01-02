---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8b2e4beac30766fac9e4a036a7f03512fdb7859c472fa3a48e40fdfb05a4ee6d
title: Establezca la zona horaria del sitio para las extracciones
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server-linux/tz_for_extracts.md
canonical_url: https://help.tableau.com/current/server-linux/es-es/tz_for_extracts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 34fd55d6d848e2bfa02f89b62f971976e4f7165c13a3f938e19b8bc83512e736
description: Set the site time zone for extract-based data sources on Tableau Cloud.
products:
  - Tableau Cloud
  - Tableau Server
---
[Saltar al contenido principal](#main-content)

# Establezca la zona horaria del sitio para las extracciones

La zona horaria predeterminada para las fuentes de datos basadas en extracciones en un sitio es la hora universal coordinada (UTC). de servidores del sitio pueden establecer una zona horaria diferente.

Para establecer la zona horaria del sitio para las extracciones:

1. Inicie sesión en Tableau como administrador.
2. En el sitio que desea usar, haga clic en `Settings`.
3. En la sección `Site Time Zone for Extracts`, seleccione una zona horaria y, a continuación, haga clic en `Save`.

En los campos calculados, funciones como NOW() o TODAY() dependen de la zona horaria. Para obtener más información sobre las extracciones, consulte [Extraer los datos](https://help.tableau.com/current/pro/desktop/es-es/extracting_data.htm) en la ayuda de Tableau Desktop.

La configuración de zona horaria, además de utilizarse para fuentes de datos basadas en extracciones, también afecta a las extracciones internas. Por ejemplo, cuando Tableau se conecta a fuentes de datos basadas en archivos, como archivos de texto, crea automáticamente una extracción de forma interna. De manera similar, esto sucede cuando Tableau usa una extracción interna para integrar datos de diferentes fuentes.

La configuración de la zona horaria también afecta a la forma en que se representan los subtítulos del filtro de fecha relativa.

**Nota:** Al ver un libro de trabajo en un navegador, los subtítulos de filtro de fecha relativa (por ejemplo, “Últimos 7 días”) se muestran con su zona horaria local. Sin embargo, los archivos exportados (Descargar > Imagen o Descargar > PDF) se representan en el pod de Tableau Cloud, que utiliza la zona horaria del pod. Esto puede hacer que el subtítulo de filtro exportado difiera de la vista de su navegador hasta en un día. Esto solo afecta al texto del subtítulo y los datos subyacentes siguen siendo precisos. Para mantener los subtítulos coherentes en el navegador y las vistas exportadas, utilice un filtro **Rango de fechas** con fechas de inicio y finalización fijas en su lugar.