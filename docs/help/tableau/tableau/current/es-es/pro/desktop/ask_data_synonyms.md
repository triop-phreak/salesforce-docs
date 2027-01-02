---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 26b4ec0728405fcf3f69ccd3385c3f2408e1fc1fed7dd78774f83a7343f57bcd
title: Agregar sinónimos para Pregunte a los datos
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/pro/desktop/ask_data_synonyms.md
canonical_url: https://help.tableau.com/current/pro/desktop/es-es/ask_data_synonyms.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1dfe651c451007963262bd65a5bd3e6b569541d03675aa77a2cbe046a7c43ddb
description: Cambios importantes para Pregunte a los datos y Métricas
products:
  - Tableau Server
  - Tableau Cloud
---
[Saltar al contenido principal](#main-content)

# Agregar sinónimos para Pregunte a los datos

**Cambios importantes para Pregunte a los datos y Métricas**

Las funcionalidades Pregunte a los datos y Métricas de Tableau se retiraron de Tableau Cloud en febrero de 2024 y de Tableau Server en la versión 2024.2. Con los avances en las tecnologías del lenguaje natural, estamos desarrollando una interfaz mejorada que hará que sea más fácil hacer preguntas sobre sus datos y estar al tanto de los cambios. Para obtener más información, consulte [Cómo Tableau AI y Tableau Pulse están reinventando la experiencia de los datos.](https://www.tableau.com/es-es/blog/tableau-pulse-and-tableau-gpt)

Es posible que no todos los usuarios usen la misma terminología que su fuente de datos, por lo que los propietarios de fuentes de datos y administradores de Tableau pueden añadir sinónimos para nombres de campo y valores de datos específicos Los sinónimos que escriba estarán disponibles para toda la organización, lo que permitirá que el análisis de datos sea más rápido y sencillo para todos.

**Nota:** No puede usar sinónimos que reflejen términos analíticos estándar, como "by" (por) o "max" (máximo). Del mismo modo, tampoco puede crear sinónimos para estos tipos de datos especiales: conjuntos, agrupaciones, clústeres, jerarquías, campos combinados, cálculos de tabla, o latitud y longitud.

## Agregar sinónimos de campo y valor para una fuente de datos específica o lentes

1. Vaya a [la pestaña Pregunte a los datos para obtener una fuente de datos o una lente individual](https://help.tableau.com/current/pro/desktop/es-es/ask_data_optimize.htm#Changing).
2. Sitúe el cursor sobre un campo de fuente de datos a la izquierda y haga clic en el icono Editar detalles de campo (un lápiz).
    
    ![Una lista de campos con el icono de edición junto a un valor.](/tableau/current/es-es/pro/desktop/es-es/Img/ask_data_synonyms.png)
3. Para introducir sinónimos para el nombre de campo, utilice el cuadro de texto Sinónimos.
4. Para introducir sinónimos para valores de campo, haga clic en la flecha de la esquina inferior izquierda.
    
    ![Ventana de detalles del campo de la industria con 85 valores únicos contraídos y resaltados.](/tableau/current/es-es/pro/desktop/es-es/Img/ask_data_value_synonyms_collapsed.png)
    
    A continuación, utilice el cuadro de búsqueda para buscar valores específicos e introduzca sinónimos para ellos a la derecha.
    
    ![Ventana de detalles del campo de la industria con 85 valores únicos ampliados para mostrar ejemplos de valores de la industria y sus sinónimos. Por ejemplo, los prestamistas y las cooperativas de crédito se muestran como sinónimos de la industria bancaria.](/tableau/current/es-es/pro/desktop/es-es/Img/ask_data_value_synonyms_expanded.png)
    
    **Consejo**: Para ayudar a “Pregunte a los datos” (Ask Data) a interpretar mejor las preguntas de los usuarios, haga que los sinónimos de los valores de campo sean únicos y breves.

## Añadir sinónimos para varias fuentes de datos

Cuando un campo o valor tiene un uso similar en toda la organización, use funciones de datos para aplicar los mismos sinónimos en varias fuentes de datos. Por ejemplo, las funciones de datos son una gran opción si cada filial utiliza los mismos nombres para los departamentos de negocio o si las líneas de productos tienen un conjunto uniforme de subproductos.

El uso de funciones de datos para sinónimos ahorra mucho tiempo, ya que le permite gestionarlos de forma centralizada en Tableau Cloud o Tableau Server. En Pregunte a los datos, puede publicar nuevas funciones de datos y aplicar las que ya haya creado en Pregunte a los datos o [Tableau Prep](https://help.tableau.com/current/prep/es-es/prep_validate_data.htm).

### Publicar sinónimos en una nueva función de datos

1. Siga los pasos para [agregar sinónimos de nombre y valor de campo](#Add) para una fuente de datos específica.
2. En el menú Función de datos, seleccione Publicar función de datos.
3. Escriba el nombre de la función y haga clic en Publicar.

### Aplicar sinónimos de una función de datos existente

**Nota:** Al aplicar funciones de datos existentes, solo puede seleccionar aquellas en las que tenga permiso de acceso.

1. Vaya a [la pestaña Pregunte a los datos para obtener una fuente de datos o una lente individual](https://help.tableau.com/current/pro/desktop/es-es/ask_data_optimize.htm#Changing).
2. Sitúe el cursor sobre un campo de datos a la izquierda y haga clic en el icono Editar detalles de campo (un lápiz).
    
    ![Una lista de campos con el icono de edición junto a un valor.](/tableau/current/es-es/pro/desktop/es-es/Img/ask_data_synonyms.png)
3. En el menú Función de datos, seleccione Aplicar función de datos.
4. Introduzca términos de búsqueda para reducir la lista de funciones. A continuación, seleccione una función de la lista y haga clic en Aplicar.  
    
    Los sinónimos de la función aparecen atenuados, pero puede [editarlos en la página central de la función de datos](#Edit).
    
    ![Una ventana de detalles de campo que muestra sinónimos de "industria".](/tableau/current/es-es/pro/desktop/es-es/Img/ask_data_role_synonyms.png)
    
    Los sinónimos atenuados deben editarse en la página de la función de datos. En este ejemplo, "Área" proviene de una función de datos, mientras que "Vertical" es específica de la fuente de datos actual.

### Cambiar o eliminar una función de datos aplicada

**Nota:** No puede cambiar las funciones de datos integradas para campos geográficos como país, estado, provincia o ciudad.

1. Vaya a [la pestaña Pregunte a los datos para obtener una fuente de datos o una lente individual](https://help.tableau.com/current/pro/desktop/es-es/ask_data_optimize.htm#Changing).
2. Sitúe el cursor sobre un campo de fuente de datos a la izquierda y haga clic en el icono Editar detalles de campo ![Icono de lápiz.](/tableau/current/es-es/pro/desktop/es-es/Img/ask_data_edit_pencil.png).
3. Haga clic en el nombre de la función de datos aplicada actualmente y seleccione Aplicar una función de datos diferente o Eliminar función de datos.
    
    ![Una ventana que muestra los detalles de las funciones de datos para el campo Industria.](/tableau/current/es-es/pro/desktop/es-es/Img/ask_data_role_menu.png)

### Editar sinónimos de valores o nombre de campo para una función de datos

1. Vaya a [la pestaña Pregunte a los datos para obtener una fuente de datos o una lente individual](https://help.tableau.com/current/pro/desktop/es-es/ask_data_optimize.htm#Changing).
2. Sitúe el cursor sobre un campo de fuente de datos a la izquierda y haga clic en el icono Editar detalles de campo ![Icono de lápiz.](/tableau/current/es-es/pro/desktop/es-es/Img/ask_data_edit_pencil.png).
3. Haga clic en el nombre de la función de datos aplicado actualmente y seleccione Ver función de datos.
4. En la página central de la función de datos, haga lo siguiente:
    - Para editar sinónimos para el nombre de campo, haga clic en la sección Sinónimos, en la parte superior. A continuación, agregue o quite sinónimos en el cuadro de texto y haga clic en Guardar.
        
        ![La interfaz de usuario de sinónimos con un icono de edición.](/tableau/current/es-es/pro/desktop/es-es/Img/ask_data_role_browser.png)
    - Para editar sinónimos para los valores de campo, haga clic en el icono de lápiz situado junto a Valores.
        
        ![El icono de edición para los valores de la función de datos.](/tableau/current/es-es/pro/desktop/es-es/Img/ask_data_role_value_pencil.png)
        
        A continuación, edite los valores en la columna Sinónimos y haga clic en Guardar. Para campos con listas largas de valores, utilice el cuadro de búsqueda a la derecha para reducir el número de elementos.
        
        ![Una tabla que enumera valores con sus sinónimos.](/tableau/current/es-es/pro/desktop/es-es/Img/ask_data_role_value_edit.png)