---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0784a02c4aa56d75a460df1598205d9779ed8967ea4404392a69e6faf0b56eed
title: Marketo
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/pro/desktop/examples_marketo.md
canonical_url: https://help.tableau.com/current/pro/desktop/es-es/examples_marketo.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 37c9eb31745b40edee2d529c5a53e7f3a88fd1d7d6dbc6e8d7c26e8e24d9c343
description: Connect Tableau to Marketo and set up the data source.
products:
  - Tableau Desktop
---
[Saltar al contenido principal](#main-content)

# Marketo

En este artículo se describe cómo conectar Tableau a Marketo y cómo configurar la fuente de datos.

**Nota:** Este conector sustituye al conector obsoleto de Marketo que se documenta más abajo en [Marketo (obsoleto)](#Marketo_deprecated)

## Antes de empezar

Antes de empezar, recopile esta información de conexión:

- URL del extremo de REST
- Client ID (Identificador del cliente)
- Clave

### Controlador necesario

Este conector necesita un controlador para comunicarse con la base de datos. Si el controlador no está instalado en el equipo, Tableau muestra un mensaje en el cuadro de diálogo de conexión con un enlace a la página [Descarga de controladores](https://www.tableau.com/es-es/support/drivers), donde podrá encontrar enlaces de controladores e instrucciones de instalación.

## Establecer la conexión y configurar la fuente de datos

1. Inicie Tableau y, en Conectar, seleccione Marketo. Para obtener una lista completa de conexiones de datos, seleccione Más en A un servidor. A continuación, siga estos pasos:
    1. Escriba la URL del extremo de REST.
    2. Escriba el ID y el secreto del cliente de OAuth.
    3. Elija si desea utilizar la API de extracción en bloque.
    4. Seleccione Iniciar sesión.
        
        **Nota:** Si Tableau no puede establecer la conexión, compruebe que las credenciales sean correctas. Si aún no puede conectarse, póngase en contacto con el administrador de red o con el administrador de la base de datos.
2. En la página de la fuente de datos, haga lo siguiente:
    1. (Opcional) Seleccione el nombre predeterminado de la fuente de datos en la parte superior de la página y luego escriba un nombre único para su uso en Tableau. Por ejemplo, utilice una nomenclatura de fuente de datos que ayude a que los demás usuarios de la fuente de datos puedan deducir a qué fuente de datos deben conectarse.
    2. Seleccione una base de datos en la lista desplegable Base de datos.
    3. En Tabla, seleccione una tabla o use el campo de búsqueda para buscar una tabla por el nombre.
    4. Arrastre la tabla al lienzo y, a continuación, seleccione la pestaña de la hoja para iniciar el análisis.

Marketo (obsoleto)

> [!WARNING]
> 
> **Advertencia:** El conector de Marketo se retirará el 1 de julio de 2026. El conector quedó obsoleto a partir de la versión 2023.1. Puede usar el conector hasta que se retire. Una vez que se retira el conector, se elimina de la interfaz de usuario de Tableau y las fuentes de datos que usan el conector ya no funcionarán como se esperaba.

**Importante:** Este tema describe un conector obsoleto que se retirará en una próxima versión. Una vez que se retire este conector obsoleto, se eliminará esta documentación.

## Antes de empezar

Antes de empezar, recopile esta información de conexión:

- Extremo del servicio personalizado
- Client ID (Identificador del cliente)
- Clave

Para obtener información detallada sobre cómo crear la información del servicio personalizado que necesita de Marketo para poder conectarse, consulte el tema [Custom Service](http://developers.marketo.com/documentation/rest/custom-service/) (Servicio personalizado) en el sitio web de Marketo.

## Establecer la conexión y configurar la fuente de datos

1. Inicie Tableau y, en Conectar, seleccione Marketo. Para obtener una lista completa de conexiones de datos, seleccione Más en A un servidor. A continuación, siga estos pasos:
    1. Indique el extremo del servicio personalizado, el identificador del cliente y la clave.
    2. Seleccione Iniciar sesión.
    3. Seleccione Tipo de filtro: Rango de fechas relativo o Rango de fechas fijo; luego, seleccione o especifique el rango.
    4. Seleccione Conectar para autorizar a Marketo para que comparta de forma segura sus datos con Tableau Desktop.  
        
        Si Tableau no puede establecer la conexión, compruebe que las credenciales sean correctas. Si sigue sin poder conectar, su equipo tiene problemas para encontrar el servidor. Póngase en contacto con su administrador de red o con el administrador de Marketo.
2. En la página de la fuente de datos, haga lo siguiente:
    1. (Opcional) Seleccione el nombre predeterminado de la fuente de datos en la parte superior de la página y luego escriba un nombre único para su uso en Tableau. Por ejemplo, utilice una nomenclatura de fuente de datos que ayude a que los demás usuarios de la fuente de datos puedan deducir a qué fuente de datos deben conectarse.
    2. En Tabla, seleccione una tabla y arrástrela a la parte superior del lienzo.
    3. Seleccione la pestaña de la hoja para iniciar el análisis.  
        
        Después de seleccionar la pestaña de la hoja, Tableau importa los datos creando una extracción. Tenga en cuenta que Tableau Desktop solo admite extractos de Marketo. Actualice la extracción para actualizar los datos. Para obtener más información, consulte [Extraer los datos](https://help.tableau.com/current/pro/desktop/es-es/extracting_data.htm).
        
        Es posible que la creación de extractos tarde, dependiendo de la cantidad de datos incluidos.

### La API de Bulk recupera datos para algunas tablas

Tableau utiliza la API de Bulk para recuperar datos de las tablas **Todas las actividades**, **Clientes potenciales** y **Clientes potenciales por lista <nombre de lista>**, reduciendo así el número de llamadas a la API. Para obtener más información, consulte la documentación de [Bulk Extract](https://developers.marketo.com/rest-api/bulk-extract/) en el sitio web de Marketo.

Puede utilizar las tablas Uso diario de la API y Uso semanal de la API para supervisar el uso de la API.

## Usar aceleradores

Puede utilizar un acelerador para crear rápidamente diseños de dashboards informativos creados específicamente para las métricas clave del negocio en Tableau Desktop y Tableau Cloud. Para obtener más información, consulte [Usar aceleradores para visualizar datos rápidamente](https://help.tableau.com/current/pro/desktop/es-es/accelerators.htm).

## Las selecciones de rangos de fechas pueden afectar al rendimiento

Resulta tentador recopilar el máximo de datos posible al efectuar un análisis, aunque recuperar registros de Marketo puede llevar una gran cantidad de tiempo. Tableau desconoce cuántos datos hay en un rango de fechas determinado hasta que recupera los datos. Por este motivo, primero debe restringir el rango de fechas y luego, una vez evaluado el rendimiento, ampliarlo.

Para que se haga una idea aproximada del tiempo que puede necesitarse para recuperar datos de Marketo, las pruebas se han llevado a cabo mediante una conexión de alta velocidad. En esta tabla se muestra el tiempo que se ha necesitado en el entorno de prueba para recuperar un determinado número de registros.

<table cellspacing="0" class="TableStyle-Basic-Border" style="width: 100%;border-left-style: solid;border-left-width: 1px;border-right-style: solid;border-right-width: 1px;border-top-style: solid;border-top-width: 1px;border-bottom-style: solid;border-bottom-width: 1px;border-collapse: separate;margin-left: 0;margin-right: auto;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><th class="TableStyle-Basic-Border-BodyE-Column1-Body1">Número de registros</th><th class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>Tiempo de recuperación</p></th></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>1000</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>4,5 segundos</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>10&nbsp;000</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>45 segundos</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>100&nbsp;000</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>8 minutos</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><p>1&nbsp;000&nbsp;000</p></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1"><p>75 minutos</p></td></tr></tbody></table>

## Consulte también

- [Configurar fuentes de datos](https://help.tableau.com/current/pro/desktop/es-es/datasource_prepare.htm): añada más datos a esta fuente de datos o prepare sus datos antes de analizarlos.
- [Crear gráficos y analizar datos](https://help.tableau.com/current/pro/desktop/es-es/design_and_analyze.htm): empiece su análisis de datos.