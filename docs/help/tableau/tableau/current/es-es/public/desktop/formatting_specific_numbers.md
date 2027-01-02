---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 91138cb755edc4e93c08a9d42d507e820ea826c96e60f36a8cb2459dcc3a1912
title: Dar formato a números y a valores nulos
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/public/desktop/formatting_specific_numbers.md
canonical_url: https://help.tableau.com/current/public/desktop/es-es/formatting_specific_numbers.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 82d16111944de686cfb8549d931a07eae886e8c2d3787b6b37d77f9dab9ba38c
description: Format numbers and null values, including custom number formats and currency.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Saltar al contenido principal](#main-content)

# Dar formato a números y a valores nulos

Puede especificar el formato de los valores numéricos que se muestran en su visualización, incluidas medidas, dimensiones, parámetros, campos calculados y etiquetas de eje.Al especificar un formato de número, puede seleccionar entre un conjunto de formatos estándar, como número, moneda, científico y porcentaje.También puede definir un formato de número personalizado, con la opción de incluir caracteres especiales.

Cuando una medida contiene valores nulos, puede usar el formato para manejar los valores nulos de una manera diferente, como reemplazar los valores nulos con ceros u ocultarlos.

## Para Tableau Desktop

### Especificar un formato de número

1. Haga clic con el botón derecho (Control-clic en Mac) en un número de la vista y seleccione Formato.
2. En el panel Formato, haga clic en el menú desplegable Números.
3. Seleccione un formato de número.
    
    Algunos formatos requieren ajustes adicionales.Por ejemplo, si selecciona Científico, también debe especificar el número de posiciones decimales.
    
    ![Panel de formato con opciones para seleccionar cuántos puntos decimales deben tener los números científicos.](/tableau/current/es-es/public/desktop/es-es/Img/numbers1.png)

A continuación se muestran los formatos de número y las opciones asociadas que hay disponibles en Tableau.

<table class="table--plain"><tbody><tr><td style="text-align: center;">FORMATO DE NÚMERO</td><td style="text-align: center;">OPCIONES DE FORMATO</td></tr><tr><td><b>Automático</b>: el formato se selecciona automáticamente según el formato especificado por la fuente de datos o los datos contenidos en el campo.</td><td>Ninguno.</td></tr><tr><td><b>Número (estándar)</b>: el formato se basa en la configuración regional seleccionada.</td><td><b>Configuración regional</b>: el formato del número cambia según la ubicación geográfica seleccionada.</td></tr><tr><td><b>Número (personalizado)</b>: el formato se personaliza según su elección.</td><td><p><b>Posiciones decimales</b>: el número de posiciones decimales que se mostrarán.</p><p><b>Valores negativos</b>: cómo se muestran los valores negativos.</p><p><b>Unidades</b>: el número se muestra en las unidades especificadas.Por ejemplo, si el número es 20 000 y las unidades son millares, el número se mostrará como 20K.</p><p><b>Prefijo/sufijo:</b> caracteres que preceden y siguen cada número mostrado.</p><p><b>Incluir separadores de miles</b>: si el número muestra separadores cada mil (ejemplo: 100 000 o 100000).</p></td></tr><tr><td><b>Moneda (estándar)</b>: el formato y el símbolo de la moneda se basa en la configuración regional seleccionada.</td><td><b>Configuración regional</b>: el formato de la moneda se basa en la ubicación geográfica seleccionada.</td></tr><tr><td><b>Moneda (personalizado)</b>: el formato y el símbolo de moneda se personalizan según su elección.</td><td><p><b>Posiciones decimales</b>: el número de posiciones decimales que se mostrarán.</p><p><b>Valores negativos</b>: cómo se muestran los valores negativos.</p><p><b>Unidades</b>: el número se muestra en las unidades especificadas.Por ejemplo, si el número es 20 000 y las unidades son miles, el número se mostrará como 20K.</p><p><b>Prefijo/sufijo:</b> caracteres que preceden y siguen cada número mostrado.</p><p><b>Incluir separadores de miles</b>: si el número muestra separadores cada mil (ejemplo: 100 000 o 100000).</p></td></tr><tr><td><b>Científico</b>: los números se muestran en notación científica.</td><td><b>Decimal</b>: la cantidad de decimales que se debe mostrar.</td></tr><tr><td><b>Porcentaje</b>: los números se muestran como un porcentaje con el símbolo de porcentaje.El valor 1 se interpreta como 100% y 0, como 0%</td><td><b>Decimal</b>: la cantidad de decimales que se debe mostrar.</td></tr><tr><td><b>Personalizado</b>: el formato se basa completamente en lo especificado en las opciones de formato.</td><td><b>Personalizado</b>: escriba el formato que desea usar, incluidos caracteres especiales (opcional).Consulte la sección “Definir un formato de número personalizado” de este tema para obtener más información.</td></tr></tbody></table>

### Escalar valores automáticamente

Con el token `[scale]`, puede formatear cadenas de números personalizadas para escalar valores dinámicamente y agregar los sufijos del Sistema Internacional de Unidades (SI) apropiados en función de su magnitud.

Este token es ideal cuando un solo campo abarca múltiples magnitudes (como miles y millones), lo que garantiza que cada valor se muestre claramente en un formato legible, evitando la necesidad de una unidad uniforme en toda la columna.

Mientras que las Unidades de visualización (como Miles, Millones o Miles de millones) imponen una única unidad fija en todos los valores de un campo, el token `[scale]` aplica un escalado dinámico por valor individual.

- **Unidades de visualización**: Óptimo para aplicar unidades uniformes en todos los números.
- **Token `[scale]`**: es mejor para el formato adaptable de nivel de valor dentro de un solo campo.

#### Cómo funciona el token `[scale]`

Aplicar `[scale]` a un formato personalizado desencadena el siguiente proceso:

- Tableau evalúa cada punto de datos individualmente.
- Los valores se dividen por potencias de 1000, según corresponda.
- La salida se adjunta con un sufijo SI coincidente.

#### Ejemplos de formato de valor escalado

Usando 0.0`[scale]`:

- 12 se representa como 12.0
- 1000 se renderiza como 1.0k
- 1 500 000 se renderiza como 1.5M
- 2 300 000 000 se renderiza como 2.3G
- 0.004 se representa como 4.0m

#### Usar `[scale]` en una cadena de valor personalizado

1. Haga clic con el botón derecho (o control-clic en macOS) en el número objetivo en su vista y seleccione Formato.
2. Vaya al panel Formato, abra el menú desplegable Números y seleccione Personalizado.
3. Inserte el token `[scale]` en el cuadro de entrada Formato (por ejemplo, `0.0[scale]`).

#### Notas importantes sobre los sufijos y las unidades

- `[scale]` utiliza prefijos SI estándar, incluidos `k`, `M`, `G`y `T` para números más grandes, y `m`, `µ`y `n` para números más pequeños.
- Los prefijos de unidades SI difieren de las etiquetas de Unidades de visualización estándar.Por ejemplo, 1 000 000 000 se muestra con `G` (giga) en lugar de `B` (miles de millones).
- El token `[scale]` se escribe directamente en la cadena de texto de formato de número personalizado.

### Definir un formato de número personalizado

Para aplicar un formato de número personalizado en su visualización:

1. Haga clic con el botón derecho (Control-clic en Mac) en un número de la vista y seleccione Formato.
2. En el panel Formato, haga clic en el menú desplegable Números y seleccione Personalizado.
3. En el campo Formato, defina sus preferencias de formato usando la siguiente sintaxis: `Positive number format;Negative number format;Zero values`.

Al definir su código de formato de número, tenga en cuenta que:

- Puede especificar el formato de hasta tres tipos de números en el siguiente orden: números positivos, números negativos y ceros.
- Cada tipo de número debe estar separado por un punto y coma (;).
- Si especifica solo un tipo de número, el formato de ese tipo se utiliza para todos los números.
- Si especifica dos tipos de números, el formato del primer tipo se aplica a los números positivos y ceros, mientras que el formato del segundo tipo se aplica a los números negativos.
- Si omite tipos en su código de formato de número, debe incluir un punto y coma (;) para cada uno de los tipos que faltan.

#### Ejemplos de formatos de número personalizados

Consulte la siguiente tabla para ver ejemplos de códigos de formato de número personalizado de uso común que puede usar en su visualización.

La sintaxis tiene tres partes: `<positive number format>;<negative number format>;<zero format>` separados por punto y coma.

<table class="table--plain"><tbody><tr><td style="text-align: center;">CASO DE USO</td><td><p style="text-align: center;">SINTAXIS DEL CÓDIGO NUMÉRICO</p></td><td style="text-align: center;">RESULTADO DEL EJEMPLO</td></tr></tbody><tbody><tr><td>Mostrar solo valores positivos</td><td><p>#,##; ;</p><p>(tenga en cuenta un espacio en blanco después del segundo y tercer punto y coma)</p></td><td>Valores positivos: 1234<br>Valores negativos: (solo se muestra el espacio en blanco)<br>Valores cero: (solo se muestra el espacio en blanco)</td></tr><tr><td>Mostrar solo valores negativos</td><td>;-#,##;</td><td>Valores positivos: (no se muestra nada)<br>Valores negativos: -1234<br>Valores cero: (no se muestra nada)</td></tr><tr><td>Mostrar solo valores cero</td><td>;;0;</td><td>Valores positivos: (no se muestra nada)<br>Valores negativos: (no se muestra nada)<br>Valores cero: 0</td></tr><tr><td>Ocultar valores cero</td><td>#,###;-#,###;;</td><td>Valores positivos: 1234<br>Valores negativos: -1234<br>Valores cero: (no se muestra nada)</td></tr><tr><td>Mostrar valores negativos entre paréntesis</td><td>#,###;(#,###);;</td><td>Valores positivos: 1234<br>Valores negativos: (1234)<br>Valores cero: (no se muestra nada)</td></tr><tr><td>Agregar un prefijo de carácter a un valor</td><td>$#,###.##;-$#,###.##;$0;</td><td>Valores positivos: $1234,56<br>Valores negativos: -$1234,56<br>Valores cero: $0</td></tr><tr><td>Agregar un sufijo de carácter a un valor</td><td>#%;-#%;0%;</td><td>Valores positivos: 12&nbsp;%<br>Valores negativos: -34&nbsp;%<br>Valores cero: 0&nbsp;%</td></tr><tr><td>Agregar descriptores de texto</td><td>"$"#,#" Surplus";"$"-##" Shortage"; "$"0;</td><td>Valores positivos: $1234 Excedente<br>Valores negativos: $-1234 Escasez<br>Valores cero: $0</td></tr></tbody></table>

Hay varias formas de personalizar el formato de su número para satisfacer sus necesidades.Para obtener más instrucciones y ejemplos de código, consulte [Pautas de revisión para personalizar un formato de número](https://support.microsoft.com/es-es/office/review-guidelines-for-customizing-a-number-format-c0a1d1fa-d3f4-4018-96b7-9c9354dd99f5) en Microsoft Knowledge Base.

**Nota:** Existen ligeras diferencias entre las opciones descritas por Microsoft y las disponibles en Tableau.Por ejemplo, los formatos de números personalizados que alinean el texto dentro de las columnas no son relevantes en Tableau.Además, los formatos de número personalizados para el texto del código de color no son aplicables porque puede aplicar color al texto mediante la tarjeta Marcas.Para más obtener más información sobre la aplicación de colores, consulte [Controlar la apariencia de las marcas en la vista](https://help.tableau.com/current/pro/desktop/es-es/viewparts_marks_markproperties.htm).Asegúrese de usar solo formatos de números personalizados que se apliquen en Tableau.

#### Incluir caracteres especiales en un formato de número personalizado

Uno de los beneficios del formato de número personalizado es la capacidad de incluir caracteres o símbolos especiales.Los símbolos pueden facilitar la comprensión rápida de las comparaciones entre medidas y cálculos en su visualización.

Por ejemplo, supongamos que desea mostrar una comparación mensual de las ganancias de tres de los productos más vendidos de su empresa.En lugar de usar la etiqueta estándar para mostrar que la ganancia de estos productos cambió +5 %, -2 % y 0 % desde el mes pasado, puede configurar el formato de número personalizado de la siguiente manera para mostrar estos cambios como ▲5 %,▼ 2%, y ►0.

![Formato de número personalizado definido mediante caracteres especiales](/tableau/current/es-es/public/desktop/es-es/Img/CustomNumberFormatCode.png)

### Definir el formato de número predeterminado para un campo

En el panel Datos, haga clic con el botón derecho (control-clic en un Mac) en el campo y seleccione Propiedades predeterminadas > Formato de número.

En el siguiente cuadro de diálogo, especifique el formato de número que quiera usar siempre que el campo se añada a la vista.El formato de número predeterminado se guarda con el libro de trabajo.Además, se exporta cuando exporta la información de la conexión.

**Nota:** Al aplicar formato a los números mediante el panel Formato, se sustituye cualquier formato de número que se aplique en otra parte.

### Dar formato a una medida como moneda

En la vista de la siguiente imagen se muestran las ganancias a lo largo del tiempo.Fíjese en que las cifras de ganancias del eje vertical no tienen formato de moneda.

![](/tableau/current/es-es/public/desktop/es-es/Img/FormattingNumbersDates_InitialView.png)

**Para aplicar formato de moneda a los números:**

1. Haga clic con el botón derecho en el eje Ganancias y seleccione **Formato**.
    
    ![](/tableau/current/es-es/public/desktop/es-es/Img/FormattingNumbersDates_FormatAxis.png)
2. En la pestaña Eje del panel Formato, en Escala, abra la lista desplegable **Números** y seleccione una de las siguientes opciones:
    
    **Moneda (estándar)** para añadir un signo de dólar y dos posiciones decimales a las cifras.
    
    ![](/tableau/current/es-es/public/desktop/es-es/Img/FormattingNumbersDates_FormatCurrency.png)
    
    **Moneda (personalizada)** para especificar el número de decimales, la manera de mostrar los valores negativos, las unidades, si se debe incluir un prefijo o un sufijo y si se debe incluir un carácter separador.

### Usar la configuración regional para especificar formatos de número

De forma predeterminada, Tableau utiliza la configuración regional y las opciones de idioma de su equipo para dar formato a los números.Pero puede definir otra configuración regional explícitamente en el panel **Formato**.

En los siguientes pasos se muestra cómo establecer la moneda alemana de Suiza utilizando la misma vista que en la sección anterior.

1. Haga clic con el botón derecho en el eje Ganancias y seleccione **Formato**.
2. En la pestaña Eje, en Escala, seleccione la lista desplegable **Números** y, luego, **Moneda (estándar)**.
3. En la lista desplegable **Configuración regional**, los elementos aparecen con el formato **Idioma (país)**.Para este ejemplo, seleccione **Alemán (Suiza)**.La vista se actualiza y muestra las cifras de ventas en francos suizos, con el formato del idioma alemán.

**Consejo:** puede cambiar la configuración de moneda predeterminada de manera que, cada vez que arrastre la medida Ganancias a una vista, se use la configuración que quiera.En el panel Datos, haga clic con el botón derecho en **Ganancias** (u otra medida monetaria) y seleccione **Propiedades predeterminadas** > **Formato de número**.A continuación, dé formato al campo tal y como se muestra más arriba.

### Dar formato a valores nulos

Cuando una medida contiene valores nulos, por lo general se trazan en una vista como cero.Sin embargo, a veces esto cambia la vista, por lo que puede que prefiera suprimir completamente los valores nulos.Puede aplicar formato a cada medida para controlar los valores nulos de una manera exclusiva.

**Para aplicar formato a los valores nulos de un campo específico:**

1. En la vista, haga clic con el botón derecho (Control-clic en Mac) en el campo que tiene el valor NULL y seleccione Formato.
2. Vaya a la pestaña **Panel**.
3. En el área Valores especiales, especifique si quiere que se muestren el valor NULL con un indicador en la esquina inferior derecha de la vista, trazarlo con un valor predeterminado (por ejemplo, cero para campos numéricos), ocultarlo y conectar la línea de cero u ocultarlo y truncar la línea para indicar que existe el valor NULL.
    
    ![Panel de formato con opciones sobre cómo mostrar valores nulos.](/tableau/current/es-es/public/desktop/es-es/Img/nullvalues3.png)
4. Si inserta texto en el campo **Texto**, aparecerá en la vista para el valor NULL cuando se activen las etiquetas de marca.Consulte [Mostrar y ocultar etiquetas de marca](https://help.tableau.com/current/pro/desktop/es-es/annotations_marklabels_showhideworksheet.htm#show-and-hide-individual-mark-labels).

**Nota:** El área Valores especiales no está disponible para las dimensiones ni las medidas discretas.

## Para Tableau Server o Tableau Cloud

### Especificar un formato de número

Al crear una vista en la web, puede especificar el formato de número de un campo que se utiliza en la vista.

1. En el modo de edición web, haga clic con el botón derecho en una medida de la vista y seleccione **Dar formato a número**.
    
    ![Menú contextual de medida con opción para formatear números.](/tableau/current/es-es/public/desktop/es-es/Img/format_numbers_web1.png)
2. En el cuadro de diálogo que aparece, seleccione un formato de número.
    
    Algunos formatos proporcionan ajustes adicionales.Por ejemplo, si selecciona Moneda, también puede especificar el número de decimales, las unidades y si desea incluir o no separadores (por ejemplo, comas).
    
    En este ejemplo, Sales (Ventas) tiene el formato Moneda sin decimales y la unidad Miles (K).Las cifras de ventas de la vista se actualizan con esta configuración, así como las etiquetas y las descripciones emergentes.
    
    ![Un menú desplegable con opciones para formatear números como automático, número estándar, número personalizado, moneda estándar, moneda personalizada, porcentaje, científico o personalizado.](/tableau/current/es-es/public/desktop/es-es/Img/format_numbers_web2.png)
    
    A continuación se muestran los formatos de número y las opciones asociadas que hay disponibles en Tableau.
    
    <table class="table--plain"><tbody><tr><td style="text-align: center;">FORMATO DE NÚMERO</td><td style="text-align: center;">OPCIONES DE FORMATO</td></tr></tbody><tbody><tr><td><b>Automático</b>: el formato se selecciona automáticamente según el formato especificado por la fuente de datos o los datos contenidos en el campo.</td><td>Ninguno.</td></tr><tr><td><b>Número (personalizado)</b>: el formato se personaliza según su elección.</td><td><p><b>Posiciones decimales</b>: el número de posiciones decimales que se mostrarán.</p><p><b>Unidades</b>: el número se muestra en las unidades especificadas.Por ejemplo, si el número es 20 000 y las unidades son miles, el número se mostrará como 20K.</p><p><b>Incluir separadores de miles</b>: si el número muestra separadores cada mil (ejemplo: 100 000 o 100000).</p></td></tr><tr><td><b>Moneda (personalizado)</b>: el formato y el símbolo de moneda se personalizan según su elección.</td><td><p><b>Posiciones decimales</b>: el número de posiciones decimales que se mostrarán.</p><p><b>Unidades</b>: el número se muestra en las unidades especificadas.Por ejemplo, si el número es 20 000 y las unidades son miles, el número se mostrará como 20K.</p><p><b>Incluir separadores de miles</b>: si el número muestra separadores cada mil (ejemplo: 100 000 o 100000).</p></td></tr><tr><td><b>Porcentaje (Personalizar)</b>: los números se muestran en forma de porcentaje con el símbolo de porcentaje.El valor 1 se interpreta como 100% y 0, como 0%</td><td><b>Posiciones decimales</b>: el número de posiciones decimales que se mostrarán.</td></tr><tr><td><b>Científico (Personalizar)</b>: los números se muestran en notación científica.</td><td><b>Posiciones decimales</b>: el número de posiciones decimales que se mostrarán.</td></tr></tbody></table>