---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e61d79683b3755a5a43024abc70fe746a5ab896ca22eab8bb7438ff9e70de88d
title: Añadir habilidades de Tableau Studio
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/public/desktop/tableau-studio-skills.md
canonical_url: https://help.tableau.com/current/public/desktop/es-es/tableau-studio-skills.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ee76783ed1a3bb5e2ffb2d45db82e4b04aa71944a50bd2d5bc0a07ebd566f1df
description: Las habilidades de Tableau Studio son capacidades seleccionadas y flujos de trabajo de análisis reutilizables que permiten a Tableau Agent completar tareas especializadas en Tableau Studio
---
[Saltar al contenido principal](#main-content)

# Añadir habilidades de Tableau Studio

Las habilidades de Tableau Studio son capacidades seleccionadas y flujos de trabajo de análisis reutilizables que permiten a Tableau Agent completar tareas especializadas en Tableau Studio.

Cada habilidad capacita a Tableau Agent para realizar una tarea específica con mayor eficacia, ya sea revisar un libro de trabajo, solucionar problemas en un cálculo erróneo, auditar la calidad de los datos o limpiar hojas de trabajo duplicadas.Simplemente describa sus objetivos en un lenguaje sencillo y Tableau Agent detectará e invocará automáticamente la habilidad adecuada directamente en su flujo de trabajo de creación.

Tableau Studio viene instalado con varias habilidades integradas.Puede encontrar e instalar más habilidades en Tableau Exchange o crear sus propias habilidades personalizadas.

## Funcionamiento de las habilidades

Cada habilidad tiene una lista corta de frases desencadenantes.Cuando le pregunta a Tableau Agent algo que coincide con una de esas frases, el agente selecciona automáticamente la habilidad correspondiente.No necesita abrir ni ejecutar la habilidad usted mismo.Además, cada habilidad tiene su propio comando de barra para acceder directamente.

Sin una habilidad, el agente responde a su solicitud utilizando conocimientos generales.Con la habilidad adecuada instalada, el agente sigue un flujo de trabajo probado paso a paso para esa tarea, revisa su trabajo y le indica con claridad lo que pudo y no pudo hacer.

## ¿Qué tipos de habilidades están disponibles?

Las habilidades se agrupan en siete categorías para que pueda encontrar la adecuada para el trabajo:

| Category | En qué ayudan |
| --- | --- |
| Soporte de análisis | Tareas de análisis más amplias: orientarse en un libro de trabajo heredado, crear análisis hipotéticos, redactar descripciones detalladas del presentador y explicar los dashboards a partes interesadas no técnicas. |
| Crear y diseñar | Planificación o evaluación de un dashboard: diseño, color, descripciones emergentes, anotaciones, crítica de visualizaciones y diseños para teléfonos. |
| Cálculos | Leer, escribir, refactorizar, traducir (por ejemplo, desde SQL o DAX), documentar, explicar, depurar y optimizar campos calculados. |
| Calidad del contenido | Comprobaciones de higiene: ortografía, preparación para la localización, adecuación del tipo de gráfico, coherencia del formato, subtítulos y reescritura de descripciones emergentes. |
| Datos y modelo | Fuentes de datos, uniones de columnas, relaciones, esquema, extracciones y funciones geográficas. |
| Publicar e implementar | Preparar un libro de trabajo para su entrega: comprobaciones previas, preparación para la publicación, rendimiento, limpieza y detección de hojas duplicadas. |
| Metadatos (solo para administradores de Tableau) | Habilidades sobre el propio Studio: introducción, aprendizaje de los conceptos básicos de Tableau, consejos sobre las indicaciones y creación o calificación de sus propias habilidades. |

## Dónde encontrar habilidades

Las habilidades se dividen en dos tipos principales: habilidades integradas y habilidades personalizadas.

### Habilidades integradas

Tableau Studio viene instalado con muchas habilidades creadas por Tableau para que pueda empezar.Añadimos más habilidades integradas con frecuencia.

1. Para ver la lista de habilidades integradas, vaya a Tableau Agent.
2. En el cuadro de chat, seleccione el comando de barra para ver las habilidades que ya están incorporadas, junto con una breve descripción de lo que hacen.
3. Desplácese por la lista de habilidades o escriba una consulta en el cuadro de búsqueda para encontrar habilidades específicas.

### Habilidades personalizadas

Para ampliar Tableau Agent más allá de sus capacidades predeterminadas, puede crear su propia habilidad o buscar habilidades predefinidas en Tableau Exchange que se adapten a su trabajo específico.

En Tableau Exchange puede:

- Buscar por palabra clave
- Explorar por categoría
- Filtrar por etiqueta

¿Por qué no instalar todo?Cada habilidad instalada compite por la atención del agente cuando este decide cómo responder.Instalar solo las habilidades que necesita mantiene al agente centrado y hace más probable que se active la habilidad correcta.

### Acceder a las habilidades y usarlas

#### Usar una habilidad integrada

Escriba una solicitud en el agente de Studio utilizando lenguaje natural que explique lo que desea hacer. Por ejemplo:

“Soy nuevo aquí” o “¿Por dónde empiezo?” inicia Onboarding Concierge.“Enséñeme Tableau” o “¿Qué es la tarjeta Marcas?” inicia Studio Primer.“¿Por qué el agente no hizo esto?” o “¿Qué habilidad debo usar para…?” inicia Prompt Coach.

#### Instalar una habilidad desde Tableau Exchange

1. En el cuadro de chat de Tableau Agent, vaya a Más acciones en la barra de herramientas superior derecha y seleccione Habilidades.
2. seleccione \+ Añadir habilidad
    
    El cuadro de diálogo Intercambio de habilidades se abre en una nueva ventana.
    
    \[insert screenshot\]
3. Busque lo que necesita o navegue por categoría.
4. Seleccione la habilidad para obtener más información sobre lo que hace y sus frases desencadenantes de ejemplo.
5. Seleccione Descargar.

La habilidad se descarga en su instancia de Tableau Agent y aparece en la parte inferior de la lista de habilidades, preparada para su uso.

#### Crear una habilidad personalizada

1. Solicite a Tableau Agent que “cree una habilidad” o seleccione /skill-creator.
2. Siga las instrucciones paso a paso proporcionadas por el Creador de habilidades.
3. Cuando haya terminado, pídale a Tableau Agent que lo revise con la habilidad Skill Grader (/skill-grader-studio).

### Ejecutar una habilidad

Hay dos formas de iniciar una habilidad una vez instalada:

- **Describa lo que desea**.Por ejemplo, “Compruebe la calidad de los datos en esta fuente de datos”.Tableau Agent relaciona su solicitud con la habilidad correcta.
- **Use un comando de barra**.Algunas habilidades también responden a un comando de barra diagonal, como /datareview.\[TBD: confirm which Skills support slash commands and where users can see the list\]

## Consejos para obtener la habilidad adecuada

- Sea específico con la tarea: “revisar este libro de trabajo antes de publicarlo” funciona mejor que “comprobar esto”.
- Abra el libro de trabajo con el que desea trabajar antes de preguntar, para que Tableau Agent pueda leerlo.
- Si se ejecuta la habilidad incorrecta, o no se ejecuta ninguna, pídale al Asesor de mensajes: “Ayúdeme a formular esto”.Le proporcionará una línea para pegar que utiliza el activador exacto de la habilidad.
- Las habilidades le indican cuándo no pueden realizar parte de una tarea y qué hicieron en su lugar.Lea el resumen al final de cada respuesta.

### Consulte también

Guía para desarrolladores de Tableau Studio \[TBD: link\]

Habilidades en Tableau Exchange \[TBD: link\]