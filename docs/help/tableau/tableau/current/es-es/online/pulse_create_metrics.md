---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 607c6c878ce3ed991b57a851c0d16772ce078c04a6fd4bdfcfbbc7f01361cb90
title: Crear métricas con Tableau Pulse
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/online/pulse_create_metrics.md
canonical_url: https://help.tableau.com/current/online/es-es/pulse_create_metrics.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0ec16d4eca427bcb7d907fc6d3a80fe6705e19acaa41996499b4a7b410b4144a
description: Create metric definitions and metrics in Tableau Pulse.
products:
  - Tableau Cloud
---
[Saltar al contenido principal](#main-content)

# Crear métricas con Tableau Pulse

Tableau Pulse proporciona información sobre sus datos en función de las métricas que usted define.Después de crear una métrica, puede agregar miembros de su organización como seguidores, y recibirán un correo electrónico periódico o un resumen de Slack sobre sus datos.Este resumen muestra tendencias, valores atípicos y otros cambios, manteniendo a los seguidores al tanto sobre los datos relevantes para su trabajo.Para obtener más información sobre los datos, estos usuarios pueden investigar una métrica en Tableau Cloud y ver cómo los diferentes factores contribuyen a los cambios en los datos.Estos conocimientos les brindan la información que necesitan para tomar decisiones basadas en datos sin necesidad de realizar análisis complejos en Tableau.

![Página de inicio de Pulse](/tableau/current/es-es/online/es-es/Img/pulse_home.png)

## Definiciones de métricas y métricas

Detrás de cada métrica en Tableau Pulse hay una definición de métrica.Los espectadores interactúan con las métricas.Las definiciones de métricas especifican los metadatos principales de esas métricas.

![Relación principal-secundaria entre definiciones y métricas](/tableau/current/es-es/online/es-es/Img/pulse_metric_definition_diagram.png)

**Definiciones de métrica:** son el conjunto de metadatos que funciona como fuente única de información para todas las métricas relacionadas con él.Definido por un usuario con una función de sitio Creator, Administrador de sitio, Explorer o Explorer (puede publicar).La siguiente tabla proporciona un ejemplo de los metadatos capturados por una definición de métrica.

<table class="table--plain"><caption>Definición de métrica para ventas de Superstore</caption><tbody><tr><th>Campo de definición</th><th>Valor de ejemplo</th></tr><tr><td>Nombre</td><td>Ventas de Superstore</td></tr><tr><td>Medida y agregación</td><td>Suma de ventas</td></tr><tr><td>Dimensión de tiempo</td><td>Fecha de pedido</td></tr><tr><td>Comparado con</td><td>Año anterior</td></tr><tr><td>Filtros métricos ajustables</td><td>Región, Categoría</td></tr><tr><td>Formato de número</td><td>Divisa</td></tr><tr><td>Medida del objetivo de la fuente de datos</td><td>Objetivo de ventas</td></tr><tr><td>Granularidad de la medida del objetivo</td><td>Diaria</td></tr><tr><td>El valor que sube es</td><td>Favorable</td></tr></tbody></table>

**Métricas:** son los objetos interactivos que se encuentran frente a una definición.Se crea cuando los usuarios ajustan los filtros o las opciones de tiempo, lo que significa que puede haber muchas métricas basadas una definición.Los usuarios siguen y exploran métricas para obtener información.Las siguientes tablas proporcionan un ejemplo de las opciones configuradas para las métricas.Estas opciones se aplican además del valor principal especificado en la definición de métrica.

<table class="table--plain"><caption>Métrica para Ventas de Superstore: Tecnología</caption><tbody><tr><th>Opción de métrica</th><th>Valor de ejemplo</th></tr><tr><td>Periodo de tiempo</td><td>Trimestre hasta la fecha</td></tr><tr><td>Filtros</td><td>Categoría: Tecnología</td></tr><tr><td>Objetivo manual</td><td>80K</td></tr></tbody></table>

<table class="table--plain"><caption><p>&nbsp;</p><p>Métrica para Ventas de Superstore: Suministros de oficina</p></caption><tbody><tr><th>Opción de métrica</th><th>Valor de ejemplo</th></tr><tr><td>Periodo de tiempo</td><td>Año a la fecha</td></tr><tr><td>Filtros</td><td>Categoría: Material de oficina</td></tr><tr><td>Objetivo manual</td><td>200K</td></tr></tbody></table>

Para comenzar a utilizar Tableau Pulse, debe crear una definición de métrica que capture el valor principal del que desea realizar un seguimiento.En su nivel más básico, este valor es una medida agregada rastreada en función de una dimensión temporal.La definición también especifica opciones como las dimensiones por las que los espectadores pueden filtrar, la forma en que se formatea el valor y los tipos de información que se muestran.

Cuando crea esta definición, Tableau crea automáticamente una métrica inicial y lo redirige a la página de esa métrica.La métrica inicial creada para una definición no tiene filtros aplicados, pero cada vez que usted u otro miembro de su organización modifique los filtros de la métrica o las opciones de tiempo, Tableau Pulse creará una métrica adicional.

Las personas de su organización siguen métricas, no definiciones de métricas.Al seguir métricas individuales, obtienen información específica sobre las dimensiones que les importan.La definición existe para permitirle administrar los datos de métricas desde un único objeto principal.Si un campo de la fuente de datos cambia, puede actualizar la definición para reflejar este cambio, y todas las métricas basadas en esa definición también lo reflejarán.

Supongamos que es miembro de una organización de ventas y esa organización necesita realizar un seguimiento de las métricas en diferentes territorios y líneas de productos.En Tableau Pulse, crearía una definición de métrica que incluya el valor central de la suma de las ventas diarias con filtros de métricas ajustables para región y línea de productos.Luego, crearía métricas para cada región y línea de productos.Finalmente, agregaría miembros de su organización como seguidores a las métricas que cubren dónde y qué venden.

## ¿Qué hace que Tableau Pulse sea diferente?

Tableau Pulse presenta un forma simplificada de crear definiciones de métricas, de modo que con solo unas pocas selecciones, pueda crear una definición que normalmente requeriría cálculos complejos para su elaboración en la creación tradicional de visualizaciones de Tableau.Los miembros de su organización utilizan esa definición de métrica como punto de partida para hacer que las métricas sean relevantes para sus necesidades, dividiendo los datos en función de diferentes dimensiones u opciones temporales.Dado que la información sobre estas métricas se envía directamente a los seguidores, sus colegas obtienen los datos que necesitan en su flujo de trabajo.

Con Tableau Pulse, los usuarios tienen una forma sencilla y de autoservicio de participar en la exploración de datos guiada.Pueden hacer preguntas sugeridas para ver cómo las diferentes dimensiones afectan los datos.Esta exploración guiada complementa el análisis de forma libre que posibilita la experiencia de creación de visualizaciones tradicional de Tableau y permite a los usuarios que no están familiarizados con el análisis de Tableau comprender sus datos.

![Preguntas y respuestas sobre datos de métricas](/tableau/current/es-es/online/es-es/Img/pulse_qa.png)

Tenga en cuenta que, aunque algunas partes de Tableau Pulse son similares a otras funcionalidades de Tableau, Tableau Pulse combina métricas e información en una experiencia simplificada.En febrero de 2024, con el lanzamiento de Tableau Pulse, se retiraron la funcionalidad Pregunte a los datos y la funcionalidad Métricas heredada de Tableau.Al igual que Pregunte a los datos, Tableau Pulse le permite hacer preguntas sobre sus datos, para que pueda aprender el cómo y el por qué detrás de los números que ve.Tableau Pulse también le permite crear y realizar un seguimiento de métricas, como la función Métricas heredada, pero las métricas de Tableau Pulse no son independientes.Estas métricas son la fuente de información sobre sus datos.

## Requisitos de fuente de datos para definiciones de métricas

Una definición de métrica se crea conectándose a una fuente de datos publicada.Para obtener información sobre cómo estructurar esa fuente de datos, consulte [Configurar sus datos para Tableau Pulse](https://help.tableau.com/current/online/es-es/pulse_data_source_requirements.htm).

## Configurar la definición principal

Después de asegurarse de que su fuente de datos funcionará con Tableau Pulse, estará listo para comenzar a crear su definición.El editor de definiciones está optimizado para pantallas grandes, por lo que debe crear la definición con un equipo de escritorio o un equipo portátil en lugar de un dispositivo móvil.

Para crear definiciones de métricas, necesita un rol en el sitio de Creator, Explorer del administrador de sitio o Explorer (puede publicar) en Tableau Cloud.Si tiene un rol en el sitio de Viewer, puede seguir métricas y descubrir información valiosa, pero no puede crear definiciones de métricas.

1. En la página de inicio de Tableau Pulse, seleccione Nueva definición de métrica.
2. Seleccione una fuente de datos para conectarse y luego seleccione Conectar.
3. Para el Nombre, introduzca un nombre que no utilicen otras definiciones de métricas.
    
    Este nombre aparecerá en todas las métricas basadas en la definición, así que elija un nombre que sea fácil de entender para los demás.
4. Para el campo Descripción (opcional), proporcione breves detalles para ayudar a otros a entender los datos.
    
    La descripción aparece en la página de definición.También se muestra cuando los usuarios seleccionan el icono de información en la página de exploración de información de cada métrica.
5. Para Enlaces (opcional), añada hasta cinco enlaces.Estos enlaces aparecen en la página de exploración de información de una métrica.Los enlaces deben empezar por `https://`.
6. Para Etiquetas, añada hasta 10 etiquetas.Puede reutilizar las etiquetas que existen para otro contenido de Tableau o crear etiquetas nuevas.Estas etiquetas aparecen en la definición de métrica y en todas las métricas basadas en la definición.En la página de inicio de Tableau Pulse, los usuarios pueden ordenar sus métricas seguidas y filtrar las definiciones de métricas por etiqueta.

### Definir el valor de la métrica

1. Para Medida, seleccione el campo para realizar el seguimiento.
    
    Puede seleccionar una medida o una dimensión, pero las dimensiones deben agregarse como un recuento o un recuento (distinto) para que den como resultado una medida a la que se pueda realizar un seguimiento.
2. Para Agregación, seleccione cómo Tableau Pulse debe agregar el campo del que está realizando el seguimiento.
    
    Si necesita una agregación más compleja, consulte [Crear una definición avanzada](#advanced).
3. Para Temporalidad, seleccione A lo largo del tiempo o Último punto en el tiempo.
    
    La configuración de temporalidad controla si el valor de la métrica y el valor de los puntos en un gráfico de métricas son acumulativos durante el período o un valor de instantánea para la fecha más reciente.Por ejemplo, una métrica con un período de tiempo de mes hasta la fecha y una temporalidad de tiempo extra mostraría, el día 15 del mes, un valor acumulativo para los días 1 a 15.Esa misma métrica con una temporalidad puntual mostraría un valor que captura los datos tal y como están el día 15.
    
    Esta configuración también afecta a las opciones que están disponibles para el ajuste Mostrar valores minigráficos hasta fecha.Las métricas con una temporalidad puntual siempre tienen un gráfico no acumulativo.Además de que el gráfico general no es acumulativo, para una temporalidad de un punto en el tiempo, cada punto del gráfico de métricas muestra el valor de la última fecha del período cubierto por ese punto.Así, para un gráfico donde cada punto representa una semana de datos, el valor es para la última fecha de esa semana.
4. Para Mostrar valores minigráficos hasta la fecha como, seleccione si desea que los puntos en el gráfico de métricas se muestren como un total acumulado o como valores no acumulativos.
    
    Esta configuración se aplica al minigráfico, al gráfico de líneas de descripción general y a la información aplicable.Para métricas que sean sumas, el valor actual que se muestra en la parte superior de la métrica siempre será un total acumulado para el período del que realiza el seguimiento.
5. Para Filtros de definición (opcional), seleccione valores para limitar los datos de métricas.
    
    Los filtros que agregue en el nivel de definición afectarán a los datos de todas las métricas basadas en la definición, y el destinatario no podrá ajustarlos.Los campos agregados como filtros de definición cambian el significado de la definición.Por ejemplo, un filtro de definición podría excluir los pedidos devueltos para definir las ventas netas.Si solo desea utilizar un campo para segmentar los datos, agregue uno de los filtros de métrica ajustables disponibles en la sección Opciones.Para obtener más información, consulte [Definir opciones de métricas](#options).
6. Para Dimensión de tiempo, seleccione el campo para definir la serie temporal.En marzo de 2025, la configuración de hora avanzada se trasladó al paso Tiempo.Para configurar esas opciones, consulte [Configurar los ajustes de tiempo](#time-settings).

#### ¿Cómo funcionan los calendarios fiscales con las métricas?

Si la dimensión Tiempo está configurada para usar un calendario fiscal, Tableau Pulse usa ese calendario.Las métricas basadas en una definición con un calendario fiscal muestran los años y trimestres fiscales en los gráficos y la información.Cuando crea una definición, el primer mes del año fiscal aparece en el campo Dimensión Tiempo, si hay uno configurado.No puede ajustar el calendario fiscal en Tableau Pulse.Para modificarlo, edite la fuente de datos utilizada por la definición.Para obtener más información, consulte el artículo[Fechas fiscales](https://help.tableau.com/current/pro/desktop/es-es/dates_fiscal.htm).

#### Crear una definición avanzada

Si prefiere la flexibilidad de trabajar en el entorno de creación de visualizaciones tradicional de Tableau o necesita crear campos calculados, utilice el editor de análisis avanzados.El uso del editor de análisis avanzado es opcional.

1. En el panel de definición, seleccione Crear definición avanzada.
2. Agregue campos a los estantes de medidas, dimensiones de tiempo y filtros.
    
    El editor solo guardará los campos (incluidos los campos calculados) que agregue a estos estantes.Los cambios de formato de números, la granularidad o los cálculos de tablas realizados en estos campos en el editor avanzado no se transfieren.En su lugar, utilice la configuración de definición para establecer una [Granularidad de tiempo mínima](#minimum-time) o [cambiar el formato del número](#number-format).
3. Seleccione Aplicar .
    
    Los campos que agregó en el editor reemplazan los campos equivalentes en el panel de definición.Para editar estos campos, vuelva a abrir el editor.No puede editar campos configurados en el editor de análisis avanzado en el panel de definición.

### Definir opciones de métricas

1. Para Filtros métricos ajustables, agregue al menos una opción.
    
    Estas opciones de filtro aparecen en métricas y permiten a los usuarios ajustar el alcance de los datos para satisfacer sus necesidades.Los filtros crean métricas adicionales a partir de una definición.Los primeros 20 campos que agrega como filtros de métricas ajustables también determinan las dimensiones utilizadas para generar información sobre los datos.Si agrega más de 20 campos, esas opciones aún aparecen como filtros, pero no se utilizan para generar información ni están disponibles como opciones de desglose.
2. Para Formato numérico, puede especificar unidades personalizadas para mostrar el valor, o puede configurar el valor para que se muestre como moneda o como porcentaje.
3. Para Posiciones decimales, seleccione el número de posiciones decimales que desea mostrar para los valores de métricas.De forma predeterminada, Tableau Pulse determina automáticamente el número de decimales que se deben mostrar.A medida que los números aumentan, Tableau Pulse muestra menos decimales.

## Configurar los ajustes de tiempo

La configuración de tiempo es opcional y le permite ajustar las series de tiempo y las comparaciones de las métricas para que se ajusten a sus datos.

### Establecer un desplazamiento de fechas

Un ajuste de fecha cambia el punto final de la serie temporal de hoy a un día en el pasado.Un ajuste es útil si los datos de la fuente de datos de su métrica se actualizan con retraso.De lo contrario, si no hay datos para el punto final de la serie temporal, una métrica muestra un valor nulo.

Hay dos tipos de ajustes: fijos y dinámicos.Un desplazamiento fijo desplaza el final de la serie temporal un número específico de días.Una métrica con un desplazamiento fijo de 2 días muestra el período de tiempo “Hace 2 días” en lugar de “Hoy”.

Un desplazamiento de fecha dinámico se ajusta automáticamente para mostrar la fecha más reciente con datos en lugar de “Hoy”.De modo que si la fuente de datos no se actualiza durante varios días, el desplazamiento aumenta para seguir mostrando la fecha más reciente con datos.

1. Para Desplazamiento de fechas, seleccione Fijo o Dinámico.
2. Para un desplazamiento fijo, introduzca el número de días en los que se quiere cambiar la serie temporal.

#### Escribir campos calculados que funcionen con desplazamientos dinámicos

Si la medida de una definición de métrica utiliza un cálculo para agregar varios campos, cualquiera de esos campos que tenga un valor nulo para una fecha dará como resultado que el valor agregado para esa fecha sea nulo.Un desplazamiento dinámico omite las fechas que tienen un valor nulo para buscar la fecha más reciente con datos.

Para asegurarse de que Tableau Pulse no omita fechas que sí tienen datos, utilice una instrucción IF en el cálculo para identificar las fechas que tengan al menos un campo que no sea nulo y, a continuación, aplique la función ZN (cero si es nulo).La función ZN transforma los valores nulos en ceros para que se puedan agregar con los otros campos que sí tienen datos. Luego, el desplazamiento dinámico identifica esa fecha como si tuviera datos.Para obtener más información sobre estas funciones, consulte [Funciones numéricas (ZN)](https://help.tableau.com/current/pro/desktop/es-es/functions_functions_number.htm#zn) y [Funciones lógicas (IF).](https://help.tableau.com/current/pro/desktop/es-es/functions_functions_logical.htm#if)

### Establecer la granularidad mínima

La granularidad mínima controla las opciones de tiempo disponibles cuando los usuarios filtran métricas.De esa forma, los usuarios no pueden seleccionar opciones que no tengan datos.

1. Para el campo Granularidad de tiempo mínima, seleccione una granularidad mayor si unidades más pequeñas, como el día o la semana, no tienen sentido según sus datos.

### Personalizar la comparación

1. En Comparación de tiempo > Principal, seleccione Período anterior para compararlo con el día, la semana, el mes, el trimestre o el año anterior, o seleccione Año anterior para compararlo con el mismo intervalo de tiempo de hace un año.La comparación temporal principal aparece en los resúmenes, en la información y en la tarjeta de descripción general de las métricas.
2. Para Comparación de tiempo > Secundaria, si no desea que las métricas muestren una comparación secundaria, seleccione Ninguna.La comparación secundaria aparece junto a la principal en la página de exploración de información de una métrica.

#### Establecer una comparación diaria personalizada

Una comparación diaria personalizada le permite anular la comparación estándar para métricas que tienen un intervalo de tiempo de "Hoy" o "Ayer".Una comparación personalizada requiere dos campos en su fuente de datos: la comparación diaria personalizada y la fecha de referencia.La fecha de referencia define qué fechas muestran una comparación personalizada y la comparación diaria personalizada proporciona las fechas alternativas.Los campos de la fecha de referencia y la comparación diaria personalizada deben pertenecer a la misma tabla de la fuente de datos.

Use esta configuración para comparar eventos que no se celebran en una fecha coherente cada año.Por ejemplo, puedes comparar el Black Friday de este año con el Black Friday de hace un año.Sin una comparación personalizada, una métrica que muestra datos para el 28 de noviembre de 2025 muestra una comparación del año anterior con el 28 de noviembre de 2024.Con una comparación personalizada, puede especificar una comparación diaria del día 29 de noviembre de 2024 para la fecha de referencia del 28 de noviembre de 2025.De este modo, Tableau Pulse compara los datos de ventas del mismo evento.

1. Para Comparación diaria personalizada, seleccione un campo de fecha.Este campo contiene las fechas alternativas para la comparación diaria.
2. Para Fecha de referencia, seleccione un campo de fecha.Este campo determina las fechas en las que se muestra una comparación personalizada.Puede reutilizar la dimensión Tiempo de la definición principal siempre que pertenezca a la misma tabla de datos que la comparación diaria personalizada.

### Establecer un calendario personalizado

El calendario debe estar definido en la fuente de datos y todos los campos del calendario deben derivar de la misma tabla.Para obtener más información, consulte [Requisitos de fuente de datos para definiciones de métricas](#ds-requirement-calendar).

1. En Calendario, seleccione Establecer calendario.
2. Seleccione los campos en su fuente de datos que definan el calendario personalizado.

- Día del año (tipo de datos: número)
- Semana del año (tipo de datos: número)
- Mes del año (tipo de datos: número)
- Nombre del mes (tipo de datos: cadena)
- Trimestre (tipo de datos: número)
- Año (tipo de datos: número)
- Fecha de referencia (tipo de datos: fecha)

4. Seleccione Aplicar .

## Configurar los objetivos y umbrales de las fuentes de datos

La configuración de un objetivo o umbral de fuente de datos es opcional.Para obtener información sobre cómo estructurar su fuente de datos para los objetivos y umbrales, consulte [Requisitos de fuente de datos para definiciones de métricas](#ds-requirement-goals).

Un objetivo o umbral de fuente de datos utiliza un campo de su fuente de datos para mostrar valores dinámicos de objetivo o umbral en las métricas.Para los objetivos, Tableau Pulse muestra el progreso de una métrica para alcanzar el valor objetivo.Si la información Ritmo para alcanzar el objetivo está activada, también puede ver si se espera que la métrica alcance el objetivo al final del período.Para los umbrales, Tableau Pulse muestra qué tan lejos está la métrica del valor umbral.

Los objetivos o umbrales de la fuente de datos aparecen en todas las métricas según una definición.El valor objetivo o de umbral se filtra mediante los filtros aplicados a una métrica si existen datos objetivo para ese nivel de granularidad.Si no existen datos para valores o dimensiones específicos, Tableau Pulse muestra el valor del objetivo o umbral para un nivel de detalle más alto que sí tiene datos.Es posible que ese valor de objetivo o umbral de nivel superior no sea relevante para la métrica filtrada, así que asegúrese de que su fuente de datos tenga datos con la granularidad adecuada.

1. En el paso Objetivo y Umbral, seleccione el Tipo.Puede configurar un objetivo o un umbral, pero no ambos.
2. Para Medida, seleccione el campo en su fuente de datos que se utilizará para el valor de objetivo o umbral.
3. Los objetivos y umbrales de la fuente de datos heredan los filtros de definición de la definición principal, a menos que dichos filtros se configuren en el editor avanzado.Si los filtros de definición no se heredaron, agregue todos los filtros pertinentes.
4. En Agregación, seleccione cómo se agregan los datos para períodos de tiempo que son mayores que la granularidad del objetivo.
5. En Dimensión temporal, seleccione el campo que se utilizará para la serie temporal.
6. En Granularidad mínima, seleccione el nivel de detalle representado por cada fila de la medida.Las métricas con rangos de tiempo más pequeños que esta granularidad no muestran un objetivo ni un umbral.
7. Si va a establecer un umbral, para Rango desfavorable, seleccione si por encima o por debajo del umbral es desfavorable.El rango desfavorable aparece sombreado en rojo en el gráfico de la métrica.Cuando el valor agregado de la métrica cruza este rango, los seguidores reciben una alerta.Para obtener más información, consulte [Recibir alertas de Tableau Pulse](https://help.tableau.com/current/online/es-es/pulse_alerts.htm).
8. Para cambiar la etiqueta del objetivo o el umbral, escriba un nombre en Etiqueta de objetivo personalizada.Esta etiqueta personalizada aparece en el indicador de progreso de objetivos, en el gráfico y en las estadísticas.

### Objetivos y umbrales avanzados

Para configurar un objetivo o un umbral de fuente de datos que utilice campos calculados, cree un objetivo o umbral avanzado.El editor de análisis avanzado le permite utilizar el entorno de creación de visualizaciones familiar de Tableau para crear cálculos y definir su objetivo o umbral.

Con el editor avanzado, puede escribir cálculos usando campos de su fuente de datos, o puede escribir cálculos que definan valores numéricos estáticos para objetivos o umbrales.Estos valores estáticos aparecen en todas las métricas según la definición.Si define valores estáticos, puede utilizar funciones lógicas para definir cómo se corresponden los valores con diferentes condiciones.Por ejemplo, use declaraciones if para definir los objetivos o umbrales que aparecen para valores de filtro específicos.Para obtener más información sobre cómo redactar cálculos lógicos, consulte [Funciones lógicas](https://help.tableau.com/current/pro/desktop/es-es/functions_functions_logical.htm).

### Anulaciones manuales de objetivos y umbrales

Un objetivo o umbral manual es un número objetivo único que cualquier persona con permiso puede establecer en métricas individuales.Si alguien establece un objetivo o umbral manual en una métrica, el valor anula el objetivo o umbral de la fuente de datos.Si se anula el objetivo manual, el objetivo o umbral de la fuente de datos aparece nuevamente.Para obtener más información sobre los objetivos y umbrales manuales, consulte [Establecer objetivos y umbrales manuales con Tableau Pulse](https://help.tableau.com/current/online/es-es/pulse_goals.htm).

## Configurar información

En la pestaña Información, los campos de Dimensiones de información son los mismos campos que agregó como filtros de métricas ajustables.Tableau Pulse utiliza estas dimensiones al supervisar sus datos para mostrar información relevante, como se muestra en la vista previa de información.

### Añadir enlaces de dimensión

Una página de métrica muestra un gráfico de desglose para cada dimensión de información.Los enlaces de dimensión que añada aparecen en este gráfico de desglose, así como en los gráficos de barras de la información de métricas.Los Viewers pueden explorar los enlaces de dimensión haciendo clic en las barras del gráfico.

1. En Enlaces de dimensión, seleccione Agregar enlace.
2. En Dimensión, seleccione la dimensión a la que desea añadir el enlace.Solo puede seleccionar las dimensiones que haya agregado como filtros de métricas ajustables en el paso Definición principal.Esto se debe a que los filtros de métricas ajustables determinan las dimensiones de información para las métricas.
3. Para el Texto, escriba la etiqueta que aparecerá en el gráfico para este enlace.Este texto es el mismo para todos los miembros de dimensión, así que elija una etiqueta que tenga sentido para cada miembro.
4. Para el Enlace, escriba una URL que empiece por `https://`.Puede insertar hasta tres dimensiones como variables en esta URL para que el enlace sea dinámico.
5. Seleccione Aplicar para agregar el enlace.Puede añadir hasta 20 enlaces de dimensión.

### Establecer el sentimiento

1. Para El valor que sube es, seleccione si el cambio es neutral, favorable o desfavorable.Esta opción controla el color del valor de cambio: azul para neutral, verde para favorable y rojo para desfavorable.También afecta el lenguaje utilizado en la información relacionada con el cambio.

### Activar o desactivar los tipos de información

Puede seleccionar qué información se muestra para las métricas activándola o desactivándola.Para ver una descripción general de los tipos de información y la plataforma Insights, consulte [La plataforma Insights y los tipos de información de Tableau Pulse](https://help.tableau.com/current/online/es-es/pulse_insights_platform_insight_types.htm).

1. En Tipos de información, seleccione Activar o el menú ... y luego seleccione Desactivar para ajustar los tipos de información mostrados.Pase el cursor sobre el icono de información para obtener una descripción de cada tipo.

#### Métricas correlacionadas

Cuando esta información está activada, deberá seleccionar hasta cinco definiciones de métricas que se pueden considerar para la correlación con la métrica que está definiendo.La información de métricas correlacionadas solo aparece para una métrica designada como candidata a correlación si el coeficiente de correlación entre dos métricas es de 0,7 o más.Además, la correlación debe encontrarse en el período que cubre la métrica o sobre el que está preguntando, en el caso de Tableau Agent en Pulse.

1. Seleccione Añadir candidatos.
2. En el cuadro de diálogo Administrar candidatos de correlación, seleccione las definiciones de métricas en las que desea que Tableau Pulse busque correlaciones.Intente seleccionar definiciones de métrica de interés que aún no tengan una relación causal obvia.
3. Cuando termine, haga clic en Aplicar.

#### Valor atípico a nivel de registro

Cuando esta información está activada, requiere configuración adicional.

1. Para Identificador de registro, seleccione un campo en sus datos que tenga un valor único para cada registro, por ejemplo, ID de pedido.
2. Para Nombre del identificador de registro (opcional), seleccione un campo en sus datos que tenga un nombre que corresponda al identificador del registro, por ejemplo, Nombre del pedido.
3. Para Singular y Plural (opcional), agregue nombres para los registros tal como deberían aparecer en el texto de información, por ejemplo, Pedido y Pedidos.

## Configurar la gobernanza

La configuración de gobernanza para una definición de métrica es opcional.

### Certificar la definición

Las métricas basadas en definiciones certificadas muestran una insignia que indica su estado de confianza y recomendación.Certifique una métrica para decirles a otros que pueden confiar en esos datos para tomar decisiones comerciales.

1. En Aprobación, active el botón de alternancia Definición certificada.

Para certificar una definición de métrica, debe tener la capacidad de permiso Crear definiciones de métrica para la fuente de datos a la que está conectada la definición.Certificar una definición de métrica es una acción independiente de certificar una fuente de datos, y la certificación de fuentes de datos no aparece en las métricas.Para obtener más información sobre las fuentes de datos certificadas, consulte [Utilizar certificación para permitir a los usuarios encontrar datos de confianza](https://help.tableau.com/current/online/es-es/datasource_certified.htm).

### Restringir la edición de definiciones, objetivos y umbrales manuales

De forma predeterminada, cualquier usuario con el rol en el sitio correcto puede editar o eliminar una definición de métrica.Todos los usuarios pueden establecer, editar o eliminar objetivos o umbrales manuales para las métricas en función de esa definición.Puede restringir estas acciones a usuarios y grupos específicos.Los administradores de Tableau siempre tienen permiso para editar porque su rol en el sitio les da acceso.

Los usuarios con el rol en el sitio de Creator, Explorer del administrador de sitio o Explorer (puede publicar) pueden editar definiciones de métricas.Si le otorga permisos de edición a un Viewer para editar una definición, ese usuario no podrá editar la definición porque el rol en el sitio no lo permite.La capacidad de editar los objetivos y umbrales manuales no está limitada por el rol en el sitio.

1. En Editar definición o Editar objetivos y umbrales manuales, seleccione Cualquiera puede editar.
2. Seleccione el controlador Restringir edición.
3. Escriba los usuarios y grupos que quiera agregar como editores.
4. Seleccione Añadir.
5. Cierre el cuadro de diálogo Administrar editores.

### Guardar la definición de métrica

1. Compruebe que las vistas previas de métricas e información se vean como se esperaba y luego seleccione Guardar definición.

Tableau Pulse crea la definición junto con la métrica inicial a partir de esa definición, a la cual no se le aplican filtros de métrica ajustables.Puede encontrar esta definición más adelante en la pestaña Explorar métricas de la página de inicio de Tableau Pulse.

## Crear métricas

Después de crear la definición, se le dirigirá a la métrica inicial de esa definición.Esta página es la página de exploración de información de esa métrica.Allí encontrará información basada en las dimensiones que haya seleccionado y podrá crear más métricas ajustando los filtros.

1. Vaya a una de las métricas de la definición y seleccione Filtrar.Las etiquetas de filtro se vuelven interactivas.
2. Seleccione los botones para cambiar las opciones de filtro y de tiempo.
3. Haga clic en el botón en forma de marca de verificación.Si aún no existe una métrica con esa combinación de filtros, Tableau Pulse creará una.

Para saber cómo interactúan los espectadores con estas métricas, consulte [Explorar métricas con Tableau Pulse](https://help.tableau.com/current/online/es-es/pulse_explore_metrics.htm).

### ¿Por qué el gráfico de una métrica está incompleto?

Cuando crea métricas con diferentes períodos de tiempo, puede revelar problemas con sus datos.Si faltan datos para el período que cubre el gráfico, es posible que el valor de la métrica o el rango esperado aparezca incompleto.

#### El valor de la métrica está incompleto o no se encuentra

Si el valor de la métrica está incompleto, puede indicar un problema con los datos o puede ser una consecuencia normal del período de tiempo que cubre el gráfico.Al comienzo del período, para una métrica del período hasta la fecha, el gráfico muestra solo un único punto de datos.Si, en cambio, desea ver los datos de 7, 30 o 90 días más recientes, filtre para mostrar una ventana de tiempo móvil.Si no hay datos para el período actual, pero hay datos de períodos anteriores, es posible que la fuente de datos a la que está conectada la métrica se actualice con retraso.Puede establecer una compensación de fecha para tener en cuenta este retraso.

#### El intervalo esperado está incompleto

El intervalo esperado aparece para los puntos del gráfico que tienen datos.En los gráficos no acumulativos, tanto el valor de la métrica como el rango esperado faltan para los puntos sin datos.Para las métricas que muestran un total acumulado, si hay datos para al menos dos puntos en el período, el gráfico muestra una línea acumulativa para el valor de la métrica, pero los puntos sin datos no tienen un rango esperado.

Para métricas con un intervalo de tiempo de trimestre hasta la fecha, el trimestre puede comenzar a la mitad de una semana.Si la primera semana del trimestre es una semana parcial, entonces no se muestra un rango esperado para esa semana.

## Administrar seguidores

Para obtener información sobre cómo agregar y eliminar seguidores de las métricas, consulte [Seguir métricas y Administrar seguidores en Tableau Pulse](https://help.tableau.com/current/online/es-es/pulse_manage_followers.htm).

## Editar una definición de métrica

Si su fuente de datos cambia y las métricas que se basan en ella se rompen, edite la definición de métrica para tener en cuenta estos cambios.Cualquier cambio que realice en la definición afectará a todas las métricas basadas en ella.

1. Abra una de las métricas de la definición que desea editar.
2. En el menú Acciones, seleccione Editar definición.
    
    ![Botón Editar definición](/tableau/current/es-es/online/es-es/Img/pulse_edit_definition.png)

### Edición de una definición y su impacto en las métricas y los objetivos

Al editar una definición, los cambios pueden afectar las métricas basadas en la definición y los objetivos basados en esas métricas.

<table class="table--plain"><tbody><tr><th>Campo cambiado</th><th>Funcionalidad afectada</th><th>Impacto</th></tr><tr><td>Filtros de definición, filtros métricos ajustables</td><td>Métricas</td><td>Si elimina un filtro de métrica ajustable o agrega un filtro de definición que excluye el valor utilizado en un filtro de métrica, las métricas que usan ese filtro no se eliminarán.Los seguidores existentes de una métrica afectada pueden ajustar el filtro y agregar otros seguidores.Sin embargo, los usuarios que aún no son seguidores no pueden seguir esa métrica por sí solos.<p>Para que los usuarios ya no vean métricas basadas en filtros eliminados, elimine los seguidores de esas métricas.Alternativamente, si desea deshacerse de las métricas de una definición, elimine la definición.</p></td></tr></tbody></table>

## Clonar una definición de métrica

Si necesita crear varias definiciones de métrica similares, clone una definición existente.Al clonar una definición de métrica, se copia toda la configuración de la definición original, excepto el paso de gobernanza.Debido a que no puede tener dos definiciones de métrica idénticas en Tableau Pulse, debe ajustar la definición clonada antes de guardarla.

1. En una página de definición de métrica, seleccione Clonar definición.También puede seleccionar Clonar definición en el menú de acciones (⋯) en la página de exploración de información de una métrica.
2. En el paso Definición principal de la definición clonada, cambie al menos uno de los filtros de medida, agregación, dimensión Tiempo o métrica ajustable.
3. Revise los otros pasos y haga los ajustes necesarios.
4. Seleccione Guardar.Una definición clonada no se conserva hasta que se guarda.

## Eliminar una definición de métrica

Si elimina una definición de métrica, también se eliminarán todas las métricas basadas en ella.

1. En la página de inicio de Tableau Pulse, seleccione la pestaña Explorar métricas.
2. En la definición de métrica que desea eliminar, seleccione el menú de acciones (...) y luego seleccione Eliminar.

## Añadir métricas a dashboards y crear métricas a partir de dashboards

Para obtener información sobre el objeto de dashboard de métricas de Pulse y recomendaciones de métricas basadas en datos de dashboard, consulte [Trabajar con métricas y dashboards de Tableau Pulse](https://help.tableau.com/current/online/es-es/pulse_dashboard.htm).

## Insertar métricas

Puede utilizar la API de inserción para insertar métricas de Tableau Pulse en páginas web.Para obtener más información, consulte [Insertar Tableau Pulse](https://help.tableau.com/current/api/embedding_api/es-es/docs/embedding_api_pulse.html).