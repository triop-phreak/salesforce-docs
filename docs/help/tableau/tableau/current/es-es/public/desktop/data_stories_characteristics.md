---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 93015daa192b857a2b2306913f8749a86449ec0b528d2473ba74eac65b8f3a6c
title: "Configurar los ajustes de Historia con datos de Tableau: Características"
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/public/desktop/data_stories_characteristics.md
canonical_url: https://help.tableau.com/current/public/desktop/es-es/data_stories_characteristics.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f58b19a5555b4e96dade37442511ada2322ce8278cfcc97492b4999ccaf47ba0
description: Feature retired.
products:
  - Tableau Cloud
  - Tableau Desktop
---
[Saltar al contenido principal](#main-content)

# Configurar los ajustes de Historia con datos de Tableau: Características

**Cambios importantes en las historias con datos de Tableau**

Historias con datos de Tableau se retiró en Tableau Desktop, Tableau Cloud, y Tableau Server en enero de 2025 (2025.1). Con los avances en las tecnologías del lenguaje natural, estamos desarrollando una interfaz mejorada que hará que sea más fácil hacer preguntas sobre sus datos y estar al tanto de los cambios. Para obtener más información, consulte [Cómo Tableau Pulse con Tableau AI está reinventando la experiencia de los datos.](https://www.tableau.com/es-es/blog/tableau-pulse-and-tableau-ai)

Dentro de su historia con datos de Tableau, puede configurar los ajustes de características para dar contexto a sus datos, de modo que obtenga historias más detalladas. Por ejemplo, en su historia puede especificar que en el contexto de las ventas, un número más alto es bueno. Pero en el contexto de las quejas de los clientes, un número más alto es malo.

## Usar características de dimensión y medida

El formato de su historia y número se ajusta en función de cuál sea la medida. De forma predeterminada, todos los escritores de su historia miden los valores como números, y su historia no realizará ningún cálculo adicional ni aplicará ninguna regla de representación especial.

1. [Agregar una historia con datos de Tableau a un dashboard](https://help.tableau.com/current/public/desktop/es-es/data_stories_create.htm).
2. Desde su dashboard, haga clic en el ícono de Configuración en la esquina superior izquierda de su objeto Historia con datos.
3. En el cuadro de diálogo Historia con datos, haga clic en la pestaña Características.
4. Configure su formato, como el tipo de número, los lugares decimales y los valores negativos.
5. Haga clic en Guardar.

## Obtenga más información sobre las características de las medidas

### Formato

Si los valores tienen el formato de Porcentajes, la historia escribe sobre diferencias de puntos porcentuales, en lugar de cambios porcentuales como lo haría una historia para valores numéricos. Cuando formatea un número como un Porcentaje en la pestaña Características, la Historia con datos multiplica el valor del número por 100 para crear el porcentaje que se muestra en su historia.

Si los valores tienen el formato Moneda, puede especificar su moneda preferida. También puede especificar el formato que desea para los valores grandes (números superiores a un millón), por ejemplo, 1,3 millones de dólares en lugar de 1 300 000,00 dólares.

Tanto para Números como para Moneda, puede especificar cómo desea que se escriban los valores grandes y los valores negativos. Si elige tener valores negativos escritos entre paréntesis, es posible que vea paréntesis anidados en su historia cuando el valor negativo se escribe en una frase entre paréntesis.

Cuando elige Formato de número, también puede especificar si desea que los números menores o iguales a 10 se escriban (en lugar de usar un número) en su historia.

Para lugares decimales, Dinámico es la opción predeterminada. Esto significa que la historia se redondea a diferentes lugares decimales dependiendo de qué tan grande o pequeño sea el número. Si el valor porcentual es menor que 10, entonces el número tiene dos decimales. Si el valor porcentual es mayor que 10, entonces el número se redondea al número entero más cercano. También puede especificar cuántos lugares decimales desea usar, que se usan de manera consistente a lo largo de su historia.

### Contenido

Puede asignar significado a valores más grandes. Por ejemplo, los valores más grandes para las ventas son buenos, pero los valores más grandes para las pérdidas son malos.

Además, puede elegir cómo agregar valores por suma o promedio. Se recomienda elegir el mismo método de agregación que está utilizando en la visualización. Para medidas de razón, elija Promedio y luego defina la razón seleccionando las medidas componentes de esa medida de razón. Las medidas que son componentes de una razón deben ser sumables.

![El menú de configuración se abre en la pestaña Características con el agregado establecido en promedio, la relación activada y una relación creada para ganancias y ventas.](/tableau/current/es-es/public/desktop/es-es/Img/data_stories_ratio.png)

Para medidas acumulativas (disponible solo para historias continuas), elija **Suma** y luego especifique que la medida ya es acumulativa. Las historias continuas escriben sobre el total de la medida a lo largo de la serie.

### Ordenar

Para ordenar los valores de dimensión, haga clic en el icono de flecha arriba/abajo para ordenar según los valores de tiempo más antiguos o más nuevos en su dimensión.

**Nota:** La clasificación de valores de dimensión está disponible solo para historias continuas.