---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: bea60eb2fc4c8a85a0b7239d12cc52699c7e38d0c0d07f70b79ff20622e427de
title: Solución de problemas de pronóstico
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/public/desktop/forecast_troubleshoot.md
canonical_url: https://help.tableau.com/current/public/desktop/es-es/forecast_troubleshoot.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7a7118c225e3ef9356f4ff896c1a2df856a6a744ff0298b247f05faea638e29e
description: Troubleshoot forecasting issues, including null forecasts.
products:
  - Tableau Desktop
  - Tableau Public
---
[Saltar al contenido principal](#main-content)

# Solución de problemas de pronóstico

Este tema aborda algunos problemas que pueden surgir al utilizar un pronóstico en Tableau.

## Pronósticos nulos

Un pronóstico nulo aparece cuando está utilizando un pronóstico y modifica la vista de una forma que no es compatible con el pronóstico. La señal más obvia de que tiene un pronóstico nulo es que no aparece ningún dato de pronóstico en su vista y se muestra el texto No hay pronóstico. Sitúe el cursor sobre este mensaje para averiguar por qué Tableau no puede crear un pronóstico:

![No se puede calcular un pronóstico porque no se seleccionó la opción "Rellenar los valores faltantes con ceros".](/tableau/current/es-es/public/desktop/es-es/Img/forecast_null_indicator2.png)

Otra señal es que el campo Indicador de pronóstico en la tarjeta Marcas muestra valores Reales, pero no valores de estimación:

![Un cuadrado azul representa los datos reales en un indicador de pronóstico.](/tableau/current/es-es/public/desktop/es-es/Img/forecast_null_indicator.png)

Para diagnosticar un pronóstico nulo, abra el cuadro de diálogo Describir pronóstico en el menú Análisis (**Análisis >** **Pronóstico >** Describir pronóstico) para ver el mensaje de error. Luego, consulte [Cómo solucionar errores de pronóstico](https://help.tableau.com/current/public/desktop/es-es/forecast_resolve_errors.htm) para ver una solución recomendada.

Tableau también muestra el mensaje de error en el cuadro de diálogo Opciones de pronóstico (**Análisis >** **Pronóstico >** Opciones de pronóstico).

Debido a que no se puede calcular un pronóstico para una serie de tiempo con valores de fecha nulos en medio, las acciones que filtran los datos, ya sea de manera explícita o implícita, pueden generar un pronóstico nulo. Los comandos Mantener solamente y Excluir en la descripción emergente son ejemplos de las acciones que pueden filtrar datos de forma implícita. En algunos casos, estos comandos se eliminan cuando aparece un pronóstico. Por ejemplo, si tiene una serie de tiempo de ventas para cada trimestre desde el 2008 hasta el 2012 y excluye el valor de Ventas del segundo trimestre del 2010, obtendrá un pronóstico Nulo porque la serie de tiempo es irregular. Si en lugar de eso excluye el primer trimestre del 2008, acortará la serie de tiempo pero mantendrá su regularidad. De modo que aún es posible obtener un pronóstico válido.