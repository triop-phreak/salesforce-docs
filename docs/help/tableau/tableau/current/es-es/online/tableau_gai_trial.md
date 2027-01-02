---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8e2f9032e0f8e3c16b355fef79243e588b7b1cce7c517a157c4c338322b6cc28
title: Probar Tableau Agent en Pulse
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/online/tableau_gai_trial.md
canonical_url: https://help.tableau.com/current/online/es-es/tableau_gai_trial.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e3cb298f851ff9dc00ced044ec3ae4aad35e5d647b530991935b167f22cfc636
description: Try Tableau Agent in Pulse for a limited time on an existing Tableau Cloud site.
products:
  - Tableau Cloud
---
[Saltar al contenido principal](#main-content)

# Probar Tableau Agent en Pulse

**Nota:** Enhanced Q&A (Descubrir) ha cambiado de nombre a Tableau Agent en Pulse.La funcionalidad sigue siendo la misma.Solo ha cambiado el nombre.Verá el cambio de nombre en las próximas versiones.

Probar IA es una prueba de 60 días de determinadas funcionalidades de Tableau Agent para sitios de Tableau Cloud existentes.Tableau Agent en Pulse está incluido en esta prueba.Con Tableau Agent en Pulse, sus usuarios tienen una forma conversacional de explorar grupos de métricas y obtener información.Durante la prueba, no hay límites en el número de preguntas que los usuarios pueden hacer.Para obtener más información sobre Tableau Agent en Pulse, consulte [Realizar preguntas y descubrir información en Tableau Pulse](https://help.tableau.com/current/online/es-es/pulse_ask_discover_qa.htm).

Fuera de la prueba, Tableau Agent en Pulse requiere una edición de licencia de Tableau+.Una vez finalizada la prueba, póngase en contacto con su representante de ventas para adquirir una edición de licencia de Tableau+ y dar a sus usuarios acceso continuado.

Probar IA es la única forma de probar Tableau Agent en Pulse en un sitio de Tableau existente.Probar IA no proporciona acceso a otras funcionalidades de IA en Tableau, como Tableau Agent en la creación web o Tableau Agent para dashboards.La única forma de probar esas funcionalidades de IA en Tableau es con una prueba de un nuevo sitio de Tableau Cloud.No hay forma de probar esas funcionalidades en un sitio de Tableau existente.Para obtener más información, consulte [Activar la IA en Tableau con una prueba del sitio nuevo de Tableau Cloud](https://help.tableau.com/current/online/es-es/setup_tabAI_site_setting.htm#GenAI_trial).

Las dos funcionalidades adicionales de IA en Tableau para Tableau Pulse son los resúmenes de información y la coincidencia semántica al hacer preguntas.Estas funcionalidades están disponibles sin una edición de licencia de Tableau+, por lo que no necesita Probar IA para activarlas.

## Cómo IA en Tableau protege sus datos

Tableau Agent en Pulse se basa en la capa de confianza de Salesforce Einstein, que mantiene sus datos seguros.Además, Tableau Agent en Pulse usa Azure OpenAI para garantizar la residencia de datos y el escalado geográfico.La Capa de confianza de Einstein detecta datos confidenciales, como información de identificación personal (PII), y enmascara automáticamente esa PII antes de enviar indicaciones al modelo grande de lenguaje (LLM).El proveedor de LLM no retiene sus datos ni los utiliza para entrenar el LLM.Para obtener más información sobre cómo IA en Tableau protege sus datos, consulte [IA en Tableau y uso de datos](https://help.tableau.com/current/tableau/es-es/tableau_gai_data.htm), [IA en Tableau y Trust](https://help.tableau.com/current/tableau/es-es/tableau_gai_einstein_trust.htm) y [IA en Tableau y la Capa de confianza de Einstein](https://help.tableau.com/current/tableau/es-es/tableau_gai_einstein_trust_layer.htm).

La Capa de confianza de Einstein recopila datos de solicitudes y respuestas, así como datos de comentarios.Esta información se almacena de forma segura en Salesforce Data 360 con fines de auditoría, pero no se comparte con el proveedor de LLM.Para obtener más información sobre los datos que recopila Einstein Trust Layer, consulte [Acerca de los datos de auditoría y comentarios de IA generativa](https://help.salesforce.com/s/articleView?language=en_US&id=ai.generative_ai_feedback_about.htm&type=5).

## Comenzar su prueba de Tableau Agent en Pulse

Antes de comenzar la prueba, asegúrese de que Tableau Pulse ya esté configurado en su sitio.Para saber cómo activar Tableau Pulse, consulte [Configurar su sitio para Tableau Pulse](https://help.tableau.com/current/online/es-es/pulse_set_up.htm).

No hay forma de pausar la prueba una vez que comienza.Aunque desactive Tableau Agent en Pulse o desactive Tableau Pulse por completo, la prueba continúa su curso.

1. En el panel de navegación de Tableau Cloud, seleccione Configuración.
2. En IA en Tableau > Probar IA, seleccione Iniciar prueba gratuita.Al iniciar la prueba, se activa Tableau Agent en Pulse, así como Tableau Agent en Tableau Prep para su sitio.Para obtener más información sobre Tableau Agent en Tableau Prep, consulte [Introducción a Tableau Agent](https://help.tableau.com/current/prep/es-es/prep_einstein.htm#launch-tableau-agent).
3. En la parte superior de la página de configuración, seleccione Guardar.

No se requiere ninguna configuración adicional para la versión de prueba.IA en Tableau cuenta con la tecnología de la IA generativa de Einstein en Salesforce, pero no necesita conectar su sitio de Tableau a Salesforce durante la duración de la prueba.La versión de prueba se conecta automáticamente a una organización de Salesforce compartida, que es el mismo medio que impulsa los resúmenes de información de Tableau Pulse.

### Próximos pasos tras la finalización del periodo de prueba

Los usuarios pierden el acceso a Tableau Agent en Pulse cuando finaliza la prueba.Si los usuarios interactúan con resúmenes de correo electrónico antiguos que tienen enlaces a Tableau Agent en Pulse, esos enlaces ya no iniciarán la experiencia de Tableau Agent en Pulse.Durante la prueba, cuando Tableau Agent en Pulse responde a una pregunta, crea automáticamente métricas y sugiere que los usuarios sigan esas métricas.Los usuarios conservan el acceso a las métricas que se crean durante la prueba.

Puede comprar una edición de licencia de Tableau+ para que sus usuarios tengan acceso continuo a Tableau Agent en Pulse.Si compra una edición de licencia de Tableau+, se le proporcionará una organización de Salesforce dedicada para impulsar Tableau Agent en Pulse.En ese momento, conectará su sitio de Tableau a su organización de Salesforce dedicada.Para obtener información sobre cómo configurar su organización de Salesforce y conectarla a Tableau después de la prueba, consulte [Configurar sitios de Tableau Cloud para IA](https://help.tableau.com/current/online/es-es/setup_tabAI_site_setting.htm#GenAI_config_SF_Tab).

## Limitar la prueba a grupos de usuarios específicos (opcional)

De forma predeterminada, las opciones de Tableau Agent en Pulse están disponibles para todos los usuarios de su sitio.Si desea que solo un subconjunto de los usuarios pueda probar Tableau Agent en Pulse, limite el acceso a grupos de usuarios específicos.

1. En el panel de navegación de Tableau Cloud, seleccione Configuración.
2. En IA en Tableau > Configuración de IA por funcionalidad, seleccione el menú Acciones (...) para Tableau Agent en Pulse: Descubrir información más detallada con análisis conversacional.
3. Seleccione acceso de usuarios.
4. Seleccione los grupos de usuarios a los que desea limitar el acceso y, a continuación, seleccione Aplicar.
5. En la parte superior de la página de configuración, seleccione Guardar.

## Incorporar a los usuarios

Para que sus usuarios aprovechen al máximo Tableau Agent en Pulse, asegúrese de que sigan métricas que puedan explorar y ayúdelos a comprender los tipos de preguntas que pueden hacer.

- Para obtener información sobre cómo crear definiciones de métricas y métricas, consulte [Crear métricas con Tableau Pulse](https://help.tableau.com/current/online/es-es/pulse_create_metrics.htm).
- Para obtener información sobre cómo agregar seguidores a las métricas, consulte [Administrar seguidores](https://help.tableau.com/current/online/es-es/pulse_create_metrics.htm#Manage).
- Para obtener más información sobre cómo acceder a Tableau Agent en Pulse, consulte [Explorar grupos de métricas con Tableau Agent en Pulse](https://help.tableau.com/current/online/es-es/pulse_ask_discover_qa.htm#Explore).
- Para obtener información sobre los tipos de preguntas que puede responder Tableau Agent en Pulse, consulte [Ejemplos de preguntas para Tableau Agent en Pulse](https://help.tableau.com/current/online/es-es/pulse_ask_discover_qa.htm#example-questions)