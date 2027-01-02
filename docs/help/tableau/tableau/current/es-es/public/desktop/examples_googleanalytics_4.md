---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6940d0ebd1ab26178be539c55538216c59cbb555a9b092a0af7bf170d1ae4cae
title: Google Analytics 4
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/public/desktop/examples_googleanalytics_4.md
canonical_url: https://help.tableau.com/current/public/desktop/es-es/examples_googleanalytics_4.htm
source_site: help.tableau.com
content_type: documentation
content_hash: af88ffaa232d3702a18022cbe68ee30a71852729c903c315ef674dd8acd61333
description: Connect Tableau to Google Analytics 4 and set up the data source.
products:
  - Tableau Desktop
  - Tableau Server
  - Tableau Cloud
---
[Saltar al contenido principal](#main-content)

# Google Analytics 4

**Nota:** Tableau se adhiere a la [Política de datos de usuario de los servicios API de Google](https://developers.google.com/terms/api-services-user-data-policy) y a los Requisitos de uso limitado al usar o transferir información de las API de Google a otras aplicaciones.

En este artículo se describe cómo conectar Tableau a Google Analytics 4 y cómo configurar la fuente de datos.

## Antes de empezar

Antes de empezar, recopile esta información de conexión:

- Dirección de correo electrónico y contraseña de Google Analytics

## Recomendación

### Configure un cliente OAuth personalizado para usar las políticas de TI de su empresa

Puede controlar completamente su configuración de OAuth de acuerdo con sus propias políticas de TI con un cliente de OAuth personalizado. La opción de usar su propio cliente OAuth lo libera de estar atado a los ciclos de lanzamiento de Tableau y al programa de rotación de clientes OAuth de Tableau. Para obtener información sobre cómo configurar su propio cliente OAuth, consulte [Configurar OAuth personalizado para un sitio.](https://help.tableau.com/current/server/es-es/config_oauth_google.htm#custom)

## Establecer la conexión y configurar la fuente de datos

1. Inicie Tableau y, en **Conectar**, seleccione **Google Analytics 4** de la lista de **Conectores adicionales.**
2. Seleccione **Instalar y reiniciar Tableau** para instalar el conector.
3. Después de reiniciar Tableau, en **Conectar**, seleccione **Google Analytics 4** de la lista de conectores instalados.
4. Inicie sesión con su dirección de correo electrónico y contraseña de Google.
5. Marque la casilla de permiso para permitir que Tableau vea y descargue sus datos de Google Analytics.
6. Siga los pasos en la ventana de diálogo de Google Analytics 4 para completar la conexión.

1. Seleccione un **Cuenta** y **Propiedad**.
2. En **Rango de fechas,** seleccione un intervalo de fechas predeterminado o fechas específicas.

El intervalo de fechas puede ser Fechas de inicio y finalización fijas, relativa a una Fecha de inicio fija o Relativo a la fecha de actualización (es decir, la fecha actual en la que se crea o actualiza la conexión).

4. Agregue dimensiones y métricas (medidas).
    
    **Nota:** Algunas dimensiones y medidas no pueden utilizarse juntas. Para obtener más información, consulte la [guía de referencia sobre dimensiones y métricas](https://ga-dev-tools.google/ga4/dimensions-metrics-explorer/) en el sitio web para desarrolladores de Google.
5. Revise sus atributos de conexión y seleccione **Conectar**.

1. (Opcional) En la página **Fuente de datos**, seleccione el nombre predeterminado de la fuente de datos en la parte superior de la página y luego escriba un nombre único para su uso en Tableau.
    
    Por ejemplo, utilice una nomenclatura de fuente de datos que ayude a que los demás usuarios de la fuente de datos puedan deducir a qué fuente de datos deben conectarse.
2. Seleccione la pestaña de la hoja para iniciar el análisis. Después de seleccionar la pestaña de la hoja, Tableau importa los datos creando una extracción.

**Nota:** Tenga en cuenta que Tableau solo admite extracciones de Google Analytics 4. Actualice la extracción para actualizar los datos. Para obtener más información, consulte [Extraer los datos](https://help.tableau.com/current/pro/desktop/es-es/extracting_data.htm).

## Solucionar problemas de Google Analytics 4

### Tipos de informes

El conector de Google Analytics 4 se basa en las capacidades básicas de generación de informes de la API de datos de Google Analytics. Los informes de cohorte, tabla dinámica, tiempo real y embudo no se admiten actualmente.

## Cuotas

El uso del conector Google Analytics 4 está sujeto a las cuotas de la API de datos de Google Analytics en la categoría de cuota básica. Se pueden encontrar detalles adicionales en la [Guía de la API de datos de Google Analytics](https://developers.google.com/analytics/devguides/reporting/data/v1/quotas).

## Consulte también

- [Configurar fuentes de datos](https://help.tableau.com/current/public/desktop/es-es/datasource_prepare.htm): añada más datos a esta fuente de datos o prepare sus datos antes de analizarlos.
- [Crear gráficos y analizar datos](https://help.tableau.com/current/public/desktop/es-es/design_and_analyze.htm): empiece su análisis de datos.

[5 consejos para aprovechar mejor Google Analytics](https://www.tableau.com/es-es/learn/whitepapers/5-tips-get-more-google-analytics) - Lea el informe de Tableau (es necesario registrarse o iniciar sesión).