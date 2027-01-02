---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e8d7c52f0ed0dcfdb0dbf6b41ed2927f839625b3cddf30eba97da2d45bf6d310
title: Semántica de Tableau
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/pro/desktop/examples_tableau_semantics.md
canonical_url: https://help.tableau.com/current/pro/desktop/es-es/examples_tableau_semantics.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 060926abadc1055f3f232f2ee41c1e0d19159ae96cd4a6cff0b9097d9af9b1cd
description: Connect Tableau to Tableau Semantics models in Data 360 and set up the data source.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Saltar al contenido principal](#main-content)

# Semántica de Tableau

> [!WARNING]
> 
> A partir del 14 de octubre de 2025, Data Cloud pasará a llamarse Data 360. Durante esta transición, es posible que vea referencias a Data Cloud en nuestra aplicación y documentación. Si bien el nombre es nuevo, la funcionalidad y el contenido permanecen sin cambios.

Data Cloud y Tableau Next admiten la creación de modelos semánticos mediante la plataforma [Semántica de Tableau](https://www.tableau.com/es-es/blog/what-is-tableau-semantics).Para obtener más información, consulte [Crear un modelo semántico en Semántica de Tableau](https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_data_models_create_new.htm&type=5) y [Acerca de los modelos semánticos](https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_data_models_create_new.htm&type=5).

Estos modelos semánticos se pueden utilizar directamente en Data Cloud y Tableau Next, o también se pueden utilizar como fuente de datos en Tableau.

El conector de Semántica de Tableau se lanzó con Tableau Desktop 2025.2.Este conector permite conectar Tableau fácilmente con los modelos de Semántica de Tableau creados en Data Cloud o Tableau Next, y está disponible para Tableau Desktop y Tableau Cloud.

## Conectarse en Tableau Cloud o Tableau Desktop

Complete los siguientes pasos para conectarse a un modelo de Semántica de Tableau en Tableau Cloud o Tableau Desktop (versión 2025.2 y posteriores).Los primeros pasos son los mismos que los del conector de Data Cloud.

1. Abra el menú **Datos** y, después, **Nueva fuente de datos**.(Si acaba de iniciar Tableau Desktop, ignore este paso).
2. En el panel **Conectar**, debajo de la sección **A un servidor**, seleccione **Semántica de Tableau**.
3. Inicie sesión y permita el acceso cuando se le solicite.
    
    > [!TIP]
    > 
    > La URL de instancia debe ser la URL con nombre, como `https://mycompany.my.salesforce.com`, no `login.salesforce.com` o una URL con "lightning".La URL de su instancia se puede encontrar en la página Mi dominio en la configuración de Salesforce.Desde su organización de Salesforce: haga clic en el **icono de engranaje** (Configuración).En el cuadro Búsqueda rápida, busque y seleccione **Mi dominio**.Busque el campo **URL actual de mi dominio**.
4. Seleccione el espacio de datos.

## Conectar en Tableau Server

Complete los pasos correspondientes para [conectar Tableau Server a Salesforce Data Cloud](https://help.tableau.com/current/server/es-es/config_oauth_sfdc_cdp.htm).

## Usar el conector de Semántica de Tableau

Un modelo semántico, por definición, contiene más que los datos por sí solos.La información semántica contenida en el modelo también se recupera a través del conector mediante consultas semánticas de metadatos.Las consultas semánticas usan una sintaxis de consulta que no especifica cómo obtener los datos (qué se combina, cómo agregar, etc.), sino que solicita los datos que se necesitan y deja el resto al modelo semántico de origen.

Las extracciones no están disponibles para Semántica de Tableau debido a la gran cantidad de funcionalidades que dependen del modelo de datos de origen.

Los conectores semánticos funcionan de forma ligeramente diferente a los conectores estándar.Algunas funcionalidades de Tableau se ven acetadas al usar una fuente de datos semántica.Esto es similar a las limitaciones o diferencias en la funcionalidad al [usar fuentes de datos de cubo](https://help.tableau.com/current/pro/desktop/es-es/cubes.htm#tableau-features-that-are-affected-when-you-use-a-cube-data-source) y se debe al control que mantiene la tecnología de fuente.

La mayoría de las funcionalidades funcionarán como se espera, pero hay algunos comportamientos dispares.A veces, la funcionalidad de Tableau se puede superponer al modelo semántico, pero a veces la funcionalidad de Tableau está completamente bloqueada.

Muchas características semánticas funcionan normalmente, incluyendo (pero no limitado a):

- agrupaciones
- Campos calculados, con algunas limitaciones: las funciones ATTR y de usuario no están disponibles
- Fechas personalizadas
- Duplicar un campo, con algunas limitaciones: editar una copia no está disponible para los cálculos del modelo semántico
- Propiedades de campo: conversión entre medida y dimensión, o continuo y discreto
- Campos geográficos
- Grupos
- Ocultar campos
- Jerarquías
- Rol de imagen para campos URL
- Organizar el panel Datos por tabla o carpetas
- Readaptación de los miembros de campo
- Cambiar el nombre de campos
- Ordenar
- Definición de formas y colores predeterminados
- División de campos

Las fuentes de datos que usan el conector de Semántica de Tableau se pueden publicar en Tableau Cloud o Tableau Server.

### Funcionalidad en capas

La funcionalidad de Tableau a veces se puede superponer a la fuente del modelo semántico.Esto se aplica normalmente a la funcionalidad creada en el modelo semántico, pero se puede modificar en Tableau.

Entre las funcionalidades que originalmente se crearon en el modelo semántico pero que se pueden ampliar (crear, editar o modificar) en Tableau se incluyen:

- **Las descripciones de los campos** se pueden editar o crear localmente.
- **La agregación predeterminada** se toma del modelo semántico, pero se puede cambiar en Tableau.Esto solo afecta a la agregación predeterminada cuando el campo se utiliza en una visualización de Tableau.
- La **ordenación predeterminada**, como todas las ordenaciones en una visualización, la lleva a cabo Tableau, no se envía de vuelta a la fuente.
- El **formato del número** se toma del modelo semántico, pero se puede cambiar en Tableau.
- Es posible que se permita **cambiar el tipo de datos**, dependiendo de la procedencia del campo:
    - Para los campos del modelo semántico, los usuarios deben realizar cualquier cambio en los tipos de datos en la fuente en lugar de hacerlo en Tableau
    - En el caso de los campos creados en Tableau, el tipo de datos se puede cambiar en Tableau.
- Los **parámetros** de la fuente del modelo semántico siguen estando disponibles y se pueden añadir nuevos parámetros localmente en Tableau.

Si se modifican estas definiciones semánticas en el modelo subyacente, las actualizaciones no se trasladan a Tableau porque Tableau reclamó el control local.Para restablecer las definiciones del modelo de origen, borre o revierta la definición (por ejemplo, borrar la ordenación o revertir el nombre de campo).En algunos casos, como cuando recupera una descripción de campo o un parámetro, borre la descripción del campo o elimine el parámetro y, a continuación, actualice o vuelva a cargar la fuente de datos.

### Funcionalidad controlada por modelos semánticos

Las definiciones de modelos semánticos a veces tienen prioridad y bloquean las personalizaciones de Tableau.Esto se aplica normalmente a funcionalidades específicas de la semántica, como cambiar los tipos de datos.Tableau respeta las definiciones del modelo semántico y no permite modificaciones locales.

Funcionalidad que no está disponible cuando se usa un conector semántico:

- Los **conjuntos** no se pueden crear en Tableau y los conjuntos creados en el modelo semántico no están disponibles en Tableau.
- Los **campos combinados** no se pueden crear en Tableau y los campos combinados creados en el modelo semántico no están disponibles en Tableau.
- Es posible que se permita **cambiar el tipo de datos**, dependiendo de la procedencia del campo:
    - Para los campos del modelo semántico, los usuarios deben realizar cualquier cambio en los tipos de datos en la fuente en lugar de hacerlo en Tableau
    - En el caso de los campos creados en Tableau, el tipo de datos se puede cambiar en Tableau.
- Los **Calendarios personalizados** no están disponibles.
- Las **medidas desagregadas** no están disponibles porque el conector semántico pasa datos agregados a Tableau.
- **Ver datos subyacentes** no está disponible porque el conector semántico pasa datos agregados a Tableau.
- Las funciones de **transformación de datos**, como las tablas dinámicas o la combinación de campos no coincidentes después de una unión de filas, no están disponibles.
- No se pueden crear **filtros de contexto**, aunque sí otros tipos de filtros.
- Los cálculos específicos no están disponibles, incluida la función **ATTR()** y las **funciones de usuario**.

Algunas funciones de las fuentes de datos en su conjunto tampoco están disponibles, entre ellas:

- Combinación de datos
- Extraer una fuente de datos
- Reemplazar una fuente de a datos

Hay algunas ramificaciones de no tener conjuntos que se extiendan más allá de lo que podría considerarse como semántica o de lo que está obviamente ligado a los conjuntos.Algunas funciones nativas de Tableau se basan en conjuntos entre bastidores.Dado que los conjuntos no están disponibles para los conectores semánticos, algunas funciones adicionales no están disponibles en Tableau.Esto incluye:

- Acciones de filtro
    - Tenga en cuenta que las acciones de filtro pueden crear su conjunto subyacente, pero no será válido.
- Opciones de filtro Mantener solamente/Excluir
- Usar una visualización como filtro en un dashboard
- Filtros de Visualización en descripción emergente