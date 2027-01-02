---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e2b53be1b1a7578e469051991b26ccd902042e1df96c78750b212df5fef4930f
title: Fuente de datos Suscripciones
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/online/adminview_insights_subscriptions.md
canonical_url: https://help.tableau.com/current/online/es-es/adminview_insights_subscriptions.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c768ea01e7dd665e7e0612aa09bb3bb72c5eeb2b603f64c70fc3bc7532089505
description: Build custom views from the Subscriptions data source covering recipients, schedules, and job status.
---
[Saltar al contenido principal](#main-content)

# Fuente de datos Suscripciones

La fuente de datos Suscripciones proporciona detalles sobre las suscripciones en el sitio, incluido el nombre del creador y el destinatario, el elemento de contenido, el estado del trabajo y los horarios. Los administradores de sitios pueden usar estos datos para mejorar la experiencia de visualización de los usuarios que acceden al contenido a través de suscripciones.

A partir de febrero de 2024, la fuente de datos Suscripciones incluye información de Tableau Pulse para su sitio. Se han incluido los campos "Nombre del grupo de suscriptores" y "LUID del grupo de suscriptores" en la carpeta Usuario. Estos campos muestran el nombre del grupo y el LUID cuando un usuario sigue una métrica como parte de un grupo.

## Crear vistas personalizadas

Si es un administrador del sitio o un usuario con acceso al proyecto Información de administración, puede acceder a las fuentes de datos de Información de administración directamente desde Tableau Cloud usando la creación web o a través de Tableau Desktop para crear vistas personalizadas. Para obtener más información sobre cómo conectarse a fuentes de datos de Información de administración, consulte [Utilizar Información de administración para crear vistas personalizadas](https://help.tableau.com/current/online/es-es/adminview_insights.htm).

### Ejemplo: ¿Con qué frecuencia los usuarios reciben suscripciones?

Utilice los siguientes pasos para crear una vista que muestre con qué frecuencia reciben los usuarios suscripciones.

1. Conectarse a las fuentes de datos de Suscripciones y Eventos de TS.
2. Seleccione Datos > Editar relaciones de combinación
3. En el cuadro de diálogo Combinar relaciones, establezca la fuente de datos principal en Suscripciones y seleccione el botón de selección Personalizada.
4. Haga clic en Añadir.
5. En el cuadro de diálogo Agregar/Editar mapeo de campos, asigne Correo electrónico del suscriptor a Nombre de usuario del actory haga clic Aceptar.
6. Haga clic en Aceptar para salir del cuadro de diálogo Editar relaciones de combinación.
7. En el panel Datos, arrastre Correo electrónico del suscriptor, Asunto, y Último envío (local) al estante Filas.
8. En el panel Datos, arrastre Número de suscripciones al estante Columnas.
9. Compruebe que LUID del artículo, Tipo de artículo, y Nombre de usuario del actor son los campos de enlace en el panel Datos. Si hay enlaces rotos, haga clic en el icono situado junto al nombre del campo para vincular las dos fuentes de datos.
10. En el panel Datos, arrastre Estado de la suscripción a Color en la tarjeta Marcas.

### Ejemplo: ¿Qué métricas de Pulse son más populares?

Utilice los siguientes pasos para crear una vista que muestre las métricas de Tableau Pulse más populares.

1. Conéctese a la fuente de datos Suscripciones.
2. En el panel Datos, arrastre Tipo de elemento al estante Filtros y seleccione la casilla de verificación Métrica en el cuadro de diálogo.
3. Arrastre LUID de elemento y Nombre de elemento al estante Filas.
4. Arrastre REC (LUID de usuario del suscriptor) al estante Columnas.
5. En la barra de herramientas, seleccione el botón Orden descendiente para ordenar el eje X.
    
    **Nota:** La visualización muestra los usuarios suscritos individualmente. Para ver los usuarios suscritos por grupo, utilice los campos "Nombre del grupo de suscriptores" y "LUID del grupo de suscriptores".
6. En el menú, seleccione Análisis > Crear campo calculado.
    
    1. Nombre:
        
        Is Group Follow
    2. Cálculo:
        
        NOT ISNULL(Subscriber Group LUID)
7. Desde el panel Datos, arrastre Is Group Follow al área Color de la tarjeta Marcas.
8. Arrastre Nombre del grupo de suscriptores a Detalles en la tarjeta Marcas.
    
    > [!TIP]
    > 
    > **Consejo:** Conocer qué usuarios han decidido seguir una métrica por su cuenta, en lugar de ser agregados por otros, puede ayudar a identificar qué métricas son populares por naturaleza.
9. En el menú, seleccione Análisis > Crear campo calculado.
    
    1. Nombre:
        
        User Self-Followed
    2. Cálculo:
        
        NOT \[Is Group Follow\] AND \[Created By User Email\] <> \[Subscriber Email\]
10. En el panel Datos, arrastre User Self-Followed hasta Color en la tarjeta Marcas.

## Haga más con sus datos

Con Tableau Prep, puede unir suscripciones con otras fuentes de datos de Información de administración en los siguientes campos para obtener más visibilidad en su sitio. Si está analizando datos de varios sitios de Tableau Cloud, también debe unirse con "Site LUID = Site LUID".

- Únase a las suscripciones a eventos de TS en "Correo electrónico del suscriptor = Nombre de usuario del actor"

Para obtener más información, consulte [Agregar datos y unir filas o columnas](https://help.tableau.com/current/prep/es-es/prep_combine.htm) en la Ayuda de Tableau Prep.

## Esquema de fechas

La siguiente tabla enumera los campos incluidos en la fuente de datos Suscripciones. Cada fila de datos corresponde a una combinación de suscripción y destinatario.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 25%;"><col style="width: 25%;"><col style="width: 15%;"><col></colgroup><tbody><tr><th>Carpeta</th><th>Nombre de campo</th><th>Tipo</th><th>Descripción</th></tr><tr><td rowspan="5">Content</td><td>Item LUID</td><td>Cadena</td><td>El LUID del elemento incluido en la suscripción</td></tr><tr><td>Item Type</td><td>Cadena</td><td>El tipo de elemento incluido en la suscripción, ya sea un libro de trabajo o una vista.</td></tr><tr><td>Item Name</td><td>Cadena</td><td>Nombre para mostrar del elemento incluido en la suscripción</td></tr><tr><td>Item Owner Email</td><td>Cadena</td><td>Dirección de correo electrónico del propietario del elemento</td></tr><tr><td>Item Hyperlink</td><td>Cadena</td><td>URL completa del elemento en el sitio</td></tr><tr><td rowspan="14">Subscription</td><td>Data Conditions</td><td>Cadena</td><td>La condición para cuando se envían las suscripciones, ya sea Siempre o Cuando los datos estén disponibles</td></tr><tr><td>Has Image Attached</td><td>Booleano</td><td>Indica si se adjunta una imagen al correo electrónico de suscripción.</td></tr><tr><td>Has PDF Attached</td><td>Booleano</td><td>Indica si se adjunta un PDF al correo electrónico de suscripción</td></tr><tr><td>Is Extract Refresh Triggered</td><td>Booleano</td><td>Indica si se ha actualizado la extracción de datos asociada a la suscripción.</td></tr><tr><td>Schedule LUID</td><td>Cadena</td><td>El LUID del programa</td></tr><tr><td>Schedule Name</td><td>Cadena</td><td>Nombre del programa</td></tr><tr><td>Subject</td><td>Cadena</td><td>El asunto de la suscripción</td></tr><tr><td>Subscription LUID</td><td>Cadena</td><td>El LUID de la suscripción</td></tr><tr><td>Subscription Status</td><td>Cadena</td><td>Estado de la suscripción, ya sea Activa o Suspendida.</td></tr><tr><td>Subscription ID</td><td>Número</td><td>El ID de la suscripción</td></tr><tr><td>Created At</td><td>Fecha-hora</td><td>Fecha y hora en que se creó la suscripción en UTC</td></tr><tr><td>Created At (Local)</td><td>Fecha-hora</td><td>Fecha y hora en que se creó la suscripción, ajustada por el parámetro Zona horaria.</td></tr><tr><td>Last Sent</td><td>Fecha-hora</td><td>Fecha y hora en que se envió por última vez la suscripción en UTC</td></tr><tr><td>Last Sent (Local)</td><td>Fecha-hora</td><td>Fecha y hora en que se envió la suscripción por última vez, ajustada por el parámetro Zona horaria.</td></tr><tr><td rowspan="6">User</td><td>Created By User Email</td><td>Cadena</td><td>Dirección de correo electrónico del usuario que creó la suscripción</td></tr><tr><td>Created By User LUID</td><td>Cadena</td><td>El LUID del usuario que creó la suscripción</td></tr><tr><td>Subscriber Email</td><td>Cadena</td><td>Dirección de correo electrónico de la usuario que recibe la suscripción</td></tr><tr><td>Subscriber User LUID</td><td>Cadena</td><td>El LUID del usuario que recibe la suscripción</td></tr><tr><td>Subscriber Group Name</td><td>Cadena</td><td>Si el usuario sigue una métrica como parte de un grupo, el nombre del grupo.</td></tr><tr><td>Subscriber Group LUID</td><td>Cadena</td><td>Si el usuario sigue una métrica como parte de un grupo, el LUID del grupo.</td></tr><tr><td rowspan="6">Schedule</td><td>Day of Month</td><td>Cadena</td><td>Día del mes en que se ejecutará este programa</td></tr><tr><td>Day of Week</td><td>Cadena</td><td>Día de la semana en que se ejecutará este programa</td></tr><tr><td>Schedule Type</td><td>Cadena</td><td>Indica si el programa se ejecuta por hora, día, semana o mes.</td></tr><tr><td>Minute Interval</td><td>Cadena</td><td>Con qué frecuencia se ejecuta el programa, en minutos.</td></tr><tr><td>Start At Minute</td><td>Cadena</td><td>Hora del día en la que comenzará el programa</td></tr><tr><td>End At Minute</td><td>Cadena</td><td>Hora del día en la que finalizará el programa</td></tr><tr><td rowspan="6">Task</td><td>Task LUID</td><td>Cadena</td><td>El LUID de la tarea</td></tr><tr><td>Task ID</td><td>Número</td><td>El ID de la tarea</td></tr><tr><td>Task Type</td><td>Cadena</td><td>El tipo de trabajo en segundo plano asociado con esta tarea, como extracción, suscripción o actualización de Bridge.</td></tr><tr><td>Consecutive Failure Count</td><td>Número</td><td>Número de veces que la tarea no ha podido realizarse</td></tr><tr><td>Historical Queue Time</td><td>Número</td><td>Cantidad de tiempo que la tarea estuvo en cola en segundos.</td></tr><tr><td>Historical Run Time</td><td>Número</td><td>Cantidad de tiempo transcurrido hasta completar la tarea en segundos. No incluye el tiempo de cola.</td></tr><tr><td rowspan="4">-</td><td>Admin Insights Published At</td><td>Fecha-hora</td><td>Fecha y hora en que se publicó por última vez la fuente de datos de Información de administración en UTC</td></tr><tr><td>Number of Recipients</td><td>Número</td><td>Recuento diferenciado de destinatarios</td></tr><tr><td>Number of Subscriptions</td><td>Número</td><td>Recuento distinto de suscripciones</td></tr><tr><td>Timezone</td><td>Cadena</td><td>Especifica la zona horaria para mostrar las fechas. Este campo representa un valor entero utilizado para determinar la cantidad de horas a descontar del UTC. No tiene en cuenta los ajustes del horario de verano.</td></tr></tbody></table>