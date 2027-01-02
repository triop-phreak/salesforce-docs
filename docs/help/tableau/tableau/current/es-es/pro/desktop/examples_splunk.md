---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f9837aa4e7e2bd84abea8adef7abdd9385fe6d5f6b8bf17738dab9ff082e81e2
title: Splunk (retirado)
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/pro/desktop/examples_splunk.md
canonical_url: https://help.tableau.com/current/pro/desktop/es-es/examples_splunk.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 008acf8bebb2dbc17100502c690044409159cbbd22bf43cb3bec79a76069b9c2
description: Connect Tableau to Splunk data using the ODBC connector and set up the data source.
products:
  - Tableau Desktop
  - Tableau Prep
---
[Saltar al contenido principal](#main-content)

# Splunk (retirado)

**Nota:** El conector de Splunk se ha retirado.En lugar de este conector, le recomendamos que utilice el [conector de Splunk en Tableau Exchange](https://exchange.tableau.com/products/931 "Enlace a información sobre el conector JDBC de Dremio en Tableau Exchange").Siga las instrucciones de la página de Exchange para conectarse mediante el conector de Splunk.

**Nota:** el conector ODBC de Splunk es compatible con Splunk Enterprise 6.

No obstante, puede crear una combinación entre bases de datos entre los datos de Splunk y los datos de distintas bases de datos (o archivos), con una excepción.Después de añadir una conexión nueva a la fuente de datos de Tableau, debe hacer doble clic en la tabla del panel izquierdo para añadirla al lienzo.No puede arrastrar la tabla desde el panel izquierdo al lienzo como haría al crear una combinación entre bases de datos.Para obtener más información sobre las combinaciones entre bases de datos, consulte [Combinar datos](https://help.tableau.com/current/pro/desktop/es-es/joining_tables.htm#integration).

Nota: No se admite la creación de una combinación entre bases de datos entre tablas de Splunk.Las combinaciones entre bases de datos entre tablas de Splunk provocan que desaparezcan todas las conexiones de la fuente de datos de Tableau, salvo la última conexión de Splunk.

## Consulte también

- [Configurar fuentes de datos](https://help.tableau.com/current/pro/desktop/es-es/datasource_prepare.htm): añada más datos a esta fuente de datos o prepare sus datos antes de analizarlos.
- [Crear gráficos y analizar datos](https://help.tableau.com/current/pro/desktop/es-es/design_and_analyze.htm): empiece su análisis de datos.