---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0188981025631fe5f9ea8f69698ee2cebe0819395ff2979b94a98f2a2b347b58
title: IA en Tableau y la confianza
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/tableau/tableau_gai_einstein_trust.md
canonical_url: https://help.tableau.com/current/tableau/es-es/tableau_gai_einstein_trust.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4cbee6c62e6c0d23d328247bd8fae2be8aa80715b2aaa690e8d1dd2eaf85c8ee
description: Explains Einstein Trust Layer security, PII masking, and data privacy principles governing AI features in Tableau.
---
[Saltar al contenido principal](#main-content)

# IA en Tableau y la confianza

> [!WARNING]
> 
> A partir del 14 de octubre de 2025, Data Cloud pasará a llamarse Data 360. Durante esta transición, es posible que vea referencias a Data Cloud en nuestra aplicación y documentación. Si bien el nombre es nuevo, la funcionalidad y el contenido permanecen sin cambios.

Es importante que sus datos permanezcan seguros mientras innova con nueva tecnología.Con IA en Tableau, mantenemos la confianza como el valor número uno y nos esforzamos por garantizar que sus datos estén seguros y al mismo tiempo crear experiencias precisas y seguras.

A partir de la versión 2025.3, podrá utilizar Tableau Agent en Tableau Server.Tableau Agent en Tableau Server requiere que se conecte a su propio proveedor de modelos grandes de lenguaje (LLM), como OpenAI o Azure OpenAI (disponible a partir de la versión 2026.2).Cuando utiliza su propio proveedor de LLM, sus solicitudes no pasarán por la Capa de confianza de Einstein ni utilizarán los acuerdos de proveedor del modelo de lenguaje grande (LLM) de Salesforce.Todo el tratamiento de datos, incluida la protección de PII, se rige por su propio proveedor y cualquier disposición que haya establecido.Para obtener más información, consulte [Activar la IA en su sitio de Tableau Server](https://help.tableau.com/current/server/es-es/sites_gai_server.htm).

El contenido de este tema se centra principalmente en el uso de las funcionalidades de IA en Tableau en Tableau Cloud.Cualquier contenido relacionado con el uso de las funcionalidades de IA en Tableau en Tableau Server se menciona específicamente.

## IA en Tableau y sus datos

En Tableau Cloud, para mantener sus datos seguros, Salesforce tiene acuerdos con proveedores de grandes modelos de datos (LLM), como Azure OpenAI.Las organizaciones pueden aprovechar las capacidades de IA generativa sin que se utilicen sus datos privados para entrenar el LLM.

En Tableau Server, se conectará a su propio proveedor de LLM directamente mediante su propia clave API o a través de una puerta de enlace personalizada (versión 2026.3 y posterior).Asegúrese de que su propio acuerdo de proveedor de LLM y la configuración relacionada cumplan con las políticas de seguridad de datos de su organización.Para obtener más información, consulte [Activar la IA en su sitio de Tableau Server](https://help.tableau.com/current/server/es-es/sites_gai_server.htm).

## IA generativa de confianza

_Solo se aplica a Tableau Cloud_

Las soluciones de IA generativa Einstein de Salesforce están diseñadas, desarrolladas y entregadas de acuerdo con cinco principios para conseguir una IA generativa de confianza.

- **Exactitud**: damos prioridad a la exactitud, la precisión y la recuperación en nuestros modelos, y respaldamos los resultados de nuestros modelos con explicaciones y fuentes siempre que sea posible.Recomendamos que un humano verifique la salida del modelo antes de compartirla con los usuarios finales.
- **Seguridad**: trabajamos para detectar y mitigar sesgos, toxicidad y resultados dañinos de los modelos utilizados en nuestros productos a través de técnicas de detección y mitigación líderes en la industria.
- **Transparencia**: Nos aseguramos de que nuestros modelos y funcionalidades respeten la procedencia de los datos y se basen en sus datos siempre que sea posible.
- **Empoderamiento**: Creemos que nuestros productos deberían aumentar las capacidades de las personas y hacerlas más eficientes y decididas en su trabajo.
- **Sostenibilidad**: nos esforzamos por crear modelos del tamaño adecuado que prioricen la precisión y reduzcan nuestra huella de carbono.

Para obtener más información sobre la IA de confianza, consulte [Investigación de Salesforce: IA de confianza](https://www.salesforceairesearch.com/trusted-ai)

## Idiomas y configuraciones regionales compatibles con IA en Tableau

Las funcionalidades de IA en Tableau son compatibles con el idioma inglés (en\_US).A partir de la versión 2025.1 (versión de febrero), se admite un subconjunto de idiomas adicionales para Tableau Agent y Tableau Pulse en las siguientes áreas de funcionalidades.Actualmente, la IA generativa en Tableau Catalog y Tableau Agent en la capacidad de preguntas y respuestas sobre dashboards solo admite inglés (en\_US).

- Resúmenes de información de Tableau Pulse y mejor coincidencia semántica para Ask Q&A
- Tableau Agent en Pulse (2025.2 y posterior)
- Tableau Agent en la creación web de Tableau Prep
- Tableau Agent en Tableau Prep Builder (2025.2 y posterior)
- Tableau Agent en la creación de visualizaciones
- Tableau Agent para dashboards: descripción general e información (Tableau Cloud versión 2026.2.4 y posteriores)
- Tableau Agent en Tableau Desktop

### PII, seguridad de datos y soporte multilingüe

La compatibilidad con PII puede variar según si utiliza Tableau Agent en Tableau Cloud o Tableau Server.

#### Tableau Cloud

La capa de confianza de Einstein está diseñada teniendo en cuenta los patrones de PII regionales y específicos del idioma.Las funcionalidades de IA en Tableau, cuando se conectan a Tableau Cloud, heredan la capa de confianza de Einstein y los controles de seguridad para los idiomas compatibles.Es posible que algunos idiomas no admitan totalmente el enmascaramiento de datos basado en patrones, la detección de toxicidad o los datos de auditoría y comentarios.

Para obtener más información sobre los tipos de datos admitidos y la detección de toxicidad disponible por idioma, así como los tipos de datos de auditoría recopilados para la IA generativa, consulte [Compatibilidad con regiones e idiomas de la Capa de confianza de Einstein](https://help.salesforce.com/s/articleView?id=ai.generative_ai_trust_lang_region.htm&type=5), [Datos de auditoría y comentarios de IA generativa](https://help.salesforce.com/s/articleView?id=ai.generative_ai_feedback_about.htm&type=5) y [Enmascaramiento de datos de modelos grandes de lenguaje](https://help.salesforce.com/s/articleView?id=ai.generative_ai_mask_data.htm&type=5) en la ayuda de Salesforce.

#### Tableau Server (versión 2025.3 o posterior)

Las funciones de IA en Tableau cuando se conectan a Tableau Server no pasan por la Capa de confianza de Einstein.En su lugar, sus solicitudes se envían a su propio proveedor de LLM, ya sea directamente o a través de una puerta de enlace personalizada.Esto incluye el enmascaramiento de PII para diferentes idiomas.Usted es responsable de garantizar que su servicio y su acuerdo puedan detectar y proteger la PII de manera efectiva en los idiomas que admite Tableau Agent.

Se respeta la seguridad a nivel de fila con filtros de fuente de datos.

Para obtener más información, consulte [Activar la IA en su sitio de Tableau Server](https://help.tableau.com/current/server/es-es/sites_gai_server.htm).

### Idiomas y configuraciones regionales por área de funcionalidades

Al utilizar Tableau Agent en Tableau Cloud o Tableau Server (versión 2025.3 o posterior), el lenguaje utilizado en la respuesta de IA generativa se basa en el Idioma establecido en Configuración de mi cuenta.Si la Configuración de mi cuenta aparece como No especificado, se utilizará la configuración de idioma del navegador.

Al utilizar Tableau Agent en Tableau Desktop y Tableau Prep Builder, el idioma utilizado en la respuesta de IA generativa se basa en el idioma seleccionado en el menú Ayuda > Seleccionar idioma.

También se admiten los siguientes idiomas.

#### Resúmenes de información de Tableau Pulse y Tableau Agent en Pulse

**Nota**: El enmascaramiento de la Capa de confianza de Einstein admite 6 idiomas principales; otros pueden reducir la calidad de la respuesta.Los nombres de métrica se conservan en su idioma original.La detección del idioma de entrada puede variar en configuraciones regionales no compatibles.

<table style="width: 100%;" class="table--plain"><colgroup><col><col></colgroup><tbody><tr><td><b>Idioma</b></td><td><b>Código</b></td></tr><tr><td>Chino (simplificado)</td><td>zh_CN</td></tr><tr><td>Chino (tradicional)</td><td>zh_TW</td></tr><tr><td>Holandés</td><td>nl_NL</td></tr><tr><td>Inglés (Reino Unido)</td><td>en_GB</td></tr><tr><td>Inglés (Estados Unidos)</td><td>en_US</td></tr><tr><td>Francés (Canadá)</td><td>fr_CA</td></tr><tr><td>Francés (Francia)</td><td>fr_FR</td></tr><tr><td>Alemán</td><td>de_DE</td></tr><tr><td>Italiano</td><td>it_IT</td></tr><tr><td>Japonés</td><td>ja_JP</td></tr><tr><td>Coreano</td><td>ko_KR</td></tr><tr><td>Portugués (Brasil)</td><td>pt_BR</td></tr><tr><td>Español</td><td>es_ES</td></tr><tr><td>Sueco</td><td>sv_SE</td></tr><tr><td>Thai</td><td>th_TH</td></tr></tbody></table>

#### Tableau Agent en la creación web de Tableau Prep

**Nota**: El enmascaramiento de datos basado en patrones y la detección de toxicidad actualmente no son compatibles con francés (Canadá), coreano y portugués.

<table style="width: 100%;" class="table--plain"><colgroup><col><col></colgroup><tbody><tr><td><b>Idioma</b></td><td><b>Código</b></td></tr><tr><td>Chino (simplificado) disponible a partir de la versión 2025.3</td><td>zh_CN</td></tr><tr><td>Chino (tradicional) disponible a partir de la versión 2025.3</td><td>zh_TW</td></tr><tr><td>Holandés (disponible a partir de la versión 2025.3)</td><td>nl_NL</td></tr><tr><td>Inglés (Reino Unido)</td><td>en_GB</td></tr><tr><td>Inglés (Estados Unidos)</td><td>en_US</td></tr><tr><td>Francés (Canadá) disponible a partir de la versión 2025.2</td><td>fr_CA</td></tr><tr><td>Francés (Francia)</td><td>fr_FR</td></tr><tr><td>Alemán</td><td>de_DE</td></tr><tr><td>Italiano</td><td>it_IT</td></tr><tr><td>Japonés</td><td>ja_JP</td></tr><tr><td>Coreano (disponible a partir de la versión 2025.2)</td><td>ko_KR</td></tr><tr><td>Portugués (Brasil)</td><td>pt_BR</td></tr><tr><td>Español</td><td>es_ES</td></tr><tr><td>Sueco (disponible a partir de la versión 2025.3)</td><td>sv_SE</td></tr><tr><td>Thai (disponible a partir de la versión 2025.3)</td><td>th_TH</td></tr></tbody></table>

#### Tableau Agent en Tableau Prep Builder

Tableau Agent en Tableau Prep Builder está disponible a partir de la versión 2025.2

**Nota**: El enmascaramiento de datos basado en patrones y la detección de toxicidad actualmente no son compatibles con francés (Canadá), coreano y portugués.

<table style="width: 100%;" class="table--plain"><colgroup><col><col></colgroup><tbody><tr><td><b>Idioma</b></td><td><b>Código</b></td></tr><tr><td>Chino (simplificado) disponible a partir de la versión 2025.3</td><td>zh_CN</td></tr><tr><td>Chino (tradicional) disponible a partir de la versión 2025.3</td><td>zh_TW</td></tr><tr><td>Holandés (disponible a partir de la versión 2025.3)</td><td>nl_NL</td></tr><tr><td>Inglés (Reino Unido)</td><td>en_GB</td></tr><tr><td>Inglés (Estados Unidos)</td><td>en_US</td></tr><tr><td>Francés (Canadá) disponible a partir de la versión 2025.2</td><td>fr_CA</td></tr><tr><td>Francés (Francia)</td><td>fr_FR</td></tr><tr><td>Alemán</td><td>de_DE</td></tr><tr><td>Italiano</td><td>it_IT</td></tr><tr><td>Japonés</td><td>ja_JP</td></tr><tr><td>Coreano (disponible a partir de la versión 2025.2)</td><td>ko_KR</td></tr><tr><td>Portugués (Brasil)</td><td>pt_BR</td></tr><tr><td>Español</td><td>es_ES</td></tr><tr><td>Sueco (disponible a partir de la versión 2025.3)</td><td>sv_SE</td></tr><tr><td>Thai (disponible a partir de la versión 2025.3)</td><td>th_TH</td></tr></tbody></table>

#### Tableau Agent: creación web y descripción general e información del dashboard

**Nota**: El enmascaramiento de datos basado en patrones y la detección de toxicidad actualmente no son compatibles con francés (Canadá), coreano y portugués.

<table style="width: 100%;" class="table--plain"><colgroup><col><col></colgroup><tbody><tr><td><b>Idioma</b></td><td><b>Código</b></td></tr><tr><td>Chino (simplificado) disponible a partir de la versión 2025.3</td><td>zh_CN</td></tr><tr><td>Chino (tradicional) disponible a partir de la versión 2025.3</td><td>zh_TW</td></tr><tr><td>Holandés (disponible a partir de la versión 2025.3)</td><td>nl_NL</td></tr><tr><td>Inglés (Reino Unido)</td><td>en_GB</td></tr><tr><td>Inglés (Estados Unidos)</td><td>en_US</td></tr><tr><td>Francés (Canadá) disponible a partir de la versión 2025.2</td><td>fr_CA</td></tr><tr><td>Francés (Francia)</td><td>fr_FR</td></tr><tr><td>Alemán</td><td>de_DE</td></tr><tr><td>Italiano</td><td>it_IT</td></tr><tr><td>Japonés</td><td>ja_JP</td></tr><tr><td>Coreano (disponible a partir de la versión 2025.2)</td><td>ko_KR</td></tr><tr><td>Portugués (Brasil)</td><td>pt_BR</td></tr><tr><td>Español</td><td>es_ES</td></tr><tr><td>Sueco (disponible a partir de la versión 2025.3)</td><td>sv_SE</td></tr><tr><td>Thai (disponible a partir de la versión 2025.3)</td><td>th_TH</td></tr></tbody></table>

#### Tableau Agent en Tableau Desktop

**Nota**: El enmascaramiento de datos basado en patrones y la detección de toxicidad actualmente no son compatibles con francés (Canadá), coreano y portugués.

<table style="width: 100%;" class="table--plain"><colgroup><col><col></colgroup><tbody><tr><td><b>Idioma</b></td><td><b>Código</b></td></tr><tr><td>Chino (simplificado) disponible a partir de la versión 2025.3</td><td>zh_CN</td></tr><tr><td>Chino (tradicional) disponible a partir de la versión 2025.3</td><td>zh_TW</td></tr><tr><td>Holandés (disponible a partir de la versión 2025.3)</td><td>nl_NL</td></tr><tr><td>Inglés (Reino Unido)</td><td>en_GB</td></tr><tr><td>Inglés (Estados Unidos)</td><td>en_US</td></tr><tr><td>Francés (Canadá) disponible a partir de la versión 2025.2</td><td>fr_CA</td></tr><tr><td>Francés (Francia)</td><td>fr_FR</td></tr><tr><td>Alemán</td><td>de_DE</td></tr><tr><td>Italiano</td><td>it_IT</td></tr><tr><td>Japonés</td><td>ja_JP</td></tr><tr><td>Coreano (disponible a partir de la versión 2025.2)</td><td>ko_KR</td></tr><tr><td>Portugués (Brasil)</td><td>pt_BR</td></tr><tr><td>Español</td><td>es_ES</td></tr><tr><td>Sueco (disponible a partir de la versión 2025.3)</td><td>sv_SE</td></tr><tr><td>Thai (disponible a partir de la versión 2025.3)</td><td>th_TH</td></tr></tbody></table>

## Selección de LLM y enrutamiento de solicitudes de LLM con reconocimiento geográfico

_Solo se aplica a Tableau Cloud_

Tableau Agent no admite la selección de un modelo grande de lenguaje (LLM) administrado por Salesforce.En cambio, Tableau prueba y selecciona el mejor modelo para usarlo en función del rendimiento, la precisión y el coste.

Los modelos utilizados por Tableau Agent admiten el enrutamiento según la ubicación geográfica a través de la plataforma de IA generativa de Einstein.La proximidad a la instancia de Azure OpenAI más cercana la determina la región de Data Cloud de su organización de Salesforce conectada.Si un modelo no está disponible en su región de Data Cloud, o si no hay suficiente capacidad disponible, las solicitudes se enrutan a la región de EE. UU.

Para obtener información sobre qué modelos de LLM se utilizan actualmente en su versión de Tableau Agent, consulte [IA en Tableau y uso de datos](https://help.tableau.com/current/tableau/es-es/tableau_gai_data.htm).Para obtener más información sobre el enrutamiento de solicitudes de LLM con reconocimiento geográfico, consulte [Enrutamiento de solicitudes de LLM con reconocimiento geográfico en la plataforma de IA generativa de Einstein](https://help.salesforce.com/s/articleView?id=ai.generative_ai_platform_geo_aware_routing.htm&type=5) y [Enrutamiento de modelos geoconscientes](https://developer.salesforce.com/docs/einstein/genai/guide/supported-models.html#geo-aware-models) en la ayuda de Salesforce.

## La capa de confianza de Einstein en acción

_Solo se aplica a Tableau Cloud_

IA en Tableau para Tableau Cloud funciona con Einstein AI y hereda la Capa de confianza de Einstein y controles de seguridad.

### Tableau Pulse

Los resúmenes de información se basan en información basada en plantillas y valores calculados mediante modelos estadísticos deterministas.Tableau Pulse también se basa en una capa de métricas que proporciona un espacio limitado y seguro para detectar información valiosa.Tableau Pulse utiliza la IA generativa para mejorar y sintetizar el lenguaje de la información generada mediante Tableau.El resultado son conocimientos resumidos en un lenguaje fácil de entender con el que el usuario puede interactuar rápidamente.

Una mejor coincidencia semántica para Ask Q&A mejora la coincidencia semántica para cualquier idioma.Los textos de preguntas e informaciones se envían a OpenAI como parte del proceso de cálculo de la coincidencia semántica.Todas las llamadas a OpenAI pasan por la capa de confianza de Einstein.

Tableau Agent en Pulse utiliza algoritmos estadísticos para examinar métricas agrupadas y descubrir información que sea relevante, interesante y que valga la pena investigar.Tableau Agent en Pulse utiliza inteligencia artificial generativa para generar información clave intuitiva, visualizaciones relevantes, referencias de fuentes y preguntas de seguimiento sugeridas.Como Tableau funciona con inteligencia artificial, puede hacer preguntas con sus propias palabras para obtener respuestas en lenguaje natural sobre sus datos.

Tableau Agent en Pulse admite preguntas y respuestas multilingües, alineadas con los idiomas admitidos por Tableau Cloud.Las preguntas sugeridas, las preguntas de seguimiento y los resúmenes de información se adaptan al entorno lingüístico del sitio.Tableau Agent en Pulse detecta el idioma de entrada a medida que los usuarios hacen preguntas y devuelve sin problemas las respuestas del LLM en ese idioma, incluso si difiere del idioma del sitio o de los datos.Los nombres de las métricas y los filtros siempre se conservan en el idioma original de su creación para que sean más claros y coherentes.

**Nota**: El enmascaramiento de la Capa de confianza de Einstein admite 6 idiomas principales; otros pueden reducir la calidad de la respuesta.Los nombres de métrica se conservan en el idioma original.La detección del idioma de entrada puede variar en configuraciones regionales no compatibles.

Tableau Agent en Pulse, a través de la Capa de confianza de Einstein utiliza técnicas avanzadas de coincidencia de patrones y aprendizaje automático para detectar datos confidenciales en los mensajes.La información de identificación personal (PII), como nombres y direcciones de correo electrónico, se enmascara automáticamente mediante el aprendizaje automático.Para obtener mejores resultados, considere estructurar sus datos con identificadores de entidad claros y etiquetas de campo coherentes para minimizar la ambigüedad y garantizar resultados precisos cuando se aplique el enmascaramiento.

### Tableau Agent

**Nota**: Cuando se trata de gestionar sus datos, existen algunas diferencias dependiendo de si está utilizando Tableau Agent con Tableau Cloud o con Tableau Server.Para obtener más información, consulte [Tableau Agent en acción en Tableau Server (versión 2025.3 y posteriores).](#Tableau)Independientemente de la conexión que use, el resultado del LLM es una visualización, un plan de flujo de Prep, un cálculo o una descripción de recursos lista para su revisión.

Para permitir que Tableau Agent devuelva una visualización, analice un dashboard, cree o explique un cálculo, limpie y transforme o haga sugerencias de limpieza para un flujo, o sugiera una descripción de recursos, primero debemos conectar Tableau Agent a sus datos.

Cuando inicie Tableau Agent, consultamos la fuente de datos a la que está conectado y creamos un resumen que incluye metadatos de campo, como los subtítulos de campo, descripciones de campo de los comentarios (primeros 150 caracteres) en Tableau Desktop o de Tableau Catalog, funciones de datos y tipos de datos.También toma muestras de hasta 1000 valores de campo únicos si el tipo de datos es una cadena (texto).Este resumen se envía al modelo de lenguaje grande (LLM) para crear inserciones de vectores para que Tableau Agent pueda comprender el contexto de sus datos.La creación del resumen ocurre dentro de Tableau y el LLM olvida los datos de contexto del resumen tan pronto como se crean las inserciones de vectores.

A partir de la versión 2026.3.1, para mejorar las respuestas de las preguntas y respuestas del dashboard, cuando inicie Tableau Agent, este tomará muestras automáticamente de sus datos.Para obtener más información, consulte [Preguntas y respuestas del dashboard](https://help.tableau.com/current/pro/desktop/es-es/dashboard-narratives.htm#dashboard-qa).

Cuando escribe una pregunta o solicitud en el panel de conversación, un mensaje combinado que consta de la entrada del usuario, metadatos que describen el estado actual de la visualización (creación web) o flujo de Tableau Prep y el contexto histórico del panel de conversación fluye a través de la capa de confianza de Einstein al LLM.

Si utiliza Tableau Agent en Tableau Cloud, el mensaje fluye a través de la Capa de confianza de Einstein al LLM.

La Capa de confianza de Einstein se puede utilizar para enmascarar información de identificación personal (PII) usando enmascaramiento de datos basado en patrones antes de enviarla al LLM.Mediante el uso de técnicas de aprendizaje automático y coincidencia de patrones, la información de identificación personal (PII) en los mensajes se reemplaza con tokens genéricos y luego se desenmascara con valores originales en la respuesta.Para obtener más información sobre el enmascaramiento de PII, consulte [Compatibilidad con el idioma de la región de Capa de confianza de Einstein](https://help.salesforce.com/s/articleView?id=ai.generative_ai_trust_lang_region.htm&type=5) en la ayuda de Salesforce.

La respuesta regresa a través de Capa de confianza de Einstein para comprobar la toxicidad y desenmascarar los datos enmascarados.Debido a nuestras políticas de retención de datos cero implementadas con nuestros proveedores externos de LLM, cualquier dato enviado al LLM no se conserva y se elimina después de enviar una respuesta.

Técnicas como esta garantizan que nuestros productos adopten la IA generativa de manera confiable.Al mismo tiempo, los datos de sus clientes no se utilizan para entrenar ningún modelo global.

¿Desea obtener más información sobre la capa de confianza de Einstein?Consulte [Capa de confianza de Einstein: diseñada para la confianza](https://help.salesforce.com/s/articleView?id=ai.generative_ai_trust_arch.htm&type=5) en la ayuda de Salesforce, o complete el módulo [Capa de confianza de Einstein](https://trailhead.salesforce.com/content/learn/modules/the-einstein-trust-layer) en Salesforce Trailhead.

## Tableau Agent en acción en Tableau Server (versión 2025.3 y posteriores).

**Nota**: Tableau Agent en Tableau Server está disponible para las funcionalidades de creación de visualizaciones y preparación de datos de Tableau Prep.A partir de la versión 2026.3, Tableau Agent para dashboards está disponible en versión beta con Tableau Server+.

Si utiliza Tableau Agent en Tableau Server, utilizará el proveedor de LLM de su organización, como OpenAI o Azure OpenAI (disponible a partir de Tableau Server 2026.2).A partir de la versión 2026.3, también puede conectarse a una puerta de enlace personalizada para usar cualquier modelo.

Cuando escribe una pregunta o solicita algo en el panel de conversación, el mensaje no utiliza la Capa de confianza de Einstein.Esto significa que las funcionalidades integradas de Tableau para ocultar información personal y administrar datos no funcionarán.En su lugar, Tableau envía su pregunta de usuario y una pequeña muestra aleatoria de valores por campo a su cuenta de LLM.

Usted es responsable de cualquier protección de datos o enmascaramiento de PII que ocurra por parte de su proveedor.Asegúrese de que su propio acuerdo de proveedor de LLM y la configuración relacionada sigan las políticas de seguridad de datos de su organización.

Para obtener más información, consulte [Activar la IA en su sitio de Tableau Server](https://help.tableau.com/current/server/es-es/sites_gai_server.htm).

## Tableau Agent en acción en Tableau Studio

**Nota**: Tableau Agent en Tableau Studio requiere Tableau Desktop versión 2026.3.1 o posterior, un permiso de sitio Creator o superior y que haya iniciado sesión en un sitio de Tableau con una licencia elegible.Para obtener más información, consulte [Usar Tableau Agent para Tableau Studio.](https://help.tableau.com/current/pro/desktop/es-es/tableau-studio-agent.htm)  
Cómo se gestionan sus datos depende de si inicia sesión en un sitio de Tableau Cloud o Tableau Server.Independientemente de lo que use, el resultado del LLM es algo que debe revisar, como una visualización, un cálculo o una extensión.

### Conectar Tableau Agent a sus datos

Cuando se conecta a una fuente de datos y abre Tableau Agent, Tableau Studio consulta la fuente de datos y crea un resumen.El resumen se envía al LLM para crear inserciones de vectores para que Tableau Agent comprenda el contexto de sus datos.El LLM olvida el resumen tan pronto como se crean las incrustaciones.

### Enviar una solicitud

Cuando escribe una solicitud en la ventana de Tableau Agent, Tableau Studio combina su entrada, los metadatos sobre el estado actual de su libro de trabajo y los mensajes anteriores de la conversación en una sola solicitud.

- **Tableau Cloud:** La solicitud fluye a través de la Capa de confianza de Einstein al LLM.Si está conectado a una organización de Salesforce configurada, la Capa de confianza de Einstein enmascara la PII mediante el enmascaramiento de datos basado en patrones antes de enviar la solicitud y la desenmascara en la respuesta.El LLM no retiene sus datos, y sus datos no se utilizan para entrenar modelos globales.
- Tableau Server: La solicitud no utiliza la Capa de confianza de Einstein.Tableau Studio envía su solicitud y una pequeña muestra aleatoria de valores por campo directamente al proveedor de LLM de su organización.La protección de la PII, la retención de datos y la seguridad se rigen por su acuerdo con ese proveedor.

Si utiliza la configuración predeterminada de Tableau Agent sin conectar una organización de Salesforce personalizada, está conectado a una organización de Salesforce compartida que tiene la Capa de confianza de Einstein habilitada previamente.

### Información almacenada en su equipo

Tableau Agent guarda el historial de chat y recuerda detalles como sus preferencias.Los recuerdos se guardan en Mi repositorio de Tableau/Tableau Agent/.memories.

### Revisar los resultados

Revise todo lo que crea Tableau Agent antes de usarlo o compartirlo.Editar un mensaje en el chat no deshace los cambios en su libro de trabajo.Para revertirlos, use Deshacer.

## Revisión de los resultados de la IA generativa

IA en Tableau es una herramienta que puede ayudarle a descubrir conocimientos rápidamente, tomar decisiones comerciales más inteligentes y ser más productivo.Esta tecnología no reemplaza el juicio humano.Usted es, en última instancia, responsable de los resultados generados por LLM que incorpore en su análisis de datos y comparta con sus usuarios.

Ya sea sugiriendo pasos o generando cálculos para usar en un flujo de Tableau Prep, resumiendo información sobre las métricas que sigue o creando visualizaciones a partir de sus datos o creando borradores de descripciones de sus recursos de datos, es importante verificar siempre que el resultado del LLM sea preciso y apropiado.

Concéntrese en la precisión y seguridad del contenido antes de incorporarlo a sus flujos, visualizaciones y análisis.

- **Exactitud**: la IA generativa a veces puede “alucinar” (fabricar resultados que no se basan en hechos ni en fuentes existentes).Antes de incorporar cualquier sugerencia, verifique que los detalles clave sean correctos.Por ejemplo, ¿la sintaxis propuesta para un cálculo es compatible con Tableau?
- **Sesgo y toxicidad**: debido a que la IA es creada por humanos y entrenada con datos creados por humanos, también puede contener prejuicios contra grupos históricamente marginados.En raras ocasiones, algunos resultados pueden contener lenguaje dañino.Verifique sus resultados para asegurarse de que sean apropiados para sus usuarios.
- **Preparar los datos**: Aproveche al máximo Tableau Agent optimizando sus datos para la inteligencia artificial.Aplique estas [prácticas recomendadas](https://help.tableau.com/current/online/es-es/web_author_einstein_best_practice.htm) o, para ayudar a Tableau Agent para dashboards a comprender su negocio, puede cargar Preferencias empresariales en sus libros de trabajo.Si utiliza Tableau Knowledge, Tableau Agent para dashboards también puede usar las preferencias empresariales globales al procesar y responder a las solicitudes de los usuarios.Para obtener más información, consulte [Mejorar la calidad de las respuestas para preguntas y respuestas del dashboard](https://help.tableau.com/current/pro/desktop/es-es/dashboard-narratives.htm#improve-response-quality-for-dashboard-qa) y [Acerca de Tableau Knowledge](https://help.tableau.com/current/online/es-es/tableau_knowledge_about.htm).

Si el resultado no cumple con sus estándares o necesidades comerciales, no es necesario que lo utilice.Algunas funcionalidades le permiten editar la respuesta directamente antes de aplicarla a sus datos y también puede intentar comenzar de nuevo para generar otro resultado.Para ayudarnos a mejorar el resultado, infórmenos sobre qué estaba mal utilizando los botones de aprobación y desaprobación cuando estén disponibles y proporcione comentarios.