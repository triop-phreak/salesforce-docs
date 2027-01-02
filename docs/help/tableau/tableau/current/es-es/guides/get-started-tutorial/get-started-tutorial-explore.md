---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ca0a666d704575e215e8543309f4c4864f7995bfa529f856f4cafdf0e8845c83
title: "Paso 4: Explorar los datos geográficamente"
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/guides/get-started-tutorial/get-started-tutorial-explore.md
canonical_url: https://help.tableau.com/current/guides/get-started-tutorial/es-es/get-started-tutorial-explore.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 93e47e5fed8fbac2440ecc1054ea8bde96b765be8c664c10a83950be1ba8e744
description: "Tutorial step 4: explore your data geographically by building a map view."
---
[Saltar al contenido principal](#main-content)

# Paso 4: Explorar los datos geográficamente

Ha creado una vista muy práctica que le permite revisar las ventas y las ganancias producto a producto a lo largo de varios años. Después de fijarse en las ventas de productos y en la rentabilidad de la zona South, decide buscar tendencias o patrones en esa región.

Como está buscando datos geográficos (el campo Region), tiene la opción de crear una vista de mapa. Las vistas de mapa son ideales para mostrar y analizar este tipo de información. Además, quedan genial.

Para este ejemplo, Tableau ya ha asignado funciones geográficas adecuadas a los campos País, CC. AA./Estado/Provincia/Dpto. y Código postal. El motivo es que reconoció que cada uno de estos campos contenía datos geográficos. Puede ponerse a crear directamente la vista de mapa.

Más información: Conocer las funciones geográficas

Tableau reconoce una gran variedad de datos geográficos comunes (por ejemplo, nombres de estados y ciudades). Cuando Tableau reconoce este tipo de datos, asigna de forma automática las funciones geográficas adecuadas a los campos, para que se conviertan en campos geográficos.

En el panel **Datos**, los campos geográficos tienen iconos de globo ![Icono de un globo que identifica campos de datos geográficos](/tableau/current/es-es/guides/get-started-tutorial/es-es/Img/gs_Explore16_24x13.png) al lado. Si se asigna una función geográfica a un campo, Tableau crea automáticamente una vista de mapa al agregar el campo a **Detalle** en la tarjeta Marcas. Más adelante veremos más sobre esto.

Si Tableau no reconoce los datos como geográficos, puede asignar manualmente una función geográfica a cada uno de los campos relevantes.

Hay varias funciones geográficas entre las que elegir:

- Aeropuerto
- Código de área (EE. UU.)
- CBSA/MSA (EE. UU.)
- Ciudad
- Distrito electoral (EE. UU.)
- País/región
- Provincia/Municipio/Condado
- NUTS Europa
- CC. AA./Estado/Provincia/Dpto.
- Código postal

  
![Una imagen de la asignación manual de funciones geográficas a los campos.](/tableau/current/es-es/guides/get-started-tutorial/es-es/Img/gs_Explore1.png)

## Crear una vista de mapa

Empiece de cero con una nueva hoja de trabajo.

1. Al final del libro de trabajo, haga clic en el icono **Nueva hoja de trabajo**.

![Resaltado del icono de nueva hoja de trabajo](/tableau/current/es-es/guides/get-started-tutorial/es-es/Img/gs_explore17.png)

Tableau conserva la hoja de trabajo anterior y crea una nueva para que pueda continuar explorando los datos sin perder su trabajo.

4. En el panel **Datos**, haga doble clic en **CC. AA./Estado/Provincia/Dpto.** para agregarlo a **Detalle** en la tarjeta Marcas.

Ya tiene una vista de mapa.

![un mapa simbólico de Canadá y los EE. UU. continentales](/tableau/current/es-es/guides/get-started-tutorial/es-es/Img/gs_explore3.png)

Más información: Hacer doble clic para agregar campos geográficos

Puede hacer doble clic en los campos para agregarlos rápidamente a la vista. Cuando hace doble clic en un campo geográfico, se agrega automáticamente a Detalles en la tarjeta Marcas, y se crea una vista de mapa con marcas para cada ubicación enumerada en el campo.

Como Tableau ya sabe que los nombres de estado son datos geográficos y la dimensión **CC. AA./Estado/Provincia/Dpto.** está asignada a la función geográfica CC. AA./Estado/Provincia/Dpto., Tableau crea automáticamente una vista de mapa.

Hay una marca para cada uno de los 48 estados de EE. UU. y provincias de Canadá contiguos en la fuente de datos. (Alaska y Hawaii no están incluidos en la fuente de datos, así que se quedan fuera).

Tenga en cuenta que el campo **País** también se agrega a la vista. Esto ocurre porque los campos geográficos en Muestra - Supertienda forman parte de una jerarquía. Los niveles superiores de la jerarquía se pueden agregar automáticamente como un nivel de detalle.

Además, los campos Latitud y Longitud generados se agregan a los estantes Columnas y Filas. Puede considerarlos como campos X e Y. Son esenciales para cuando quiera crear una vista de mapa, porque cada ubicación de los datos se asigna a un valor de latitud y de longitud. A veces, Tableau genera estos campos a partir de campos geográficos de sus datos. O sus datos pueden contener sus propios valores de latitud y longitud. En la Biblioteca de aprendizaje encontrará recursos para profundizar más en este tema.

Bien, una cosa es tener un interesante mapa que se centra en los 48 estados y Canadá pero, ¿se acuerda de que lo que quería era saber qué ocurría en la región Sur?

13. Arrastre **Region** al estante **Filtros** y, después, filtre solo por **South**. La vista de mapa amplía la región South, donde hay una marca para cada estado (11 en total).

Ahora le gustaría ver datos más detallados para esta región, así que empieza a arrastrar otros campos a la tarjeta Marcas:

15. Arrastre la medida **Sales** a **Color** en la tarjeta Marcas.
    
    ![Un mapa de 11 estados del sur de EE. UU. coloreado en varios tonos de azul](/tableau/current/es-es/guides/get-started-tutorial/es-es/Img/gs_explore2.png)

La vista se actualiza automáticamente a un mapa rellenado, donde cada estado está representado por un color según el total de ventas. Debido a que está explorando las ventas de productos, desea que sus ventas aparezcan en USD. Haga clic en el campo **Suma(Ventas)** en el la tarjeta **Marcas** y seleccione **Formato**. En Números, seleccione **Moneda**.

Cada vez que añade una medida continua que contiene número positivos (por ejemplo, Ventas) a Color en la tarjeta Marcas, el mapa rellenado con datos se vuelve azul. A los valores negativos se les asigna el naranja.

Puede que en ocasiones no quiera que el mapa sea azul. Quizá prefiera el verde o piense que ciertos datos no se deben representar de color azul, como en el caso de incendios forestales o atascos. Resultaría muy confuso.

No hay problema, puede cambiar la paleta de colores como hizo antes.

20. Haga clic en **Color** en la tarjeta Marcas y seleccione **Editar colores**.

Para este ejemplo, desea saber qué estados tienen buenos resultados en ventas y cuáles no.

22. En la lista desplegable Paleta, seleccione **Naranja-azul divergente** y cierre el cuadro de diálogo. Esto le permite ver rápidamente los estados que tienen peores resultados y los que tienen mejores resultados.

La vista se actualiza y tiene más o menos este aspecto:

![Un mapa con colores divergentes azul-naranja basado en las ventas totales para el estado](/tableau/current/es-es/guides/get-started-tutorial/es-es/Img/gs_Explore5.png)

Espere un momento: ¡Hay tanto naranja! ¿Qué ha ocurrido?

Los datos son correctos y, _técnicamente_, puede comparar los estados con peores resultados con respecto a los que tienen buenos resultados. ¿Pero hay algo más que no sabe?

¿Realmente las ventas en los estados naranjas son tan terribles o simplemente hay más personas en Florida que quieren comprar sus productos? Quizá en los estados que se muestran en naranja haya menos tiendas o estas sean más pequeñas. O quizá haya una mayor densidad de población en los estados que se muestran en azul, así que hay más gente para comprar los productos.

En cualquier caso, no quiere mostrar esta vista tal cual a su jefa porque no está convencido de que los datos estén transmitiendo información útil.

29. Haga clic en el icono **Deshacer** ![Icono de flecha que apunta hacia la izquierda.](/tableau/current/es-es/guides/get-started-tutorial/es-es/Img/gs_Explore22.png) de la barra de herramientas para volver a la vista azul que tanto le gustaba.

Sigue habiendo un problema con el color. Así todo parece perfecto, ¡ese es el problema!

A primera vista, parece que Florida es el estado con mejores resultados. Al situar el cursor sobre su marca, descubre que tiene un total de ventas de 89 474 dólares estadounidenses, comparado por ejemplo con South Carolina, cuyas ventas solo son 8482 dólares estadounidenses. Sin embargo, ¿ha resultado _rentable_ alguno de la región Sur?

32. Arrastre **Ganancias** a **Color** en la tarjeta Marcas para ver si encuentra una respuesta a esta pregunta.

![Un mapa con colores divergentes azul-naranja basado en las ganancias totales para el estado](/tableau/current/es-es/guides/get-started-tutorial/es-es/Img/gs_Explore6.png)

¡Así mejor! Puesto que a menudo las ganancias están formadas por valores positivos y negativos, Tableau selecciona automáticamente la paleta de colores divergentes Naranja-Azul para mostrar rápidamente los estados con ganancias negativas y con ganancias positivas.

Ahora se ve claramente que Tennessee, North Carolina y Florida tienen ganancias negativas, aunque pareciera que daban buenos resultados (incluso excelentes) en Sales. ¿Pero por qué? Encontrará la respuesta en el paso siguiente.

Compruebe su trabajo. Vea "Crear una vista de mapa" en acción

_Haga clic en la imagen para reproducirla_  

**Nota**: Es posible que los detalles de este gif no coincidan exactamente con lo que aparece en su pantalla.

Continuar con [Paso 5: Desglosar los detalles](https://help.tableau.com/current/guides/get-started-tutorial/es-es/get-started-tutorial-drilldown.htm).