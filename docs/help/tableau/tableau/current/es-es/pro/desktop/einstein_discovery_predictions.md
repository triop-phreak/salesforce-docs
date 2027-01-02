---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 807c5452af68ad11be7b08eed06dc887bd6868ff93fb46595f7bd22c0b9f894c
title: Integrar Einstein Discovery Predictions en Tableau
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/pro/desktop/einstein_discovery_predictions.md
canonical_url: https://help.tableau.com/current/pro/desktop/es-es/einstein_discovery_predictions.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 17ad95f295cb75281a972554f4d05448fd5a89df1b839760423a17ae26b952d6
description: Integrate Einstein Discovery predictions into Tableau views via calculated fields and extensions.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Saltar al contenido principal](#main-content)

# Integrar Einstein Discovery Predictions en Tableau

Muestre predicciones dinámicas de Einstein Discovery en sus vistas y dashboards de Tableau. En la versión 2021.1 y posteriores de Tableau, puede acceder al poder de las predicciones de Einstein Discovery de estas formas:

- Conéctese a la [extensión de análisis de Einstein Discovery](#Analytic) para interactuar con los modelos predictivos impulsados por Einstein Discovery desde Tableau.
- Inserte predicciones en un libro de trabajo de Tableau pegando [scripts de cálculo de tabla generados desde Einstein Discovery](#Access) en campos calculados en Tableau.
- Proporcione a los usuarios predicciones dinámicas bajo demanda basadas en sus datos de Tableau mediante la [extensión de dashboard de Einstein Discovery](#Einstein).
- En Tableau Prep, [agregue los pasos de predicción de Einstein Discovery a los flujos](https://help.tableau.com/current/prep/es-es/prep_predictions.htm) para enriquecer su salida de flujo con predicciones y, opcionalmente, mejoras y factores principales.

**Nota:** Para obtener una introducción a Einstein Discovery en Tableau, consulte la página de [Einstein Discovery en Tableau](https://www.tableau.com/es-es/products/add-ons/einstein-discovery) y la [demostración](https://www.tableau.com/es-es/learn/webinars/einstein-discovery-tableau-demo) en [tableau.com](https://www.tableau.com/es-es/) .

## ¿Qué es Einstein Discovery?

Einstein Discovery es una herramienta de análisis que aumenta su análisis de datos con el poder de la inteligencia artificial utilizando modelos de aprendizaje automático y análisis estadístico completo. Einstein Discovery examina rápidamente millones de filas de datos para encontrar correlaciones importantes, predecir resultados y sugerir maneras de mejorar esos resultados predichos.

Para obtener más información sobre Einstein Discovery, consulte [Información con Einstein Discovery](https://trailhead.salesforce.com/es-MX/content/learn/trails/wave_analytics_einstein_discovery) en [Trailhead](https://trailhead.salesforce.com/es/home).

**Nota**: Einstein Discovery en Tableau funciona gracias a [salesforce.com](https://www.salesforce.com/es). Consulte su acuerdo con [salesforce.com](https://www.salesforce.com/es) para conocer los términos aplicables.

## Requisitos de acceso

Para configurar y utilizar las predicciones de Einstein Discovery en Tableau, usted y cualquier persona que vea predicciones en un libro de trabajo de Tableau necesitará ciertas licencias, acceso y permisos en Salesforce y Tableau.

#### Requisitos de Salesforce

La integración de Tableau con Einstein Discovery es compatible con la versión 21.1 de Tableau o posterior. La integración requiere:

<table class="table--plain"><colgroup><col style="width: 30%;"><col style="width: 70%;"></colgroup><thead><tr><th class="table--plain" style="text-align: left;">requisito</th><th class="table--plain" style="text-align: left;">descripción</th></tr></thead><tbody><tr><td class="table--plain"><p><b>Licencia de Salesforce</b></p></td><td class="table--plain"><p>Una de las siguientes licencias:</p><ul><li>Einstein Discovery en la licencia de Tableau</li><li>Licencia de Tableau CRM Plus</li><li>Licencia de Einstein Predictions</li></ul><p>Estas licencias están disponibles por un coste adicional.</p></td></tr><tr><td class="table--plain"><p><b>Cuenta de usuario de Salesforce</b></p></td><td class="table--plain"><p>Cuenta configurada para acceder a Einstein Discovery.</p><p>Si utiliza la licencia de Einstein Discovery en Tableau, su cuenta de usuario debe tener asignado el permiso del sistema <b>Ver recomendaciones de Einstein Discovery mediante la API de conexión</b>.</p><p>Si utiliza la licencia de Tableau CRM Plus o la licencia de Einstein Predictions:</p><ul><li>Para obtener predicciones mediante las predicciones de Einstein Discovery ya implementadas, la cuenta debe tener asignado el permiso del sistema <b>Ver recomendaciones de Einstein Discovery</b>.</li><li>Para crear, implementar y administrar predicciones en Einstein Discovery, la cuenta debe tener asignado el <b>permiso Administrar Einstein Discovery</b>.</li></ul><p>Para configurar cuentas de usuario, consulte <a href="https://help.salesforce.com/articleView?id=sf.bi_edd_help_setup.htm&amp;type=5" target="_blank" title="Enlace al tema de ayuda Configurar Einstein Discovery en la ayuda de Salesforce." alt="Link to Set Up Einstein Discovery help topic in Salesforce help.">Configurar Einstein Discovery</a> en la ayuda de Salesforce.</p></td></tr><tr><td class="table--plain"><p><b>Configuración del administrador</b></p></td><td class="table--plain"><p>Los administradores de Salesforce tendrán que:</p><ul><li><b>Extensión de análisis</b>: configurar Salesforce para <a href="https://help.salesforce.com/articleView?id=sf.connected_app_create.htm&amp;type=5" target="_blank">crear una aplicación conectada</a> para Tableau Server (<a href="https://help.salesforce.com/articleView?id=sf.connected_app_create_basics.htm&amp;type=5" target="_blank">básico</a>). Requerido solo para Tableau Server.</li><li><b>Extensión de dashboard</b>: agregue el dominio del sitio web de Tableau Server o Tableau Cloud a la lista de admisión para el uso compartido de recursos entre orígenes (CORS) de Salesforce.</li></ul></td></tr></tbody></table>

#### Requisitos de Tableau  
  

<table class="table--plain"><colgroup><col style="width: 30%;"><col style="width: 70%;"></colgroup><thead><tr><th class="table--plain" style="text-align: left;">requisito</th><th class="table--plain" style="text-align: left;">descripción</th></tr></thead><tbody><tr><td class="table--plain"><p><b>Licencia y permisos de Tableau</b></p></td><td class="table--plain"><p>Los autores que necesiten configurar la extensión de dashboard de Einstein Discovery necesitarán una licencia y permisos de Creator o Explorer que les permitan editar y guardar libros de trabajo.</p><p>Los Creators, Explorers y Viewers deberán iniciar sesión en la cuenta de Salesforce.org para acceder a las predicciones de la extensión de dashboard de Einstein Discovery en Tableau.</p></td></tr><tr><td class="table--plain"><p><b>Cuenta de usuario de Tableau</b></p></td><td class="table--plain"><p>En Tableau Cloud y Tableau Server, los usuarios pueden guardar las credenciales de la cuenta de usuario de Salesforce junto con su cuenta de usuario de Tableau.</p></td></tr><tr><td class="table--plain"><p><b>Configuración del administrador</b></p></td><td class="table--plain"><p>Los administradores de Tableau Server deberán configurar Tableau Server para OAuth (permite el acceso a las predicciones de Tableau). Para obtener más información, consulte <a href="https://help.tableau.com/current/server/es-es/config_einstein_extensions.htm" target="_blank">Configurar la integración de Einstein Discovery</a> en la ayuda de Tableau Server.</p><p>Para permitir que los usuarios vean predicciones en los cálculos de tablas publicadas, los administradores de Tableau Server deben habilitar las extensiones de análisis para el sitio. Para obtener más información, consulte <a href="https://help.tableau.com/current/server/es-es/config_r_tabpy.htm" target="_blank">Configurar conexión con extensiones de análisis</a> en la ayuda de Tableau Server.</p><p>Para obtener más información sobre la configuración de Tableau Server, consulte <a href="https://help.tableau.com/current/server/es-es/config_einstein_extensions.htm" target="_blank">Configurar la integración de Einstein Discovery (Tableau Server)</a> </p><p>Para obtener más información sobre la configuración de Tableau Cloud, consulte <a href="https://help.tableau.com/current/online/es-es/config_einstein_extensions.htm" target="_blank">Configurar la integración de Einstein Discovery (Tableau Cloud)</a>.</p></td></tr></tbody></table>

## Soporte de extensión de análisis para las predicciones de Einstein Discovery

Einstein Discovery en Tableau aporta predicciones y mejoras fiables e intuitivas desde Einstein Discovery a todos los usuarios de Tableau de su organización. Los autores de libros de trabajo pueden crear y compartir visualizaciones y dashboards que integran dinámicamente predicciones de modelos predictivos implementados en [Einstein Discovery](https://help.salesforce.com/articleView?id=sf.bi_edd_about.htm&type=5), de Salesforce.

Los autores configuran la extensión de análisis de Einstein Discovery para su uso en un libro de trabajo y, a continuación, pueden insertar predicciones basadas en Einstein Discovery directamente en campos calculados en Tableau.

![Un cuadro de diálogo con un mensaje para conectarse a Einstein Discovery.](/tableau/current/es-es/pro/desktop/es-es/Img/external_analytics_05.png)

### Acceder a Einstein Discovery Predictions en los campos calculados de Tableau

Con Tableau conectado a la extensión de análisis de Einstein Discovery, puede insertar predicciones directamente en los campos calculados. En Salesforce, utilice Model Manager para generar automáticamente un script de cálculo de tabla de Tableau y, a continuación, pegue ese script en un campo calculado para su uso en un libro de trabajo de Tableau. El script de cálculo de tabla accede a modelos predictivos implementados en Salesforce llamando al ID de predicción y pasando los datos necesarios para el modelo.

![Un fragmento de código que muestra un script que define un modelo de predicción para la entrega a tiempo.](/tableau/current/es-es/pro/desktop/es-es/Img/EDpredictions_calcfieldscript.png)

Puede crear visualizaciones mejoradas con predicciones en Tableau Desktop, Tableau Cloud o Tableau Server o publicarlas en la web.

Para obtener más información, consulte [Einstein Discovery](https://help.tableau.com/current/pro/desktop/es-es/r_connection_manage.htm#Einstein2) en [Pasar expresiones con extensiones de análisis](https://help.tableau.com/current/pro/desktop/es-es/r_connection_manage.htm).

## Extensión de dashboard de Einstein Discovery en Tableau

Integre las predicciones bajo demanda e interpretables de Einstein Discovery en los dashboards de Tableau. Los autores crean hojas de cálculo y el dashboard y, a continuación, configuran la extensión de dashboard de Einstein Discovery para usar una definición de predicción de Einstein Discovery seleccionada, que utiliza los datos de origen disponibles en el dashboard para derivar predicciones. Los observadores y usuarios del dashboard pueden hacer clic en diferentes marcas de la visualización de Tableau para explorar las predicciones.

![Ejemplo de un dashboard con predicciones de Einstein Discovery](/tableau/current/es-es/pro/desktop/es-es/Img/EDpredictions_dashext_intro.gif)

Para obtener más información, consulte [Explorar predicciones en Tableau con la extensión de dashboard Einstein Discovery](https://help.tableau.com/current/pro/desktop/es-es/einstein_discovery_dashboard_extension.htm).

## Otros artículos de esta sección