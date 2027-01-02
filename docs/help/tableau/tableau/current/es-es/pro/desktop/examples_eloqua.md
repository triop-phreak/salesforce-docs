---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6e4cad58441bd869a12e1560750b4f1ee565b12e28d1158aca84f2a40c41355d
title: Oracle Eloqua
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/pro/desktop/examples_eloqua.md
canonical_url: https://help.tableau.com/current/pro/desktop/es-es/examples_eloqua.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0dfe299583f2725bf26b7a4298cc43aab561134488ec3663961eaa31a3f59023
description: Connect Tableau to Oracle Eloqua and set up the data source.
products:
  - Tableau Desktop
---
[Saltar al contenido principal](#main-content)

# Oracle Eloqua

En este tema se describe cómo conectar Tableau a Oracle Eloqua y cómo configurar la fuente de datos.

**Nota:** Este conector sustituye al conector Eloqua obsoleto que se documenta a continuación en [Eloqua (obsoleto)](#Eloqua_\(deprecated\))

## Antes de empezar

Antes de empezar, recopile esta información de conexión:

- Debe ser miembro de los siguientes grupos de seguridad de Eloqua:
    
    - Usuarios avanzados: marketing
    - Usuarios de API
- Nombre de empresa
- Nombre de usuario
- Contraseña

### Controlador necesario

Este conector necesita un controlador para comunicarse con la base de datos. Si el controlador no está instalado en el equipo, Tableau muestra un mensaje en el cuadro de diálogo de conexión con un enlace a la página [Descarga de controladores](https://www.tableau.com/es-es/support/drivers), donde podrá encontrar enlaces de controladores e instrucciones de instalación.

## Establecer la conexión y configurar la fuente de datos

1. Inicie Tableau y, en Conectar, seleccione Oracle Eloqua. Para obtener una lista completa de conexiones de datos, seleccione Más en A un servidor. A continuación, siga estos pasos:
    1. Escriba el usuario, la contraseñay la empresa.
    2. Seleccione el **esquema**.
    3. Seleccione Iniciar sesión.
        
        **Nota:** Si Tableau no puede establecer la conexión, compruebe que las credenciales sean correctas. Si sigue sin poder conectar, su equipo tiene problemas para encontrar el servidor. Póngase en contacto con su administrador de red o de Eloqua.
2. En la página de la fuente de datos, haga lo siguiente:
    
    1. (Opcional) Seleccione el nombre predeterminado de la fuente de datos en la parte superior de la página y luego escriba un nombre único para su uso en Tableau. Por ejemplo, utilice una nomenclatura de fuente de datos que ayude a que los demás usuarios de la fuente de datos puedan deducir a qué fuente de datos deben conectarse.
    2. Seleccione una base de datos en la lista desplegable **Base de datos**.
    3. En Tabla, seleccione una tabla o use el campo de búsqueda para buscar una tabla por el nombre.
    4. Arrastre la tabla al lienzo y, a continuación, seleccione la pestaña de la hoja para iniciar el análisis.

Eloqua (obsoleto)

> [!WARNING]
> 
> **Advertencia:** El conector de Oracle Eloqua está obsoleto a partir de la versión 2023.1. Puede usar el conector hasta que se retire. Una vez que se retire el conector, se eliminará de la interfaz de usuario de Tableau y las fuentes de datos que usan el conector ya no funcionarán como se esperaba. El conector obsoleto se retirará 1 o 2 versiones después de que el conector de reemplazo esté disponible.

**Importante:** Este tema describe un conector obsoleto que se retirará en una próxima versión. Una vez que se retire este conector obsoleto, se eliminará esta documentación.

## Antes de empezar

Antes de empezar, recopile y confirme esta información de conexión:

- Debe ser miembro de los siguientes grupos de seguridad de Eloqua:
    
    - Usuarios avanzados: marketing
    - Usuarios de API
- Nombre de empresa
- Nombre de usuario
- Contraseña

## Establecer la conexión y configurar la fuente de datos

1. Inicie Tableau y, en Conectar, seleccione Oracle Eloqua. Para obtener una lista completa de conexiones de datos, seleccione Más en A un servidor. A continuación, siga estos pasos:
    1. Escriba el nombre de la empresa, el nombre de usuario y la contraseña. Después, seleccione Iniciar sesión.
    2. Seleccione Tipo de filtro: Rango de fechas relativo o Rango de fechas fijo; luego, seleccione o especifique el rango.
    3. Seleccione Conectar.
        
        Si Tableau no puede establecer la conexión, compruebe que las credenciales sean correctas. Si sigue sin poder conectar, su equipo tiene problemas para encontrar el servidor. Póngase en contacto con su administrador de red o de Eloqua.
        
        Una vez verificadas sus credenciales, el conector Eloqua solo le pedirá que se autentique cuando sea necesario. La opción Cerrar sesión volverá a iniciar el proceso de autenticación.
        
        ![Una ventana con opciones para conectarse a Oracle Eloqua.](/tableau/current/es-es/pro/desktop/es-es/Img/example_eloqua_2.png)
2. En la página de la fuente de datos, haga lo siguiente:
    
    1. (Opcional) Seleccione el nombre predeterminado de la fuente de datos en la parte superior de la página y luego escriba un nombre único para su uso en Tableau. Por ejemplo, utilice una nomenclatura de fuente de datos que ayude a que los demás usuarios de la fuente de datos puedan deducir a qué fuente de datos deben conectarse.
    2. En Tabla, seleccione una tabla y arrástrela a la parte superior del lienzo.
    3. Seleccione la pestaña de la hoja para iniciar el análisis.
        
        Después de seleccionar la pestaña de la hoja, Tableau importa los datos creando una extracción. Tenga en cuenta que Tableau Desktop solo admite extractos para Eloqua. Actualice la extracción para actualizar los datos. Para obtener más información, consulte [Extraer los datos](https://help.tableau.com/current/pro/desktop/es-es/extracting_data.htm).
        
        Es posible que la creación de extractos tarde, dependiendo de la cantidad de datos incluidos.

## Usar aceleradores

Puede utilizar un acelerador para crear rápidamente diseños de dashboards informativos creados específicamente para las métricas clave del negocio en Tableau Desktop y Tableau Cloud. Para obtener más información, consulte [Usar aceleradores para visualizar datos rápidamente](https://help.tableau.com/current/pro/desktop/es-es/accelerators.htm).

Las selecciones de rangos de fechas pueden afectar al rendimiento

Resulta tentador recopilar el máximo volumen de datos posible al efectuar un análisis, aunque recuperar registros de Eloqua puede llevar una gran cantidad de tiempo. Tableau desconoce cuántos datos hay en un rango de fechas determinado hasta que recupera los datos. Por este motivo, primero debe restringir el rango de fechas y luego, una vez evaluado el rendimiento, ampliarlo. Puede modificar el rango de fechas en la página Fuente de datos. En Conexiones, seleccione la flecha desplegable de la conexión y seleccione Editar conexión.

Para que se haga una idea aproximada del tiempo que puede necesitarse para recuperar datos de Eloqua, las pruebas se han llevado a cabo mediante una conexión de alta velocidad. En esta tabla se muestra el tiempo que se ha necesitado en el entorno de prueba para recuperar un determinado número de registros. El conector recupera 1000 registros por solicitud.

<table style="width: 100%;border-left-style: solid;border-left-width: 1px;border-right-style: solid;border-right-width: 1px;border-top-style: solid;border-top-width: 1px;border-bottom-style: solid;border-bottom-width: 1px;border-collapse: separate;margin-left: 0;margin-right: auto;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><th class="TableStyle-Basic-Border-BodyE-Column1-Body1">Número de registros</th><th class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>Tiempo de recuperación</p></th></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>50&nbsp;662 registros</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>3 minutos y 17 segundos</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>95&nbsp;214 filas</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>6 minutos y 14 segundos</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><p>194&nbsp;679 filas</p></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1"><p>12 minutos y 55 segundos</p></td></tr></tbody></table>

Límites de Eloqua

### Límites de campos

Algunas tablas de Eloqua se pueden personalizar para que tengan más de 250 campos. Tableau recupera actualmente los primeros 250 campos e ignora el resto. Al seleccionar una tabla de eventos, objetos personalizados, contratos o cuentas, Tableau mostrará un mensaje de advertencia si hay más campos de los que pueda recuperar.

### Límites de solicitudes de tablas diarias

Cada tabla solicitada por Tableau se contabiliza en el límite de solicitudes diarias de Eloqua de 2000. Cuando se supera este límite, las operaciones de Eloqua pueden optar por desactivar Tableau, en cuyo caso se contactará con los propietarios de la cuenta. Puede controlar su uso diario en Eloqua mediante Marketing Operations Center de Eloqua.

### Actualización incremental

Ahora puede implementar actualizaciones incrementales para todas las etiquetas de actividad (salvo para "Actividades: todas"). Para obtener más información, consulte [Actualizar extracciones](https://help.tableau.com/current/pro/desktop/es-es/extracting_refresh.htm).

## Consulte también

- [Configurar fuentes de datos](https://help.tableau.com/current/pro/desktop/es-es/datasource_prepare.htm): añada más datos a esta fuente de datos o prepare sus datos antes de analizarlos.
- [Crear gráficos y analizar datos](https://help.tableau.com/current/pro/desktop/es-es/design_and_analyze.htm): empiece su análisis de datos.