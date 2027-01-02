---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: df5ffa706d973543f9184439cff24059c80e75de5291ac89055761d05123912a
title: Cómo se priorizan los trabajos programados del servidor
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server-linux/task_prioritization.md
canonical_url: https://help.tableau.com/current/server-linux/es-es/task_prioritization.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c0963116af8b7e5f78ce86554a2d4bb8f8d1bb9178c1a9e3171440f08d2f584a
description: Understand how scheduled server jobs are prioritized on Tableau Server.
---
[Saltar al contenido principal](#main-content)

# Cómo se priorizan los trabajos programados del servidor

## Trabajos y tareas

En Tableau Server, los usuarios pueden programar actualizaciones de extracción, suscripciones o flujos para que se ejecuten periódicamente. Estos **elementos programados** se denominan **tareas**. El proceso del procesador en segundo plano inicia instancias exclusivas de dichas tareas para ejecutarlas en el momento programado. Las **instancias exclusivas de las tareas** que se inician como resultado se denominan **trabajos**. También se crean **trabajos** para las ejecuciones que se inician **manualmente** haciendo clic en la opción **Ejecutar ahora**.

Por ejemplo, se crea una tarea de actualización de extracción para que se ejecute diariamente a las 9:00. Es una tarea de actualización de extracción y todos los días, a las 9:00, se creará un trabajo para que el procesador en segundo plano lo ejecute.

Puede asignar un número de prioridad a las Tareas y Horarios utilizando valores del 1 al 100. Cuanto menor sea el número, mayor será la prioridad: 1 es la mayor prioridad y 100 es la menor.

## Reglas de prioridad para los trabajos

Cuando se procesan subscripciones y actualizaciones de extractos programadas y ejecuciones de flujo, Tableau Server prioriza los trabajos en segundo plano en este orden:

1. Primero se efectúan los trabajos que estén en curso.
2. Las tareas o programas que inicie manualmente con Ejecutar ahora se inician cuando el siguiente proceso de componente de segundo plano está disponible. La excepción a esto son las tareas de flujo y los horarios. Las ejecuciones de flujo utilizan la prioridad de la tarea asignada para determinar el orden en el que deben ejecutarse. Si no hay una prioridad de tarea asignada, el valor predeterminado es 0, que es la prioridad más alta.
    
    Nota: Descubra cómo restringir la configuración de Ejecutar ahora - [Configuración de Server (general y de personalización)](https://help.tableau.com/current/server-linux/es-es/maintenance_set.htm).
3. Después se iniciarán los trabajos más prioritarios (con el menor número) independientemente del tiempo que lleven en cola.
    
    Para flujos y actualizaciones de extracción, esta es la prioridad de la tarea. La prioridad de la tarea se hereda de la prioridad del programa cuando se crea la tarea por primera vez. La prioridad de la tarea se puede cambiar posteriormente, pero vuelve al valor predeterminado cuando se vuelve a publicar la fuente de datos.
    
    Para las suscripciones, esta es la prioridad del programa. Si se han habilitado programas personalizados para las suscripciones, entonces la prioridad de esos trabajos se establece en 50.
    
    Por ejemplo, un trabajo con una prioridad de 20 se ejecutará antes que un trabajo cuya prioridad sea de 50 aunque este segundo lleve más tiempo esperando. Para cambiar la prioridad de las tareas, consulte [Crear o modificar un programa](https://help.tableau.com/current/server-linux/es-es/schedule_manage_create.htm).
4. Los trabajos con la misma prioridad se ejecutan en el orden en que se hayan añadido a la cola. El primer trabajo añadida a la cola se iniciará primero y, a continuación, el segundo.
5. Si hay varios trabajos con la misma prioridad que están programadas para ejecutarse a la vez, se inician en el orden de creación o habilitación. Los trabajos programados para la misma hora se ejecutan por tipo de tarea, comenzando primero la categoría más rápida de trabajos: ejecuciones de flujo, seguidas de alertas impulsadas por datos, seguidas de trabajos de sistema, seguidas de suscripciones, seguidas de creación de extracciones, seguidas de extracciones incrementales, y luego de extracciones completas.
    
    A los flujos que están programados para ejecutarse como parte de una tarea vinculada se les asigna la misma prioridad y se ejecutan en el orden en que están definidos en la tarea vinculada. Para obtener más información sobre las tareas vinculadas, consulte [Programar tareas vinculadas](https://help.tableau.com/current/server/es-es/prep_conductor_schedule_flow_task.htm#linked_tasks).
6. Como última medida de prevalencia, el procesador en segundo plano utiliza el tiempo de ejecución histórico. Los trabajos que se han ejecutado más rápido en las ejecuciones anteriores se priorizarán sobre los trabajos que han tardado más en el histórico.

**Nota:** Establecer límites de recursos de segundo plano en un sitio específico tendrá una cola adicional ya que estos trabajos se seleccionan después de otros trabajos de mayor prioridad. Para obtener más información, consulte [Límites de recursos del procesador en segundo plano de Tableau Server](https://help.tableau.com/current/server-linux/es-es/server-backgrounder-resource-limits.htm).

Las siguientes limitaciones también influyen cuando se realizan los trabajos:

- El número de trabajos simultáneos está limitado al número de procesos de componente de segundo plano que haya configurado para Tableau Server.
- Las actualizaciones independientes de la misma extracción o fuente de datos no se pueden ejecutar a la vez.
- Los trabajos asociados a un programa configurado para ejecutarse en serie se ejecutan uno a uno.