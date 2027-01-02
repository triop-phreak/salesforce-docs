---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9d8f754e94a9eaf002440f63393303f43d227aa178fcec959c0765cd549c0e9e
title: Solución de problemas de pronóstico
collection: tableau
version: next
locale: es-es
portal_url: https://docs.salesforce.com/tableau/next/es-es/pro/desktop/forecast_troubleshoot.md
canonical_url: https://help.tableau.com/v0.0/pro/desktop/es-es/forecast_troubleshoot.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c656ceadc66815359e545f8370aef7b017f20a6f534c1b27c2de2a7485f710c7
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

![No se puede calcular un pronóstico porque no se seleccionó la opción "Rellenar los valores faltantes con ceros".](/tableau/next/es-es/pro/desktop/es-es/Img/forecast_null_indicator2.png)

Otra señal es que el campo Indicador de pronóstico en la tarjeta Marcas muestra valores Reales, pero no valores de estimación:

![Un cuadrado azul representa los datos reales en un indicador de pronóstico.](/tableau/next/es-es/pro/desktop/es-es/Img/forecast_null_indicator.png)

Para diagnosticar un pronóstico nulo, abra el cuadro de diálogo Describir pronóstico en el menú Análisis (**Análisis >** **Pronóstico >** Describir pronóstico) para ver el mensaje de error. Luego, consulte [Cómo solucionar errores de pronóstico](https://help.tableau.com/v0.0/pro/desktop/es-es/forecast_resolve_errors.htm) para ver una solución recomendada.

Tableau también muestra el mensaje de error en el cuadro de diálogo Opciones de pronóstico (**Análisis >** **Pronóstico >** Opciones de pronóstico).

Debido a que no se puede calcular un pronóstico para una serie de tiempo con valores de fecha nulos en medio, las acciones que filtran los datos, ya sea de manera explícita o implícita, pueden generar un pronóstico nulo. Los comandos Mantener solamente y Excluir en la descripción emergente son ejemplos de las acciones que pueden filtrar datos de forma implícita. En algunos casos, estos comandos se eliminan cuando aparece un pronóstico. Por ejemplo, si tiene una serie de tiempo de ventas para cada trimestre desde el 2008 hasta el 2012 y excluye el valor de Ventas del segundo trimestre del 2010, obtendrá un pronóstico Nulo porque la serie de tiempo es irregular. Si en lugar de eso excluye el primer trimestre del 2008, acortará la serie de tiempo pero mantendrá su regularidad. De modo que aún es posible obtener un pronóstico válido.