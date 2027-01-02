---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d999a466339b8c9dd21b136df6f2eb0dd5e9762805c4285d4e494a8d1395535a
title: Establecer objetivos y umbrales manuales con Tableau Pulse
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/online/pulse_goals.md
canonical_url: https://help.tableau.com/current/online/es-es/pulse_goals.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c721ee8bd03de25cd675c1ce8230e498af19f983833cd6344f2fcd5585053038
description: Set manual goals and thresholds to track metric performance in Tableau Pulse.
products:
  - Tableau Cloud
---
[Saltar al contenido principal](#main-content)

# Establecer objetivos y umbrales manuales con Tableau Pulse

Tableau Pulse le permite realizar un seguimiento de métricas importantes y recibir actualizaciones directamente donde está trabajando: por correo electrónico o Slack. Si establece un objetivo o umbral en Tableau Pulse, puede realizar un seguimiento del rendimiento de la métrica respecto a ese valor. Para los objetivos, Tableau Pulse muestra el progreso de una métrica para alcanzar el valor objetivo. Si la información Ritmo para alcanzar el objetivo está activada, también puede ver si se espera que la métrica alcance el objetivo al final del período. Para los umbrales, Tableau Pulse muestra qué tan lejos está la métrica del valor umbral.

Hay dos formas de definir los objetivos y los umbrales en Tableau Pulse: como parte de la fuente de datos o manualmente. Los objetivos y umbrales de la fuente de datos se establecen en una definición de métrica. Estos objetivos y umbrales dependen de un campo de su fuente de datos para mostrar un valor dinámico que se puede filtrar. Para obtener más información sobre los objetivos y umbrales de las fuentes de datos, consulte [Configurar los objetivos y umbrales de las fuentes de datos](https://help.tableau.com/current/online/es-es/pulse_create_metrics.htm#ds-goal).

Un objetivo o umbral manual se establece en una métrica individual y es un único número estático. Si establece un objetivo o umbral manual en una métrica que tiene un objetivo o umbral de fuente de datos, el valor manual anula el valor de la fuente de datos. El objetivo manual o el umbral que cree será visible para cualquier persona que vea la métrica.

## Crear un objetivo o umbral manual

Cuando crea un objetivo o umbral manual, este se basa en los filtros que se aplican a la métrica actual. Por ejemplo, una métrica de mes hasta la fecha tiene un valor objetivo mensual.

1. Abra una métrica desde su correo electrónico o resumen de Slack, o desde la página de inicio de Tableau Pulse.
2. Desde la esquina superior derecha, elija el menú Acciones (...).
3. Seleccione Establecer objetivo o umbral. Si existe un objetivo o un umbral de fuente de datos, la opción es Anular objetivo o umbral.
4. En Tipo, elija si desea establecer un objetivo o un umbral.
5. Escriba el valor. Puede especificar números positivos, números negativos o 0.
6. Si va a establecer un umbral, para Rango desfavorable, seleccione si por encima o por debajo del umbral es desfavorable. El rango desfavorable aparece sombreado en rojo en el gráfico de la métrica. Cuando el valor agregado de la métrica cruza este rango, los seguidores reciben una alerta. Para obtener más información, consulte [Recibir alertas de Tableau Pulse](https://help.tableau.com/current/online/es-es/pulse_alerts.htm).
7. Para cambiar la etiqueta del objetivo o el umbral, escriba un nombre en **Etiqueta de objetivo personalizada**. Esta etiqueta personalizada aparece en el indicador de progreso de objetivos, en el gráfico y en las estadísticas.
8. Seleccione Guardar.

Una vez creado un objetivo o umbral manual, aparecerá en los resúmenes de Tableau Pulse y en su página de inicio de Tableau Pulse.

![Una métrica de Tableau Pulse que ha cumplido el 53,6 % del objetivo de 30 000. Faltan 9 días para cumplir este objetivo.](/tableau/current/es-es/online/es-es/Img/Pulse_goals.png)

Para cambiar el valor, regrese a la página Exploración de información, seleccione el menú Acciones (...) y, después, seleccione Editar objetivo o umbral. También puede seleccionar Eliminar en el cuadro de diálogo Establecer objetivo o umbral manual. Editar o eliminar un objetivo o umbral cambia el objetivo o umbral para todos los usuarios que siguen esa métrica.

## Administrar quién puede crear, editar o eliminar un objetivo o umbral manual

De forma predeterminada, todos los usuarios pueden crear, editar y eliminar un objetivo o umbral manual. Si tiene acceso para editar la definición de la métrica, puede restringir quién puede modificar los objetivos y umbrales manuales. Para obtener más información sobre la configuración de permisos para definiciones de métricas, consulte [Restringir la edición de definiciones, objetivos y umbrales manuales](https://help.tableau.com/current/online/es-es/pulse_create_metrics.htm#edit-permissions).

## Comprender las limitaciones

No puede establecer objetivos o umbrales manuales para las métricas filtradas hasta el último período completo. Esto incluye métricas con un rango de fechas de ayer, la semana pasada, el mes pasado, el último trimestre y el año pasado.

Si se edita una definición de métrica, también se actualizan todas las métricas basadas en esa definición. Por ejemplo, si se edita una definición para utilizar una medida o dimensión temporal diferente, los objetivos y umbrales manuales existentes permanecerán, aunque los datos de métricas hayan cambiado. Revise los objetivos o umbrales manuales anteriores para confirmar que siguen teniendo sentido con los datos de métricas actualizados.