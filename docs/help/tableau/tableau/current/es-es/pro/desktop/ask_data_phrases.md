---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0e9b603b06966d625ee9e0b5e83a6af8fab4095d988ea40393ffc13633fed019
title: Funciones analíticas que admite “Pregunte a los datos” (Ask Data)
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/pro/desktop/ask_data_phrases.md
canonical_url: https://help.tableau.com/current/pro/desktop/es-es/ask_data_phrases.htm
source_site: help.tableau.com
content_type: documentation
content_hash: cc21161fb6316e50b682200e79a33079bcbae09da2521f8001edb36794ae9e7d
description: Cambios importantes para Pregunte a los datos y Métricas
products:
  - Tableau Server
  - Tableau Cloud
---
[Saltar al contenido principal](#main-content)

# Funciones analíticas que admite “Pregunte a los datos” (Ask Data)

**Cambios importantes para Pregunte a los datos y Métricas**

Las funcionalidades Pregunte a los datos y Métricas de Tableau se retiraron de Tableau Cloud en febrero de 2024 y de Tableau Server en la versión 2024.2. Con los avances en las tecnologías del lenguaje natural, estamos desarrollando una interfaz mejorada que hará que sea más fácil hacer preguntas sobre sus datos y estar al tanto de los cambios. Para obtener más información, consulte [Cómo Tableau AI y Tableau Pulse están reinventando la experiencia de los datos.](https://www.tableau.com/es-es/blog/tableau-pulse-and-tableau-gpt)

“Pregunte a los datos” (Ask Data) admite las principales funciones analíticas de Tableau, como agregación, agrupación, ordenación, filtro numérico y filtro categórico.

**Nota:** “Pregunte a los datos” (Ask Data) necesita frases analíticas en inglés, pero funciona correctamente con datos en otros idiomas. Por ejemplo, podría preguntar "how many pedidos where fruta is manzanas" si dispone de datos en español sobre pedidos de fruta para una tienda de comestibles.

### Agregaciones

Algunas de las frases de agregación que se emplean con “Pregunte a los datos” (Ask Data) son “Sum of Ventas” (suma de Ventas), “Average Garancias” (promedio de Ganancias) o “Count of Clientes” (conteo de Clientes). También puede usar sinónimos comunes para estos términos, como “mean” para promedio o “cnt” para conteo.

- Sum (suma)
- Average (promedio)
- Median (mediana)
- Count (conteo)
- Distinct count (conteo de valores distintos)
- Minimum (mínimo)
- Maximum (máximo)

### Agrupación

En las frases de agrupación se incluye la palabra “by” (por), con ejemplos como “by Región” (por Región) o “by Ventas” (por Ventas).

Esta expresión equivale a colocar una dimensión o medida no agregada en el estante Columnas o Filas mientras se crea una visualización estándar de Tableau.

### Ordenación

Algunos ejemplos de frases de ordenación son “sort Productos in ascending order by sum of Ganancias” (ordenar Productos en orden ascendente por la suma de Ganancias) o “sort Nombre de cliente in alphabetical order” (ordenar Nombre de cliente alfabéticamente). También puede usar sinónimos como “from smallest” (empezando por el menor) para aplicar un orden ascendente y “from largest” (empezando por el mayor) para un orden descendente.

- Ascending (ascendente)
- Descending (descendente)
- Alphabetical (alfabético)

### Filtros numéricos

“Pregunte a los datos” (Ask Data) le permite filtrar los datos para obtener el intervalo numérico que desea y, después, [ajustar ese intervalo según convenga](https://help.tableau.com/current/pro/desktop/es-es/ask_data.htm#Customize_fields). Algunos ejemplo de frases son “sum of Ventas at least $2000” (suma de Ventas de 2000 dólares como mínimo) o “prices between $10 and $20” (precios entre 10 y 20 dólares).

- At least (como mínimo)
- At most (como máximo)
- Between (entre)

### Límites numéricos (valores superiores e inferiores)

Puede ver rápidamente los valores superiores e inferiores de un campo con frases como “top 10 Coches sold last year” (los 10 Coches más vendidos el año pasado) o “bottom Región by average Ganancias” (Región inferior por promedio de Ganancias).

- Top (superior\[es\])
- Bottom (inferior\[es\])

“Pregunte a los datos” (Ask Data) también admite términos comunes que los usuarios suelen usar con los datos, como “low” (bajo), “high” (alto), “lowest” (el más bajo) y “highest” (el más alto). En los campos basados en divisa, puede usar sinónimos para estos términos, como “cheap” (precio bajo) para “low” y “expensive” (precio alto) para “high” (por ejemplo, “show me the cheapest Casas in Ballard” \[muéstrame las Casas más económicas en Ballard\]).

### Filtros categóricos para valores de texto

Los filtros categóricos le permiten acotar los datos para ver los valores de texto específicos que le interesan. Estos son ejemplos de cada tipo de filtro:

- Is (es; por ejemplo, Estado is “Ohio” \[Estado es “Ohio“\])
- Is not (no es; por ejemplo, Estado is not “Ohio” \[Estado no es “Ohio”\])
- Starts with (empieza por; por ejemplo, Estado starts with “O” \[Estado empieza por “O”\])
- Ends with (termina en; por ejemplo, Estado ends with “O” \[Estado termina por “O”\])
- Contains (contiene; por ejemplo, Estado contains “O” \[Estado contiene “O”\])
- Does not contain (no contiene; por ejemplo, Estado does not contain “hi” \[Estado no contiene “hi”\])

### Filtros de tiempo

“Pregunte a los datos” (Ask Data) admite filtros de tiempo con frases como “Ventas in the last 10 years” (Ventas en los últimos 10 años) o “Ganancias between 2012 and 2014” (Ganancias entre 2012 y 2014). Puede usar sinónimos de las frases que se indican a continuación y, por ejemplo, sustituir “starting at” por “starts in” (comienza en).

- In (en; seguido de una fecha específica)
- Previous (anterior)
- Last (último)
- Following (seguido por)
- Next (siguiente)
- Between (entre)
- Starting at (comienza en)
- Ending at (termina en)

**Consejo:** También puede [comparar las diferencias a lo largo del tiempo](https://help.tableau.com/current/pro/desktop/es-es/ask_data.htm#Compare) con los cálculos de tablas.