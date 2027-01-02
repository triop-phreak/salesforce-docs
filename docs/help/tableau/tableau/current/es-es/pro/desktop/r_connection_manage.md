---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b8f4a77b3c8a6cc515118a5ccf6cdf8d06bfdde446e60dcb819f99fe76ddf23d
title: Pasar expresiones con extensiones de análisis
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/pro/desktop/r_connection_manage.md
canonical_url: https://help.tableau.com/current/pro/desktop/es-es/r_connection_manage.htm
source_site: help.tableau.com
content_type: documentation
content_hash: eb9a74ffd6657d5d81baee8ecc80b885d88b7059a061304e5b2bcfa5c231b8d7
description: Configure analytics extensions and pass expressions using SCRIPT functions.
products:
  - Tableau Desktop
---
[Saltar al contenido principal](#main-content)

# Pasar expresiones con extensiones de análisis

A partir de la versión 2021.2, puede crear varias conexiones de extensiones de análisis en cualquier sitio.Las versiones anteriores a 2021.2 están limitadas a una única extensión de análisis para cualquier sitio.

Una vez que haya creado una conexión a una extensión analítica, podrá comunicarse con su servicio externo a través de campos calculados.Cada campo calculado usa las [Funciones SCRIPT en expresiones](#SCRIPT), operando como un cálculo de tabla.

**Importante:** A partir de la versión 2026.3.0, las nuevas conexiones de Rserve se establecen de forma predeterminada en HTTP en lugar de TCP.Todavía puede configurar conexiones Rserve a través de TCP y, aunque actualmente no hay ninguna fecha de obsolescencia para las conexiones TCP, estas _acabarán_ quedando obsoletas con el tiempo.

Una vez que quede obsoleto, todas las conexiones a Rserve requerirán HTTP.Le recomendamos que migre sus conexiones TCP de Rserve existentes a HTTP antes de su obsolescencia.Si hace esto ahora, no necesitará realizar ningún cambio adicional una vez que Rserve TCP esté completamente obsoleto.Para obtener más información sobre cómo cambiar una conexión de Rserve existente de TCP a HTTP, consulte Migrar conexiones de Rserve de TCP a HTTP en la documentación de [Tableau Cloud](https://help.tableau.com/current/online/es-es/rserve_tcp_to_http.htm) o Tableau Server ([Windows](https://help.tableau.com/current/server/es-es/rserve_tcp_to_http.htm) | [Linux](https://help.tableau.com/current/server-linux/es-es/rserve_tcp_to_http.htm)).

## Configurar una extensión de análisis

Tableau admite conexiones con extensiones de análisis a través de un conjunto de funciones SCRIPT.Para poder pasar cualquier función SCRIPT a la extensión de análisis, debe configurar su conexión al servicio.

1. En Tableau Desktop, haga clic en el menú Ayuda y, a continuación, seleccione Configuración y rendimiento > Administrar conexión de extensión de análisis.Seleccione la extensión de análisis a la que quiere conectarse.Las conexiones MATLAB se administran por la API de extensiones de análisis.
    
    ![Un cuadro de diálogo de posibles tipos de conexión, incluidos tabpy, Einstein Discovery, Rserve y API de extensión de análisis](/tableau/current/es-es/pro/desktop/es-es/Img/external_analytics_01.png)
2. Seleccione y configure su servicio de análisis.
    
    <table style="width: 100%;"><colgroup><col style="width: 50%;"><col style="width: 50%;"></colgroup><tbody><tr><td>Si está utilizando <span class="uicontrol">Einstein Discovery</span>, seleccione Habilitar.Se abrirá su navegador predeterminado, lo que le permitirá autorizar la conexión a Salesforce.Después de conectarse, vaya a la sección de <a href="#Einstein" class="xref">Einstein Discovery</a> en este tema de ayuda para continuar.</td><td>Para todos los demás servicios (Tabpy, Matlab y Rserve), aparecerá uno de los siguientes cuadros de diálogo.Tenga en cuenta que, a partir de la versión 2026.3.0, las conexiones de Rserve usan HTTP de forma predeterminada, pero le dan la opción de usar el TCP anterior.</td></tr><tr><td><img src="https://help.tableau.com/current/pro/desktop/es-es/Img/external_analytics_05.png" alt="Un cuadro de diálogo con un mensaje para conectarse a Einstein Discovery."></td><td><img src="https://help.tableau.com/current/pro/desktop/es-es/Img/external_analytics_04.png" alt="Formulario para administrar la conexión de extensiones de análisis."></td></tr></tbody></table>
3. Ingrese o seleccione un nombre de servidor usando un dominio o una dirección IP.
    
    Si el servidor utiliza el cifrado SSL, seleccione la opción Requerir SSL.Tableau leerá los certificados instalados en el almacén de claves del sistema operativo para establecer la conexión segura.
    
    Nota: Tableau solo admite certificados codificados mediante PEM cuando se conecta a TabPy o Rserve.
4. Especifique un puerto.
    - El puerto 6311 es el predeterminado para los servidores Rserve de texto plano.
    - El puerto 4912 es el predeterminado para los servidores SSL-encrypted Rserve.
    - El puerto 9004 es el puerto predeterminado de TabPy.
5. Haga clic en Probar conexión.
6. Haga clic en Guardar.

Si no se puede establecer una conexión, se mostrará un mensaje de error.Haga clic en Mostrar detalles en el mensaje para ver toda la información de diagnóstico arrojada por el servidor.

### Configurar extensiones de análisis en la creación web

Al utilizar la creación web de Tableau Cloud, seleccione Análisis \> Extensión de análisis > Administrar conexión....

Seleccione el tipo de conexión que desea realizar y luego complete la información de conexión requerida.

![El cuadro de diálogo de edición de conexión para tabpy](/tableau/current/es-es/pro/desktop/es-es/Img/analytics-extensions-edit-connection.png)

- Para Tableau Server, consulte "Configurar la conexión con la extensión de análisis"[(Windows](https://help.tableau.com/current/server/es-es/config_r_tabpy.htm) | [Linux](https://help.tableau.com/current/server-linux/es-es/config_r_tabpy.htm)).

### Usar extensiones de análisis en la creación web

Para utilizar una extensión de análisis, seleccione Análisis \> Extensión de análisis > Explorador de funciones personalizadas... y, después, elija la extensión de análisis que desea utilizar para el libro de trabajo.Solo se puede usar una extensión de análisis por libro de trabajo.

![El cuadro de diálogo Conexiones de extensiones de Analytics que muestra la selección de una conexión tabpy](/tableau/current/es-es/pro/desktop/es-es/Img/analytics-extensions-choose-connection.png)

## Funciones SCRIPT en expresiones

Un conjunto de cuatro funciones SCRIPT para pasar expresiones a extensiones de análisis y obtener un resultado.Las funciones son:

- `SCRIPT_BOOL`
- `SCRIPT_INT`
- `SCRIPT_REAL`
- `SCRIPT_STR`

Consulte [Funciones SCRIPT\_](https://help.tableau.com/current/pro/desktop/es-es/functions_functions_tablecalculation.htm#SCRIPTfunc) para obtener detalles y ejemplos.

Dado que la conexión a una extensión de análisis implica cierta sobrecarga de la red, lo más eficiente suele ser pasar todos los datos a la vez en lugar de como valores de fila individuales siempre que sea posible.Por ejemplo, si establece el direccionamiento en Celda (por ejemplo, haciendo clic en el campo de la vista y seleccionando Cálculo a lo largo > Celda), Tableau realizará una llamada independiente por fila (creada por cada marca en la visualización) a la extensión de análisis.Dependiendo del tamaño de los datos, esto puede resultar en una gran cantidad de llamadas individuales.

**Nota**: Las llamadas esperan que se devuelva una sola columna con el mismo número de filas que se enviaron a la función.

La forma más fácil de garantizar que se realicen llamadas eficientes a la extensión de análisis es navegar a Editar cálculo de tabla, seleccionar Dimensiones específicas y luego marcar la casilla junto a cada dimensión para poner esa dimensión en el direccionamiento.Esto generará una única llamada de extensión de análisis para toda la visualización.Cualquier dimensión que no esté marcada será particionada, generando una llamada separada para cada miembro en la visualización.Si hay muchas marcas en la visualización, puede resultar ventajoso seleccionar Pausar actualizaciones automáticas al seleccionar dimensiones para evitar ejecuciones frecuentes del cálculo antes de que se calcule correctamente.

![](/tableau/current/es-es/pro/desktop/es-es/Img/r_extentions_IMG.png)

## Consultar directamente modelos analíticos externos

Una serie de cuatro funciones puede consultar directamente un modelo implementado en su extensión de análisis.Esto puede evitar que tenga que escribir largos cálculos en una función de secuencia de comandos.En conjunto, estos se conocen como las funciones `MODEL_EXTENSION` y, al igual que las funciones de script mencionadas anteriormente, hay cuatro iteraciones:

- `MODEL_EXTENSION_BOOL`
- `MODEL_EXTENSION_INT`
- `MODEL_EXTENSION_REAL`
- `MODEL_EXTENSION_STR`

Las cuatro funciones difieren solo por los valores que devuelven.La función `MODEL_EXTENSION_BOOL` devuelve un valor booleano, por ejemplo.Para usar las funciones MODEL\_EXTENSION, debe tener un modelo implementado en su servicio de análisis externo, y el servicio de análisis externo debe permitir consultas directas de ese modelo.

Nota: Actualmente, solo los modelos TabPy admiten funciones MODEL\_EXTENSION.

### Partes de la función MODEL\_EXTENSION

![](/tableau/current/es-es/pro/desktop/es-es/Img/r_extentions_IMG_4.png)

**A.**El modelo que invoca.El nombre del modelo debe coincidir con el modelo implementado.  
**B.**Las entradas del modelo.Hable con su administrador para saber qué entradas espera el modelo que está utilizando.  
**C.**Los valores pasados de Tableau al modelo.

Consulte [Funciones de cálculo de tablas](https://help.tableau.com/current/pro/desktop/es-es/functions_functions_tablecalculation.htm) para obtener detalles y ejemplos.

Puesto que estas funciones SCRIPT son funciones de cálculo de tablas, se aplican los conceptos de direccionamiento y particionamiento.Para ver una explicación de estos conceptos, consulte [Conceptos básicos: direccionamiento y creación de divisiones](https://help.tableau.com/current/pro/desktop/es-es/calculations_tablecalculations.htm#Basics).Tableau realiza una llamada a una extensión de análisis por división.Esto significa que para cada dimensión en la que se realiza la partición del cálculo, se realizará una llamada para cada miembro de esa dimensión presente en la visualización.Por esta razón, se recomienda asignar dimensiones al direccionamiento a menos que sea necesario realizar particiones.

## TabPy

Python es un lenguaje de programación de alto nivel muy conocido para la programación general.Al enviar comandos de Python a una extensión de análisis, puede realizar acciones como predecir el cambio de proveedor de un cliente o la ejecución de análisis de opiniones.

Tableau Python Server (TabPy) forma parte del rango creciente de opciones de ampliación de Tableau.Para instalar TabPy, visite esta [página de GitHub](https://github.com/tableau/TabPy).Para obtener más información sobre las posibilidades de Python en Tableau, consulte [Building advanced-analytics applications with TabPy](https://www.tableau.com/es-es/about/blog/2017/1/building-advanced-analytics-applications-tabpy-64916) (Creación de aplicaciones de análisis avanzado con TabPy).

### Explorador de funciones personalizadas para modelos implementados

Los modelos implementados pueden contener información de esquema que incluye una descripción, el tipo de argumentos que toman, cuál es su resultado y documentación similar.El Explorador de funciones personalizadas puede leer ese esquema y proporcionar documentación en un momento determinado para quienes utilizan el modelo.

Por ejemplo, un modelo implementado `translateToEnglish` podría verse así:

"translateToEnglish": {
			"description": "Translates a given input to English",
			"type": "model",
			"version": 2,
			"dependencies": \[\],
			"target": null,
			"creation\_time": 1726765000,
			"last\_modified\_time": 1726777904,
			"schema": "{'input': {'type': 'object', 
				'properties': {'phrase': {'type': 'string', 'description': 'phrase which we would like to translate'}}, 
				'required': \['phrase'\]}, 
				'sample': {'phrase': 'Danke'}, 
				'output': {'type': 'string', 'description': 'translated phrase'}}",
		"is\_public": true

El Explorador de funciones personalizadas muestra esa información y le indica al usuario exactamente para qué sirve el modelo y qué debe actualizarse para incorporar sus datos.

![El Explorador de funciones personalizadas que muestra la descripción, las entradas, las salidas y la sintaxis de un modelo implementado](/tableau/current/es-es/pro/desktop/es-es/Img/custom_function_explorer.png)

#### Usar el Explorador de funciones personalizadas

Es posible que necesite realizar algunos o todos estos pasos, dependiendo de su configuración actual:

1. Implementar un servidor TabPy.Consulte la [documentación de TabPy en GitHub](https://github.com/tableau/TabPy/blob/master/docs/tabpy-tools.md#deploying-a-function) para obtener más información.
    - **Nota**: El explorador de funciones personalizadas requiere TabPy versión 2.12.2 o posterior.Para actualizar su versión de TabPy, consulte la [Documentación de GitHub](https://github.com/tableau/TabPy/blob/master/docs/server-install.md).
2. Inicie un servidor Tabpy con un modelo implementado.
3. En Tableau, active la conexión de Extensión de análisis.
    - En Tableau Desktop: Menú Ayuda > Configuración y rendimiento > Administrar conexión de extensión de análisis...
    - En la web: Menú Análisis > Extensiones de análisis > Explorador de funciones personalizadas
4. Indique el **Nombre de host** y **Puerto**.

Una vez que esté en un libro de trabajo con una conexión de datos y extensiones de análisis conectadas a una instancia de TabPy en ejecución, puede usar el Explorador de funciones personalizadas:

1. En una hoja de cálculo con la fuente de datos ya conectada, vaya al menú Análisis > Explorador de funciones personalizadas de la extensión de análisis (en la web, Análisis > Extensiones de Análisis > Explorador de funciones personalizadas).
2. Seleccione el que desee y haga clic en Copiar al portapapeles.

- Solo los modelos con el parámetro `is_public=True` aparecerán en la lista.Este parámetro es False de forma predeterminada.Los modelos donde `is_public=False` todavía están disponibles para usarse como cálculos de extensión del modelo simplemente no aparecen en el Explorador de funciones personalizadas.
- Si el Explorador de funciones personalizadas aparece vacío o falta un modelo implementado que desea utilizar, compruebe que `is_public` tiene el valor True para el modelo implementado.Consulte la [documentación de TabPy en GitHub](https://github.com/tableau/TabPy/blob/master/docs/tabpy-tools.md#deploying-a-function) para obtener más información.
- Si un modelo implementado no tiene un esquema, el Explorador de funciones personalizadas es menos útil, pero aún tiene la opción **Copiar al portapapeles**.

4. Cree un nuevo cálculo y, para la función, pegue la sintaxis copiada en el portapapeles.
5. Reemplace cualquier marcador **InputField** con el campo en su fuente de datos que desea utilizar en el modelo.
    - Tenga en cuenta que, como ocurre con todos los cálculos de tablas, deberá agregar la entrada.Para las cadenas, MIN, MAX y ATTR son agregaciones posibles.

Einstein Discovery

Einstein Discovery es una potente herramienta de análisis en Salesforce que utiliza el aprendizaje automático para proporcionar información y predicciones.Einstein Discovery requiere la licencia de Einstein Analytics Plus, la licencia de Tableau CRM Plus o la licencia de Einstein Predictions, que están disponibles por un costo adicional.Para obtener más información, consulte [Requisitos de acceso](https://help.tableau.com/current/pro/desktop/es-es/einstein_discovery_predictions.htm#Requirem).

Para obtener más información acerca de Einstein Discovery, consulte [Introducción a Discovery](http://pages.mail.salesforce.com/gettingstarted/analytics-cloud/einstein-data-discovery/) y [Explicación, predicción y acción con Einstein Discovery](https://help.salesforce.com/articleView?id=sf.bi_edd.htm&type=5) en la ayuda de Salesforce.También puede ampliar sus conocimientos con [Obtener perspectiva con Einstein Discovery](https://trailhead.salesforce.com/es-MX/content/learn/trails/wave_analytics_einstein_discovery) en [Trailhead](https://trailhead.salesforce.com/es-MX/home).

**Nota**: Einstein Discovery en Tableau funciona con [salesforce.com](https://www.salesforce.com/es).Consulte su acuerdo con [salesforce.com](https://www.salesforce.com/es) para conocer los términos aplicables.

### Integrar modelos de Einstein Discovery en Tableau

Con Tableau conectado a la extensión de análisis de Einstein Discovery, puede insertar predicciones directamente en los campos calculados y extensiones de tabla de Tableau.En Salesforce, utilice Model Manager para generar automáticamente un script de cálculo de tabla de Tableau y, a continuación, pegue ese script en un campo calculado para su uso en un libro de trabajo de Tableau.El script de cálculo de tabla accede a modelos predictivos implementados en Salesforce llamando al ID de predicción y pasando los datos necesarios para el modelo.

**Nota**: Opcionalmente, puede incluir parámetros adicionales en la secuencia de comandos que ha generado Model Manager para usar con cálculos de tablas o extensiones de tabla de Tableau.Para obtener más información, consulte [Agregue parámetros opcionales al script generado por Model Manager](#OptionalParams).

#### Insertar una predicción en un cálculo

1. Abra su cuenta de Einstein Discovery Salesforce y vaya a Model Manager.Seleccione un modelo para integrarlo en Tableau.En la pestaña modelo, seleccione Editar configuración \> Crear cálculo de tabla de Tableau.
    
    ![Configuración de predicción para un modelo llamado “Maximizar entrega a tiempo” con un menú contextual expandido para revelar la opción Crear cálculo de tabla de Tableau.](/tableau/current/es-es/pro/desktop/es-es/Img/EDpredictions_calcscript_modelmgr.png)
    
    Model Manager genera un script que contiene el ID de la definición de predicción que desea utilizar, los campos (variables) utilizados en el modelo y los campos de origen correspondientes en Tableau.
    
    ![Una ventana de cálculo de tabla de Tableau con un fragmento de código.](/tableau/current/es-es/pro/desktop/es-es/Img/EDpredictions_calcscript.png)
2. Haga clic en Copiar al portapapeles.
3. En un libro de trabajo de Tableau, seleccione Análisis \> Crear campo calculado, a continuación, pegue el script generado en el editor de cálculo.
    
    Reemplace los nombres de campos dentro de cada función ATTR o SUM por el nombre del campo coincidente en sus datos de Tableau y, a continuación, guarde el campo calculado.
    
    ![Un fragmento de código que muestra un script que define un modelo de predicción para la entrega a tiempo.](/tableau/current/es-es/pro/desktop/es-es/Img/EDpredictions_calcfieldscript.png)
    
    El cálculo se puede utilizar como cualquier otro cálculo de Tableau.Para obtener más información, consulte [Funciones SCRIPT en expresiones](#SCRIPT) a continuación.
    
    Cuando se ejecuta el script, envía una solicitud de predicción (con los datos de entrada) a la definición de predicción en Salesforce.Einstein Discovery devuelve los resultados a Tableau, donde aparece en su hoja de trabajo o dashboard.

#### Insertar una predicción en una extensión de tabla de Tableau

El script generado por Model Manager también se puede usar para crear una extensión de tabla de Tableau.Para usar un script generado por Model Manager para una extensión de tabla, elimine la parte SCRIPT\_REAL del script e incluya solo el cuerpo de la solicitud que está contenido entre llaves.

#### Agregue parámetros opcionales al script generado por Model Manager

Opcionalmente, puede incluir parámetros adicionales en el script que ha generado Model Manager.Estos parámetros son completamente opcionales; el script funcionará con o sin ellos.Estos parámetros opcionales se pueden usar con un campo calculado o con una extensión de tabla.

<table style="width: 100%; margin-left: 0; margin-right: auto;"><colgroup><col style="width: 20%"><col style="width: 30%"><col style="width: 50%"></colgroup><thead><tr><th>Parámetros opcionales</th><th><p>Sintaxis</p></th><th>Descripción</th></tr></thead><tbody><tr><td>maxMiddleValues</td><td><code>"maxMiddleValues": integer</code></td><td><p>Especifica el número de predictores principales que se devolverán en la respuesta.</p><p>Establezca esto en un número entero.</p><p>Solo se puede usar con modelos de regresión y clasificación binaria.</p></td></tr><tr><td>maxPrescriptions</td><td><code>"maxPrescriptions": integer</code></td><td><p>Especifica el número máximo de mejoras para devolver en la respuesta.</p><p>Establezca esto en un número entero.</p><p>Solo se puede usar con modelos de regresión y clasificación binaria.</p></td></tr><tr><td>showMultiClassProbabilities</td><td><code>"showMultiClassProbabilities": boolean</code></td><td><p>Elija si desea mostrar las probabilidades para un modelo de clasificación multiclase.</p><p>Establezca esto en true o false.</p><p>Solo se puede usar con modelos de clasificación multiclase.</p></td></tr></tbody></table>

El siguiente script de ejemplo muestra cómo puede usar estos parámetros opcionales en un script para un campo calculado.

SCRIPT\_REAL(  
'{ "modelOrPredictionDefinitionId": "1ORB0000000HC3KOAW",  
"columns": \["Postal\_Code", "City", "Ship\_Mode", "Row\_ID", "Profit", "Category", "Sub\_Category", "Order\_Date", 
     "Quantity", "Ship\_Date", "Region", "Sales", "State", "Segment"\],  
"maxMiddleValues": 3,  
"maxPrescriptions": 5,  
"showMultiClassProbabilities": false }',  
SUM(\[Postal Code\]), ATTR(\[City\]), ATTR(\[Ship Mode\]), SUM(\[Row ID\]), SUM(\[Profit\]), ATTR(\[Category\]), ATTR(\[Sub-Category\]), 
     ATTR(\[Order Date\]), SUM(\[Quantity\]), ATTR(\[Ship Date\]), ATTR(\[Region\]), SUM(\[Sales\]), ATTR(\[State\]), ATTR(\[Segment\])  
)

![Ejemplo de función SCRIPT\_REAL con script para el modelo de predicción de Einstein Discovery agregado a un cálculo de Tableau como una extensión de análisis, que muestra el uso de parámetros opcionales](/tableau/current/es-es/pro/desktop/es-es/Img/EDpredictions_optionalparams.png)

El siguiente ejemplo muestra el uso de este script con una extensión de tabla.Para una extensión de tabla, incluya solo el script entre llaves.No incluya la función y los atributos SCRIPT\_REAL fuera de las llaves.

{  
"modelOrPredictionDefinitionId": "1ORB0000000HC3KOAW",  
"columns": \["Postal\_Code", "City", "Ship\_Mode", "Row\_ID", "Profit", "Category", "Sub\_Category", "Order\_Date", 
     "Quantity", "Ship\_Date", "Region", "Sales", "State", "Segment"\],  
"maxMiddleValues": 3,  
"maxPrescriptions": 5,  
"showMultiClassProbabilities": false  
}

![Ejemplo de script para el modelo de predicción de Einstein Discovery agregado a una extensión de tabla de Tableau que muestra el uso de parámetros opcionales](/tableau/current/es-es/pro/desktop/es-es/Img/EDpredictions_optionalparams_tte_sm.png)

## Rserve

R es un lenguaje de programación de software de código abierto y un entorno de software para cálculos estadísticos y gráficos.

**Importante:** A partir de la versión 2026.3.0, las nuevas conexiones de Rserve se establecen de forma predeterminada en HTTP en lugar de TCP.Todavía puede configurar conexiones Rserve a través de TCP y, aunque actualmente no hay ninguna fecha de obsolescencia para las conexiones TCP, estas _acabarán_ quedando obsoletas con el tiempo.

Una vez que quede obsoleto, todas las conexiones a Rserve requerirán HTTP.Le recomendamos que migre sus conexiones TCP de Rserve existentes a HTTP antes de su obsolescencia.Si hace esto ahora, no necesitará realizar ningún cambio adicional una vez que Rserve TCP esté completamente obsoleto.Para obtener más información sobre cómo cambiar una conexión de Rserve existente de TCP a HTTP, consulte Migrar conexiones de Rserve de TCP a HTTP en la documentación de [Tableau Cloud](https://help.tableau.com/current/online/es-es/rserve_tcp_to_http.htm) o Tableau Server ([Windows](https://help.tableau.com/current/server/es-es/rserve_tcp_to_http.htm) | [Linux](https://help.tableau.com/current/server-linux/es-es/rserve_tcp_to_http.htm)).

### Implementar conexiones de Rserve

Tableau Desktop se puede conectar a R mediante texto sin formato o tráfico cifrado con SSL.Para obtener ayuda sobre el tipo que se debe emplear, póngase en contacto con el administrador del sistema.

### Cadena de certificados intermedios para la extensión de análisis de Rserve

**Nota:** Los usuarios no tienen que usar Tableau Server para conectar Tableau Desktop a Rserve.

Debe instalar una cadena de certificados completa en los equipos de Tableau Desktop (Windows y Mac) que se conecten externamente a Rserve a través de Tableau Server. Este requisito se debe a cómo Rserve gestiona el establecimiento de conexiones seguras.

No basta con importar un certificado raíz en Tableau Desktop, sino que hay que importar toda la cadena de certificados en el equipo del cliente.

## MATLAB

MATLAB es un lenguaje de alto nivel que le conecta mediante la API de extensiones de análisis y le permite llevar a cabo tareas con una gran carga computacional con mayor rapidez que con los lenguajes de programación tradicionales, como C, C++ o Fortran.Puede utilizar MATLAB en una amplia gama de aplicaciones, incluido el procesamiento de señales e imágenes, comunicaciones, diseño de control, pruebas y medición, modelado y análisis financiero y biología computacional.Para obtener más información sobre cómo configurar su servidor MATLAB para trabajar con Tableau, póngase en contacto con [soporte de MATLAB](mailto:EISupport_Tableau@mathworks.com).

Para obtener más información sobre las posibilidades de MATLAB en Tableau, consulte [Put your MATLAB models and algorithms to work in Tableau](https://www.tableau.com/es-es/about/blog/2017/8/put-your-matlab-models-and-algorithms-work-tableau-74016) (Cómo poner en funcionamiento modelos y algoritmos de MATLAB en Tableau).

## Compartir un libro de trabajo que necesita una conexión con una extensión de análisis

Es posible que necesite enviar un libro de trabajo que contiene una funcionalidad de conexión de análisis a otros usuarios, que tal vez utilizan copias diferentes de Tableau Desktop en otros equipos.A su vez, los usuarios pueden descargar un libro de trabajo desde Tableau Server que contenga la funcionalidad de extensión de análisis.Si comparte el libro de trabajo con algún usuario, este deberá configurar en sus equipos las conexiones con la extensión de análisis.

## Publicar un libro de trabajo que necesita una conexión con una extensión de análisis

- Para Tableau Server, consulte "Configurar la conexión con la extensión de análisis"[(Windows](https://help.tableau.com/current/server/es-es/config_r_tabpy.htm) | [Linux](https://help.tableau.com/current/server-linux/es-es/config_r_tabpy.htm)).

Después de publicar correctamente, debe seleccionar cuál de las extensiones de análisis configuradas quiere asociar con el libro de trabajo.

![Un mensaje de advertencia que aparece cuando no se ha elegido ningún conector para el libro de trabajo.](/tableau/current/es-es/pro/desktop/es-es/Img/R_extentions_IMG_2_500x430.png)

## Otros artículos de esta sección