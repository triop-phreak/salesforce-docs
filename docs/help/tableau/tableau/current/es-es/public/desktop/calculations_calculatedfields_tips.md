---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ad8af1f3684579990cf87a0ea7ec7405eeb66ad54c2ad326b8fae6a0c38d387e
title: Consejos para trabajar con campos calculados en Tableau
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/public/desktop/calculations_calculatedfields_tips.md
canonical_url: https://help.tableau.com/current/public/desktop/es-es/calculations_calculatedfields_tips.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3ebe1aca9209ff5238a46662f15014a1eebaf859f5bf582db15922d521cbcbfe
description: Tips for working efficiently in the Tableau calculation editor, including drag-and-drop and auto-complete.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Saltar al contenido principal](#main-content)

# Consejos para trabajar con campos calculados en Tableau

Para ayudarle a ser más eficiente al crear y editar campos calculados en Tableau, este artículo ofrece varios consejos para trabajar en el editor de cálculo.

**Nota**: Los gifs de este tema muestran una versión anterior de la interfaz de usuario. El panel **Datos** ya no indica Dimensiones y Medidas.

## Arrastrar y soltar campos en el editor de cálculo

Al crear campos en el editor de cálculo, puede arrastrar los campos existentes desde el panel Datos hasta el editor en cualquier momento.

![Crear un campo calculado en Tableau.](/tableau/current/es-es/public/desktop/es-es/Img/calcs_tips1.gif)

## Arrastrar y soltar fórmulas del editor de cálculo al panel Datos

Al escribir un cálculo en el editor de cálculo, puede resaltar toda la fórmula o una parte de ella y arrastrarla al panel Datos para crear un nuevo campo calculado. Después puede cambiar el nombre del campo escribiendo un nombre. Para obtener más información, consulte [Cálculos específicos](https://help.tableau.com/current/public/desktop/es-es/calculations_calculatedfields_adhoc.htm).

![Crear un campo calculado en Tableau.](/tableau/current/es-es/public/desktop/es-es/Img/calcs_tips2.gif)

## Usar la referencia de funciones en el editor de cálculo

Al escribir un cálculo en el editor de cálculo, puede usar la referencia de funciones para explorar todas las funciones disponibles en Tableau.

**Para abrir la referencia de funciones:**

En el editor de cálculo, haga clic en el icono de triángulo en la esquina superior derecha del editor.

![Crear un campo calculado con operadores en Tableau.](/tableau/current/es-es/public/desktop/es-es/Img/calcs_tips7.gif)

Para añadir una función de la referencia a la fórmula:

en la referencia de función, haga doble clic en una función.

![Crear un campo calculado con operadores en Tableau.](/tableau/current/es-es/public/desktop/es-es/Img/calcs_tips3.gif)

## Aprovechar la finalización automática para fórmulas

Cuando escribe una fórmula en el editor de cálculo, Tableau sugiere opciones para completar elementos de la fórmula. Tableau sugiere funciones, campos en la fuente de datos, parámetros, conjuntos y agrupaciones que contengan la cadena que escribe o que empiecen por ella. La lista de sugerencias se actualiza mientras escribe.

Para añadir un elemento de finalización automática a una fórmula:

presione Intro en el teclado para seleccionar la sugerencia resaltada. Puede usar las flechas arriba y abajo del teclado para desplazarse por los elementos de la lista de finalización automática.

![Crear un campo calculado con operadores en Tableau.](/tableau/current/es-es/public/desktop/es-es/Img/calcs_tips4.gif)

## Arrastrar cálculos de tabla al editor de cálculo para editarlos

Al crear un cálculo de tabla, puede arrastrarlo al editor de cálculo para revisar o modificar la fórmula.

**Para editar el cálculo de tabla en el editor de cálculo:**

1. En el menú **Análisis**, seleccione **Crear campo calculado...**
2. Desde la hoja de trabajo, arrastre el cálculo de tabla al editor de cálculo.
3. Cuando haya terminado, haga clic en Aceptar.

![Crear un campo calculado en Tableau.](/tableau/current/es-es/public/desktop/es-es/Img/calcs_tips5.gif)

## Cambiar el tamaño de texto en el editor de cálculo

Cuando crea o edita cálculos puede ajustar el tamaño del texto en el editor de cálculo.

**Para aumentar el tamaño de texto en el editor de cálculo:**

Presione las teclas `CTRL` y `+` en el teclado (`Command +` en un Mac).

**Para disminuir el tamaño de texto en el editor de cálculo:**

Presione las teclas `CTRL` y `-` en el teclado (`Command -` en un Mac).

**Nota:** El tamaño de texto se conserva hasta que cierra el editor. La próxima vez que abre el editor, el texto tendrá el tamaño predeterminado.

## Ver qué hojas están usando un campo calculado

Cuando edita un campo calculado, puede hacer clic en **Hojas afectadas** para ver qué otras hojas usan el campo. Estas hojas también se actualizarán cuando confirme los cambios.

![Signo de cálculo de ganancias que se muestra con una advertencia que indica que los cambios en el cálculo podrían cambiar las hojas 2 y 4.](/tableau/current/es-es/public/desktop/es-es/Img/calcs_tips6.png)

## Dar formato a números y fechas

> [!TIP]
> 
> **Consejo**: A veces no es necesario un cálculo, solo aplicar algún formato.

Hay ocasiones en las que un valor numérico o de fecha será correcto pero no aparece como le gustaría. Por ejemplo, una fecha que se muestra como 02/02/2027 en lugar de 27 de febrero. Esto no necesita un cálculo de fecha para solucionarlo. En cambio, [aplique formato a la fecha](https://help.tableau.com/current/pro/desktop/es-es/dates_custom_date_formats.htm) con el aspecto que desee.  

De manera similar, los resultados de la función `ROUND()` a veces puede mostrarse de forma extraña debido a los detalles de la fuente de datos. Para controlar cómo aparecen los resultados, [establezca el formato del número](https://help.tableau.com/current/pro/desktop/es-es/formatting_specific_numbers.htm) para especificar el número de puntos decimales.