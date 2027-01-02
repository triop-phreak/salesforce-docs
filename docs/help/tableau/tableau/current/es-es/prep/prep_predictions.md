---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5c598fb37f0b52e11a37434da8a8e3ce7e9b3131c134d850a6cf7bce706cf9cf
title: Añadir predicciones de Einstein Discovery a los flujos
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/prep/prep_predictions.md
canonical_url: https://help.tableau.com/current/prep/es-es/prep_predictions.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3fb17925f914023f294b9382ddea31c3e1ed066c2aed24fdef855dd946995785
description: Add Einstein Discovery predictions to a Tableau Prep flow.
---
[Saltar al contenido principal](#main-content)

# Añadir predicciones de Einstein Discovery a los flujos

_Compatible con Tableau Prep Builder versión 2021.1.3 y posteriores, y en la web en Tableau Server y Tableau Cloud versión 2021.2.0 y posteriores._

Utilice modelos impulsados por Einstein Discovery para obtener predicciones de puntuación masiva para los datos de su flujo. Las predicciones pueden ayudarle a tomar decisiones con más información y a tomar medidas para mejorar los resultados del negocio.

Al aplicar estos modelos, se agrega automáticamente al flujo un nuevo campo para los resultados predichos (en forma de puntuaciones de probabilidad o promedios estimados). También puede agregar predictores principales y campos de mejoras principales a sus datos de flujo seleccionando estas opciones al aplicar su modelo. Los principales predictores muestran los factores que contribuyeron de manera más significativa a la predicción. Las mejoras principales muestran las aciones sugeridas que puede realizar para mejorar el resultado previsto.

Por ejemplo, para predecir la retención de los empleados, podría crear un modelo a partir de datos históricos (donde ya conoce el resultado) en Einstein Discovery y, a continuación, aplicar ese modelo al conjunto de datos del flujo en y generar el resultado previsto. Los resultados de la predicción se aplican en el nivel de fila, lo que le ayuda a profundizar en su análisis en Tableau.

Si necesita aplicar varios modelos al conjunto de datos, puede incluir varios pasos de predicción en el flujo. Cada paso de predicción aplica un único modelo de predicción al flujo. A partir de la versión 2021.2, puede iniciar sesión en varios servidores Einstein Discovery en un solo flujo para elegir los modelos que necesita. Las versiones anteriores lo restringen a un solo servidor Einstein Discovery por flujo.

**Nota**: Debe tener una licencia de Salesforce y una cuenta de usuario configurada para acceder a Einstein Discovery para usar esta función. Consulte [Requisitos previos](#Prerequisites)para obtener más información.

## ¿Qué es Einstein Discovery?

Einstein Discovery aumenta la inteligencia empresarial con modelos estadísticos y aprendizaje automático supervisado para identificar, exponer y visualizar información sobre los datos de su negocio. Examina rápidamente millones de filas de datos para encontrar correlaciones importantes, predecir resultados y sugerir maneras de mejorar esos resultados predichos.

Para obtener más información acerca de Einstein Discovery, consulte [Introducción a Discovery](http://pages.mail.salesforce.com/gettingstarted/analytics-cloud/einstein-data-discovery/) y [Explicación, predicción y acción con Einstein Discovery](https://help.salesforce.com/articleView?id=sf.bi_edd.htm&type=5) en la ayuda de Salesforce. También puede ampliar sus conocimientos con [Obtener perspectiva con Einstein Discovery](https://trailhead.salesforce.com/es-MX/content/learn/trails/wave_analytics_einstein_discovery) en [Trailhead](https://trailhead.salesforce.com/es/home).

**Nota**: Einstein Discovery en Tableau funciona gracias a [salesforce.com](https://www.salesforce.com/es/). Consulte su acuerdo con [salesforce.com](https://www.salesforce.com/es/) para conocer los términos aplicables.

## Requisitos previos

Para configurar y utilizar predicciones de Einstein Discovery en su flujo, necesita ciertas licencias, acceso y permisos en Salesforce y Tableau.

#### Requisitos de Salesforce

<table class="table--plain"><colgroup><col style="width: 30%;"><col style="width: 70%;"></colgroup><thead><tr><th class="table--plain" style="text-align: left;">requisitos</th><th class="table--plain" style="text-align: left;">descripción</th></tr></thead><tbody><tr><td class="table--plain"><p><b>Licencia de Salesforce</b></p></td><td class="table--plain"><p>Una de las siguientes licencias:</p><ul><li>Einstein Discovery en la licencia de Tableau</li><li>Licencia de Tableau CRM Plus</li><li>Licencia de Einstein Predictions</li></ul><p>Estas licencias están disponibles con coste adicional.</p></td></tr><tr><td class="table--plain"><p><b>Cuenta de usuario de Salesforce</b></p></td><td class="table--plain"><p>Cuenta configurada para acceder a Einstein Discovery.</p><p>Si utiliza la licencia de Einstein Discovery en Tableau, su cuenta de usuario debe tener asignado el permiso del sistema<b> Ver recomendaciones de Einstein Discovery a través de la API de conexión</b>.</p><p>Si utiliza la licencia de Tableau CRM Plus o la licencia de Einstein Predictions:</p><ul><li>Para obtener predicciones mediante modelos de Einstein Discovery ya implementados, la cuenta debe tener asignado el permiso del sistema <b>Ver recomendaciones de Einstein Discovery</b>.</li><li>Para crear, implementar y administrar predicciones en Einstein Discovery, la cuenta debe tener asignado el <b>permiso Administrar Einstein Discovery</b>.</li></ul><p>Para configurar cuentas de usuario, consulte <a href="https://help.salesforce.com/articleView?id=sf.bi_edd_help_setup.htm&amp;type=5" target="_blank" title="Enlace al tema de ayuda Configurar Einstein Discovery en la ayuda de Salesforce." alt="Link to Set Up Einstein Discovery help topic in Salesforce help.">Configurar Einstein Discovery</a> en la ayuda de Salesforce.</p></td></tr><tr><td class="table--plain"><p><b>Configuración del administrador</b></p></td><td class="table--plain"><p>Los administradores de Salesforce tendrán que:</p><ul><li><b>Extensiones de Tableau Prep</b>: configurar Salesforce para <a href="https://help.salesforce.com/s/articleView?id=xcloud.create_a_local_external_client_app.htm" target="_blank">crear una aplicación cliente externa</a> (recomendado) o <a href="https://help.salesforce.com/articleView?id=sf.connected_app_create.htm&amp;type=5" target="_blank">crear una aplicación conectada</a> (obsoleto) para Tableau Server (<a href="https://help.salesforce.com/articleView?id=sf.connected_app_create_basics.htm&amp;type=5" target="_blank">básico</a>). Requerido solo para Tableau Server.</li></ul></td></tr></tbody></table>

#### Requisitos de Tableau Prep

<table class="table--plain"><colgroup><col style="width: 30%;"><col style="width: 70%;"></colgroup><thead><tr><th class="table--plain" style="text-align: left;">requisitos</th><th class="table--plain" style="text-align: left;">descripción</th></tr></thead><tbody><tr><td class="table--plain"><p><b>Licencia y permisos de Tableau Prep</b></p></td><td class="table--plain"><p>Licencia Creator.</p><p>Con una licencia de Creator, debe poder iniciar sesión en la cuenta de la organización de Salesforce para acceder a definiciones de predicción y agregar modelos al flujo.</p></td></tr><tr><td class="table--plain"><p><b>Cuenta de usuario de Tableau</b></p></td><td class="table--plain"><p>En Tableau Server y Tableau Cloud 2021.2 y posteriores, los usuarios pueden guardar las credenciales de la cuenta de usuario de Salesforce junto con su cuenta de usuario de Tableau.</p><p>Para obtener más información sobre la conexión a los datos de Salesforce, consulte <a href="https://help.tableau.com/current/prep/es-es/prep_connect.htm#salesforce_data" class="xref">Conectarse a datos de Salesforce</a>.</p></td></tr><tr><td class="table--plain"><b>Configuración del administrador</b></td><td class="table--plain"><p>Los administradores de Tableau Server deberán configurar Tableau Server para que se integre con Einstein Discovery para Tableau Prep. Para obtener más información, consulte <a href="https://help.tableau.com/current/server/es-es/config_einstein_extensions.htm#einstein-discovery-tableau-prep-extensions" target="_blank">Configurar la integración de Einstein Discovery</a> en la ayuda de Tableau Server.</p></td></tr></tbody></table>

## Añadir datos de predicción a los flujos

**Nota:** En la versión 2021.1.4 y anteriores, los flujos que incluyen pasos de predicción solo se pueden ejecutar de forma manual en Tableau Prep Builder.

Para aplicar predicciones de Einstein Discovery a los flujos, necesitará:

- Acceso a una organización de Salesforce.
- Acceso a Tableau Prep Builder 2021.1.3 o versiones posteriores.
- Si crea o ejecuta flujos en la web, acceda a Tableau Cloud o Tableau Server versión 2021.2 o posterior que se haya habilitado para las predicciones de Einstein Discovery.
- Los modelos de predicción de Einstein Discovery que se implementan en Salesforce.
- Datos de origen en Tableau Prep con campos que coinciden con los campos de modelo requeridos por el modelo de predicción de Einstein Discovery.

1. Abra Tableau Prep y conéctese a una fuente de datos.
2. Aplique cualquier operación de limpieza según sea necesario.
3. Haga clic en el icono del signo más ![Un botón con un signo más.](/tableau/current/es-es/prep/es-es/Img/prep_addicon.png) y seleccione Predicción en el menú Agregar.
    
    ![Se abre un menú de línea de flujo de Tableau Prep y se selecciona la opción Predicción.](/tableau/current/es-es/prep/es-es/Img/prep_predictions_menu.png)
4. En el panel Predicción de la pestaña Configuración, realice una de las siguientes acciones, según su versión:
    
    - **Versión 2021.2 y posteriores**: en el menú desplegable Conexión, conéctese a su servidor de Salesforce o seleccione su servidor de Salesforce de la lista si ya tiene una conexión establecida.
        
        ![Se selecciona la pestaña Configuración y se abre el menú Conexión. Se ha seleccionado Salesforce.](/tableau/current/es-es/prep/es-es/Img/Prep_predictions_select_connection.png)
    - **Versión 2021.1.4 y anteriores**: haga clic en Conectarse a Einstein Discovery.
        
        ![Un mensaje de error le solicita que escriba las credenciales de Salesforce para conectarse a Einstein Discovery.](/tableau/current/es-es/prep/es-es/Img/prep_predictions_signin.png)
    
    Al conectarse por primera vez, se abre una página web que le pide qwue inicie sesión en su cuenta de Salesforce con sus credenciales correspondientes. Después de iniciar sesión, se abre una página web que le pregunta si desea permitir que Tableau acceda a sus datos de Salesforce. Haga clic en **Permitir** para continuar y, a continuación, cierre la pestaña en el navegador.
5. Haga clic en Seleccionar definición de predicción. Esto abre la lista de modelos implementados a los que tiene acceso. Los modelos se crean e implementan en Salesforce mediante Einstein Discovery. Para obtener más información acerca de los modelos predictivos, consulte [Acerca de modelos](https://help.salesforce.com/articleView?id=sf.bi_edd_model_about.htm&type=5) en Salesforce.
    
    ![La pantalla de Predicción está configurada en la pestaña Configuración. El botón Seleccionar definición de predicción está seleccionado.](/tableau/current/es-es/prep/es-es/Img/prep_predictions_definition1.png)
6. En el cuadro de diálogo Definiciones de predicción, seleccione la definición de predicción que se asigna al conjunto de datos. Para generar resultados predichos a partir de los datos de flujo, todos los campos del modelo deben asignarse al campo de flujo correspondiente.
    
    ![El cuadro de diálogo Definiciones de predicción muestra una tabla de definiciones. Se ha seleccionado la predicción de retención de empleados.](/tableau/current/es-es/prep/es-es/Img/prep_predictions_definition2.png)
7. En la sección Opciones, seleccione hasta 3 predictores principales y mejoras para incluirlos en los datos de flujo. Estos son datos complementarios que puede agregar al flujo.
    
    - Los predictores principales indican qué factores han contribuido más al resultado previsto.
    - Las mejoras principales sugieren acciones que puede tomar para mejorar el resultado previsto.
    
    ![Desde la pestaña Configuración, las casillas de verificación de Predictores principales y Mejoras principales se seleccionan debajo del encabezado Opciones.](/tableau/current/es-es/prep/es-es/Img/prep_predictions_options.png)
8. En la sección Asignar campos, asigne los campos de flujo a los campos del modelo.
    
    - Todos los campos del modelo deben asignarse al campo de flujo correspondiente.
    - Los nombres de campo que coinciden de manera exacta se asignan automáticamente.
    - No puede asignar el mismo campo de flujo a varios campos del modelo.
    - Los tipos de datos de campo de flujo y modelo deben coincidir.
        
        Si el campo de flujo se asigna a un tipo de datos diferente, deberá cambiarlo para que coincida con el tipo de datos asignado al campo del modelo.
        
        Para cambiar el tipo de datos, solo tiene que ir a la sección Asignar campos y hacer clic en el tipo de datos del campo de flujo y, a continuación, seleccionar el nuevo tipo de datos en el menú. Puede volver a cambiar el tipo de datos en un paso de limpieza posterior.
        
        Para obtener más información sobre cómo cambiar los tipos de datos, consulte [Revisar los tipos de datos asignados a los datos](https://help.tableau.com/current/prep/es-es/prep_explore.htm#reviewdatatypes).
    
    ![Opciones de campos de mapa, incluidas dimensiones y medidas.](/tableau/current/es-es/prep/es-es/Img/prep_predictions_map_fields.png)
9. Para aplicar la configuración y ejecutar el modelo con los datos, haga clic en Aplicar. Los resultados de la predicción se muestran en el panel de perfil y en la cuadrícula de datos.
    
    Si cambia cualquier configuración, puede volver a hacer clic en Aplicar para volver a ejecutar el modelo con los cambios. Si sale del paso Predicción antes de hacer clic en Aplicar, el modelo no se ejecutará y se perderán los cambios.
    
    ![El flujo de Tableau Prep Builder que muestra una predicción agregada en el flujo.](/tableau/current/es-es/prep/es-es/Img/prep_predictions_results.png)

### Revisión de los resultados

Después de aplicar el modelo predictivo a los datos de flujo, puede generar la salida de flujo y utilizar la nueva fuente de datos para analizar los resultados previstos en el nivel de fila con Tableau. Veamos un ejemplo para comprender los resultados del modelo de predicción.

En este tema, aplicamos el modelo de predicción de retención de los empleados a los datos de nuestros empleados en Tableau Prep para obtener una puntuación de probabilidad en caso de que un empleado permanezca en la empresa.

Obtenemos los siguientes resultados:

![Una tabla con un campo en la columna ID de empleado seleccionado.](/tableau/current/es-es/prep/es-es/Img/prep_predictions_results2.png)

Echemos un vistazo a lo que estos resultados nos dicen para el empleado 2:

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><th class="TableStyle-Basic-Border-BodyE-Column1-Body1">Pregunta</th><th class="TableStyle-Basic-Border-BodyE-Column1-Body1">Predicción</th><th class="TableStyle-Basic-Border-BodyD-Column1-Body1">¿Dónde está?</th></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">¿Qué probabilidad hay de que el empleado se quede?</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Einstein Discovery predice que hay un 81,38&nbsp;% de probabilidades de que se quede.</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Campo de predicción</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">¿Qué factores repercuten en este resultado?</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Los años con el gerente actual reducen la probabilidad de que este empleado se quede en un 2,2&nbsp;%.</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>Campo Predictor 1 (predictor principal)</p><p>Repercusión de Predictor 1 (repercusión porcentual del predictor principal)</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">¿Qué puede mejorar este resultado previsto?</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Aumentar los honorarios mensuales del empleado entre 4923 y 5725 incrementa la probabilidad de que el empleado se quede en un 3,86&nbsp;%.</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1"><p>Campo Mejora 1 (mejora principal)</p><p>Repercusión de Mejora 1 (repercusión porcentual de hacer el cambio sugerido)</p></td></tr></tbody></table>