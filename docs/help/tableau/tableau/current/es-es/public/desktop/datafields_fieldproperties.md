---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e2a99e4919cfd4f8108236a3e9bb817614122de73ca92288ee5a4e94ce031c3d
title: Editar la configuración predeterminada de los campos
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/public/desktop/datafields_fieldproperties.md
canonical_url: https://help.tableau.com/current/public/desktop/es-es/datafields_fieldproperties.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c72757dba4d6470706da7244790b393220b82901c9793ace5fbd5d0504416fa9
description: Edit default field settings like aggregation, number format, color, shape, and sort order.
products:
  - Tableau Desktop
---
[Saltar al contenido principal](#main-content)

# Editar la configuración predeterminada de los campos

Cuando arrastra campos a los estantes, los datos están representados como marcas en la vista. Al principio, los campos y sus marcas se muestran en función de la configuración predeterminada. Puede modificar esta configuración predeterminada haciendo clic en la flecha desplegable de un campo.

El menú Propiedades predeterminadas incluye las configuraciones predeterminadas de la agregación, los comentarios, el formato de número, el color, la forma y los totales (según el tipo de campo).

## Establecer la agregación predeterminada para una medida

Puede especificar una agregación predeterminada para cualquier medida. La agregación predeterminada se usará automáticamente la primera vez que se obtenga el total de la medida en la vista.

1. Haga clic con el botón derecho (Control + clic en un Mac) en cualquier medida en el panel Datos y seleccione Propiedades predeterminadas > Agregación.
2. En la lista Agregación, seleccione una agregación.
    
    ![Un menú desplegable muestra opciones de agregación de datos, como promedio, suma y recuento.](/tableau/current/es-es/public/desktop/es-es/Img/default_aggregation1.png)
    
    Independientemente de si especifica la agregación para un campo de un estante o la agregación predeterminada en el panel Datos, puede seleccionar entre varias agregaciones. Consulte [Agregación de datos en Tableau](https://help.tableau.com/current/public/desktop/es-es/calculations_aggregation.htm) para obtener más información sobre los diferentes tipos de agregación.

## Añadir comentarios predeterminados en campos específicos

Los campos pueden tener comentarios que los describan. Los comentarios aparecen en una descripción emergente en el panel Datos y en el cuadro de diálogo Campos calculados. Usar comentarios de campo puede resultar útil para dar más contexto a los datos en una fuente de datos. Los comentarios son especialmente útiles cuando se crea un libro de trabajo para que lo usen otros usuarios.

### Para añadir un comentario predeterminado en un campo

1. Haga clic con el botón derecho (Ctrl + clic en un Mac) en un campo del panel Datos y seleccione Propiedades predeterminadas > Comentario.
2. Escriba un comentario en el cuadro de diálogo siguiente. Los comentarios admiten formato de texto enriquecido que se representará en la descripción emergente.
    
    ![Ventana Editar comentario para el nombre del cliente, con un campo de texto editable.](/tableau/current/es-es/public/desktop/es-es/Img/comment2.png)
3. Cuando haya terminado, haga clic en Aceptar.
    
    Al situar el cursor por encima del campo en el panel Datos, verá el comentario.
    
    ![Cursor sobre el campo del nombre del cliente, mostrando el siguiente comentario: el nombre del cliente.](/tableau/current/es-es/public/desktop/es-es/Img/comment3.png)

Hay varias funcionalidades que pueden agregarse al comentario del campo, como información de relación y cálculos de tablas. Toda esta información se muestra en una descripción emergente unificada.

![](/tableau/current/es-es/public/desktop/es-es/Img/unified_tooltip.png "Descripción emergente de un campo con información sobre la relación, cálculos de tablas y un comentario de usuario")

## Definir el formato de número predeterminado

Puede configurar el formato de número predeterminado para los campos de fecha y número. Por ejemplo, le conviene mostrar siempre los valores de ventas como moneda mediante el signo de dólar estadounidense y dos decimales. Por otro lado, a lo mejor le conviene mostrar siempre Descuento como porcentaje.

Para configurar los formatos predeterminados, haga clic con el botón derecho (Control + clic en un Mac) en un campo de fecha o número y seleccione Formato de fecha o Formato de número en el menú Propiedades predeterminadas. Se abre un cuadro de diálogo en que especifica un formato predeterminado.

![Cambiar las propiedades predeterminadas de un campo.](/tableau/current/es-es/public/desktop/es-es/Img/field_defaultnumberformat.gif)

## Establecer el color predeterminado

Al usar una dimensión para codificar la vista por colores, se asignarán colores predeterminados a los valores del campo. Las codificaciones por color se comparten en varias hojas de trabajo que usan la misma fuente de datos para ayudar a crear muestras coherentes de sus datos. Por ejemplo, si define la región occidental como verde, será automáticamente verde en todas las otras vistas del libro de trabajo. Para establecer las codificaciones por color predeterminadas para un campo, haga clic con el botón derecho (Control + clic en un Mac) en el campo del panel Datos y seleccione Propiedades predeterminadas > Color.

Para obtener información sobre las propiedades de los colores y sobre cómo configurar y personalizar los colores en Tableau, consulte [Paletas de colores y efectos](https://help.tableau.com/current/public/desktop/es-es/viewparts_marks_markproperties_color.htm).

## Establecer la forma predeterminada

Al usar una dimensión para codificar la vista por forma, se asignan formas predeterminadas a los valores del campo. Las codificaciones por forma se comparten en varias hojas de trabajo que usan la misma fuente de datos para ayudar a crear muestras coherentes de sus datos. Por ejemplo, si define que los productos de Muebles se representen con una marca de cuadro, se cambiará automáticamente a una marca cuadrada en todas las vistas del libro de trabajo.

Para establecer las codificaciones por forma predeterminadas para un campo, haga clic con el botón derecho (Control + clic en Mac) en el campo del panel Datos y seleccione Propiedades predeterminadas > Forma.

## Establecer el criterio de ordenamiento predeterminado para los valores de un campo de categoría

Puede configurar un criterio de ordenamiento predeterminado para los valores dentro de un campo categórico de manera que, cada vez que use el campo en la vista, los valores se ordenen correctamente. Por ejemplo, digamos que tiene un campo Prioridad de orden que contiene los valores Alto, Medio y Bajo. Cuando los coloca en la vista, de manera predeterminada aparecerán como Alto, Bajo, Medio porque se muestran en orden alfabético. Puede configurar un orden predeterminado para que estos valores siempre aparezcan correctamente.

Para configurar el criterio de ordenamiento predeterminado, haga clic con el botón derecho en una dimensión (Control + clic en un Mac) y seleccione Propiedades predeterminadas > Ordenar. Luego use el cuadro de diálogo de orden para especificar un criterio de ordenamiento.

**Nota:** El criterio de ordenamiento predeterminado también controla cómo aparecen los valores de campo en un filtro de la vista.

## Otros artículos de esta sección