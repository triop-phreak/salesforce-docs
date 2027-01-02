---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6701c89d094c4ed84941528a8f55e9e80cd23e1c36d4702216aa2e8e522a9bde
title: Métricas de capacidad en Tableau Cloud Manager
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/online/cloud_manager_capacity_metrics.md
canonical_url: https://help.tableau.com/current/online/es-es/cloud_manager_capacity_metrics.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8c8e5f5887c375bedaf132595f9143bc4c9f3938a088aa0e23153a858c5f87e2
description: Monitor capacity metrics in Tableau Cloud Manager to see how site capacity resources are consumed over time.
---
[Saltar al contenido principal](#main-content)

# Métricas de capacidad en Tableau Cloud Manager

Las métricas de capacidad en Tableau Cloud Manager (TCM) brindan a los administradores de la nube visibilidad sobre cómo se consumen los recursos de capacidad del sitio a lo largo del tiempo. Le ayudan a identificar cuándo un sitio se está acercando a sus límites, a comprender si el uso elevado es un patrón regular o un evento aislado, y a decidir si es necesario reasignar capacidad.

Puede revisar y supervisar las métricas de capacidad en dos ubicaciones en TCM:

- **Página Capacidades:** Muestra los datos de consumo de las últimas 24 horas para todos los sitios del inquilino.
- **Página Métricas de capacidades:** Muestra datos de tendencias más detallados de las últimas 24 y 48 horas para un sitio específico, incluidas métricas de concurrencia adicionales.

## Métricas de capacidad en la página Capacidades

La página Capacidades muestra una vista general de la asignación y el consumo de recursos en todos los sitios del inquilino. Los datos mostrados reflejan las últimas 24 horas.

El dashboard de administración de capacidades de la página Capacidades muestra cuánta capacidad disponible está asignada a cada sitio y cuánta se está consumiendo actualmente. Cada fila del sitio muestra valores de uso junto con su límite configurado por tipo de capacidad. El consumo se resalta con indicadores amarillos o naranjas cuando el consumo alcanza los umbrales definidos por Tableau.

Para obtener más información sobre estos indicadores, consulte la sección [Indicadores de advertencia, críticos y de error](#indicators) a continuación.

## Métricas de capacidad en la página Métricas de capacidades

La página Métricas de capacidades muestra datos de consumo más detallados para un sitio específico, que cubren las últimas 24 y 48 horas. Este período de tiempo adicional le ayuda a distinguir entre picos aislados y una tendencia potencial.

Para acceder a la página Métricas de capacidades:

1. Inicie sesión en [Tableau Cloud Manager](https://cloudmanager.tableau.com/) como administrador de nube.
2. Desde el panel izquierdo, navegue hasta la página Capacidades.
3. En el panel de administración de capacidad, haga clic en el sitio para el que desea revisar las métricas.
    
    ![Imagen de la página Métricas de capacidades en TCM.](/tableau/current/es-es/online/es-es/Img/tcm_ccm_homepage_metrics.png)

**Nota:** Puede utilizar varias herramientas de administración y registros de actividad, junto con datos de métricas de capacidad, para correlacionar actividades específicas en su sitio con el consumo general de la capacidad de su sitio. Este tipo de información está disponible para la concurrencia de extracciones, la concurrencia de suscripciones y la concurrencia de flujos.

Las siguientes métricas están disponibles según el tipo de capacidad.

### Métricas de capacidad de concurrencia

Las métricas de capacidad de concurrencia se aplican a los trabajos en segundo plano: concurrencia de actualizaciones de extracción, concurrencia de suscripciones y concurrencia de flujos. Miden la duración de la capacidad de trabajos simultáneos de un sitio que se utilizó en su totalidad.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');margin-left: 0;margin-right: auto;" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">Métricas de capacidad</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">Descripciones</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="font-weight: bold;">Lo que indica</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">Concurrencia máxima sostenida</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">El mayor porcentaje de tiempo dentro de un período de una hora en que se utilizó completamente la capacidad de concurrencia.</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Destaca los picos de consumo o la capacidad insuficiente.<p><b>Importante:</b> Un valor máximo de concurrencia sostenida superior al 0&nbsp;% indica que se alcanzó la capacidad máxima de concurrencia en algún momento. Los porcentajes más altos significan que el consumo máximo se produjo de forma sostenida, lo que puede afectar el tiempo de finalización de las tareas y el suministro de datos actualizados a los usuarios.</p><p><b>Ejemplo</b><br>Supongamos que su sitio tiene 500 trabajos de suscripción configurados para ejecutarse el lunes a las 9:00. Dado que las 500 suscripciones se envían para que se ejecuten al mismo tiempo, se alcanza la concurrencia máxima. A medida que se envía cada suscripción, una nueva la reemplaza, manteniendo el límite de concurrencia completamente utilizado durante 30 minutos consecutivos. Después de 30 minutos, se dejará de usar la concurrencia máxima y se completará el resto de la suscripción. Al comprobar las métricas de capacidad de las suscripciones, se observa un 50 % para la métrica de capacidad, ya que durante 30 de los 60 minutos de un intervalo horario determinado, la concurrencia de suscripciones se utilizó por completo.</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">Concurrencia sostenida mediana</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">El valor mediano del porcentaje de tiempo dentro de un período de una hora en que se usó completamente la capacidad de concurrencia.</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Omite los valores atípicos y refleja la carga típica del sistema. Use esta métrica para comprender si la alta concurrencia es normal o una excepción.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1" style="font-weight: bold;">Concurrencia promedio sostenida</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">El valor promedio del porcentaje de tiempo dentro de un período de una hora en que se utilizó completamente la capacidad de concurrencia.</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Sensible a los valores atípicos. Refleja la tendencia general de carga en el sistema. Compare con la mediana para identificar si los picos están sesgando el promedio.</td></tr></tbody></table>

### Métricas de uso

Las métricas de capacidad de uso se aplican a los tipos de capacidad de velocidad limitada: API de extracción, API de publicación y API de VizQL Data Service (VDS). Miden la cantidad de llamadas a la API por hora que se ha utilizado.

En el modelo de licencia basado en la capacidad, las métricas de capacidad de uso incluyen visualizaciones (incluidas las llamadas a la API de VDS) y resúmenes de Pulse. Las métricas de capacidad de visualización miden la cantidad de su asignación de llamadas horarias que se ha utilizado. Las métricas de capacidad de resúmenes de Pulse miden la cantidad de su asignación de llamadas diarias que se ha utilizado.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');margin-left: 0;margin-right: auto;" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">Métricas de capacidad</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">Descripciones</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="font-weight: bold;">Lo que indica</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><b>Uso máximo de capacidad</b></td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">El porcentaje más alto de capacidad utilizada en un período de una hora.</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Destaca las altas tasas de llamadas o la insuficiente capacidad. Los valores altos pueden indicar que las llamadas corren el riesgo de fallar.</td></tr></tbody></table>

## Indicadores de advertencia, críticos y de error

Las páginas Capacidades y Métricas de capacidades utilizan resaltados para ayudarle a identificar rápidamente qué sitios y capacidades necesitan atención. Los rangos de umbral que activan un indicador difieren entre los tipos de concurrencia y capacidad de uso.

**Nota:** Los indicadores de advertencia, críticos y de error de la página Capacidades cubren las últimas 24 horas. Los indicadores de la página Métricas de capacidades se muestran solo en la tarjeta Métricas de capacidad de las últimas 24 horas, no en la tarjeta de métricas de capacidad de las últimas 48 horas.

### Indicador amarillo: Advertencia

![Imagen del indicador amarillo (advertencia).](/tableau/current/es-es/online/es-es/Img/tcm_ccm_indicator_yellow.png)

- **Tipo de capacidad de concurrencia:** Un indicador amarillo (advertencia) aparece cuando el uso de un sitio para un tipo de capacidad alcanza entre el 50 % y el 75 % de saturación sostenida. Esta es una señal temprana de que el sitio está bajo una carga significativa.
- **Tipo de capacidad de uso:** Un indicador amarillo (advertencia) aparece cuando el consumo de un sitio para un tipo de capacidad alcanza entre el 85 % y el 99 % de su límite asignado. Esta es una señal temprana de que el sitio está realizando un gran volumen de llamadas y acercándose al límite de tasa.

Cuando vea estos indicadores, considere revisar la sección [Cuando vea indicadores de advertencia, críticos o de error](#indicators_next_steps) a continuación.

### Indicador naranja: crítico

![Imagen del indicador naranja (crítico).](/tableau/current/es-es/online/es-es/Img/tcm_ccm_indicator_orange.png)

- **Tipo de capacidad de concurrencia:** Un indicador naranja (crítico) aparece cuando el uso de un sitio para un tipo de capacidad alcanza entre el 76 % y el 100 % de saturación sostenida. En este nivel, es probable que se produzcan retrasos consecuentes en los trabajos en segundo plano y los usuarios corren un alto riesgo de recibir datos obsoletos.
- **Tipo de capacidad de uso:** Un indicador naranja (crítico) aparece cuando el consumo de un sitio alcanza el 100% de su límite asignado. Esto significa que el sitio ha agotado completamente su capacidad disponible para ese tipo. Cuando esto sucede, las llamadas pueden retrasarse o fallar, lo que puede causar interrupciones a sus usuarios.

Cuando vea estos indicadores, le recomendamos encarecidamente que revise la sección [Cuando vea indicadores de advertencia, críticos o de error](#indicators_next_steps) a continuación.

### Indicador rojo: error

![Imagen del indicador rojo (error).](/tableau/current/es-es/online/es-es/Img/tcm_ccm_indicator_red.png)

- **Todos los tipos de capacidad:** Un indicador rojo (error) aparece cuando los límites del sitio en conjunto superan los límites del inquilino. Esto puede ocurrir cuando hay cambios en la cantidad de licencias de Creator, lo que causa problemas de cumplimiento. Este problema debe resolverse inmediatamente mediante la reasignación de capacidad. Para obtener más información, consulte [Mensaje Reducir los límites del sitio](https://help.tableau.com/current/online/es-es/cloud_manager_capacity.htm#troubleshoot_reduce_limits).

### Cuando vea indicadores de advertencia, críticos o de error

Cuando vea resaltados amarillos, naranjas o rojos en el panel de administración de capacidad, revise la columna Recomendaciones.

Los sitios con límites de sitios de revisión son candidatos para la reasignación de capacidad. Al reasignar la capacidad, tenga en cuenta lo siguiente:

- Haga clic en el nombre del sitio para abrir la página Métricas de capacidades y obtener una vista más detallada.
- Para el sitio específico, haga clic en el menú Acciones y seleccione Personalizar límites del sitio. Para obtener más información, consulte [Capacidad administrada en Tableau Cloud Manager](https://help.tableau.com/current/online/es-es/cloud_manager_capacity.htm#allocate).

Los sitios con límites de sitio reducidos deben tener los límites de capacidad resaltados. Para obtener más información, consulte [Capacidad administrada en Tableau Cloud Manager](https://help.tableau.com/current/online/es-es/cloud_manager_capacity.htm#reduce_limits). Para reducir los límites de capacidad, consulte [Capacidad administrada en Tableau Cloud Manager](https://help.tableau.com/current/online/es-es/cloud_manager_capacity.htm#allocate).