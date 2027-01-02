---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: da8a8fc9ee85c105c68f538791fcb222cc3ece9758da84dd03881fca15abf9d6
title: Oracle NetSuite
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/pro/desktop/examples_oraclenetsuite.md
canonical_url: https://help.tableau.com/current/pro/desktop/es-es/examples_oraclenetsuite.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a1d9f0fe4a347add42865a613efb941b33c9bbb7e13c5551f8af79da2aec3600
description: Connect Tableau to Oracle NetSuite and set up the data source.
products:
  - Tableau Desktop
  - Tableau Prep
  - Tableau Server
---
[Saltar al contenido principal](#main-content)

# Oracle NetSuite

En este artículo se describe cómo conectar Tableau a Oracle NetSuite y cómo configurar la fuente de datos.

## Antes de empezar

Antes de empezar, recopile esta información de conexión:

- ID de cuenta de entorno.
- Información de autenticación

### Controlador necesario

Este conector necesita un controlador para comunicarse con la base de datos. Si el controlador no está instalado en el equipo, Tableau muestra un mensaje en el cuadro de diálogo de conexión con un enlace a la página [Descarga de controladores](https://www.tableau.com/es-es/support/drivers), donde podrá encontrar enlaces de controladores e instrucciones de instalación.

## Establecer la conexión y configurar la fuente de datos

1. Inicie Tableau y, en Conectar, seleccione Oracle NetSuite. Para obtener una lista completa de conexiones de datos, seleccione Más en A un servidor. A continuación, siga estos pasos:

1. Indique el ID de la aplicación.
2. Escriba la información de autenticación.
3. Seleccione Iniciar sesión.
**Nota:** Si Tableau no puede establecer la conexión, compruebe que las credenciales sean correctas. Si aún no puede conectarse, póngase en contacto con el administrador de red o con el administrador de la base de datos.

3. En la página de la fuente de datos, haga lo siguiente:

a. (Opcional) Seleccione el nombre de la fuente de datos en la parte superior de la página y luego escriba un nombre único para la fuente de datos.

b. Seleccione una base de datos en la lista desplegable Base de datos.

c. En Tabla, seleccione una tabla o use el campo de búsqueda para buscar una tabla por el nombre.

d. Arrastre una tabla al lienzo y, a continuación, seleccione la pestaña de la hoja para iniciar el análisis.

## Consulte también

- [Configurar fuentes de datos](https://help.tableau.com/current/pro/desktop/es-es/datasource_prepare.htm): añada más datos a esta fuente de datos o prepare sus datos antes de analizarlos.
- [Crear gráficos y analizar datos](https://help.tableau.com/current/pro/desktop/es-es/design_and_analyze.htm): empiece su análisis de datos.