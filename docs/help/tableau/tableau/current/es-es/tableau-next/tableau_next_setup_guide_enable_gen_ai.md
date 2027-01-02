---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2370d0ff8cf0372971d05032ec0007459927b3c316a42c4cac1cded3167ada22
title: "Paso 3: Habilitar la IA generativa"
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/tableau-next/tableau_next_setup_guide_enable_gen_ai.md
canonical_url: https://help.tableau.com/current/tableau-next/es-es/tableau_next_setup_guide_enable_gen_ai.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 12f62d5b57baf9fa07d82a0ab4ae9b02688149c318562b2124952016cad54c52
description: "Step 3 of Tableau Next setup: enable generative AI and Einstein Trust Layer."
products:
  - Tableau Next
---
[Saltar al contenido principal](#main-content)

# Paso 3: Habilitar la IA generativa

> [!WARNING]
> 
> A partir del 14 de octubre de 2025, Data Cloud pasará a llamarse Data 360. Durante esta transición, es posible que vea referencias a Data Cloud en nuestra aplicación y documentación. Si bien el nombre es nuevo, la funcionalidad y el contenido permanecen sin cambios.

**¿Quién realiza este paso?** Administración de Salesforce

**Información sobre este paso:** Aunque no es necesario, muchas funcionalidades integrales de Tableau Next utilizan IA. Este paso debe realizarse si planea utilizar Analytics Agent, Data Pro, Concierge, modelado asistido por IA o si planea capturar datos de comentarios y auditoría.

**Nota:** Este paso es opcional pero muy recomendable para la funcionalidad completa de Tableau Next.

## Configurar la IA generativa de Einstein

**Por qué:** Active Einstein para utilizar las funcionalidades de IA generativa en Salesforce.

Cómo hacerlo

1. En Configuración, en el cuadro de búsqueda rápida, escriba Configuración de Einstein y seleccione Configuración de Einstein.
2. Active la opción Habilitar Einstein.

**Nota:** Si no puede encontrar la configuración de Einstein, asegúrese de que su organización cumpla con los requisitos previos para cualquier función de IA generativa que planee utilizar. Para obtener más asistencia, póngase en contacto con su ejecutivo de cuentas (AE) de Salesforce.

Más información: [IA generativa de Einstein](https://help.salesforce.com/s/articleView?id=sf.generative_ai_enable.htm)

## Configurar la Capa de confianza de Einstein

**Por qué:** La Capa de confianza de Einstein refuerza la privacidad y la seguridad de las funcionalidades de IA.

Cómo hacerlo

1. En Configuración, en el cuadro Búsqueda rápida, escriba `Einstein` y luego seleccione Capa de confianza de Einstein. La página de configuración de Capa de confianza incluye dos pestañas, una para el enmascaramiento de datos de LLM y otra para la seguridad y protección del contenido.
2. El enmascaramiento de datos está habilitado de forma predeterminada. En la pestaña Enmascaramiento de datos, habilite el enmascaramiento de datos si está desactivado para permitir que Capa de confianza de Einstein detecte y enmascare datos confidenciales. Para comprender las diferentes opciones disponibles para el enmascaramiento de datos, revise el contenido en la parte superior de la página. Las entidades o categorías individuales pueden estar activadas o desactivadas. Los cambios pueden tardar algunos minutos en surtir efecto. El enmascaramiento de datos está deshabilitado para los agentes.

## Activar la recopilación y el almacenamiento de datos de IA generativa de Einstein

**Por qué:** Necesario para guardar los datos de auditoría y comentarios.

Cómo hacerlo

1. En Configuración, en el cuadro Búsqueda rápida, escriba `Einstein Audit` y luego seleccione Configuración de auditoría de Einstein, análisis y supervisión.
2. En la página Configuración de auditoría, análisis y supervisión de Einstein, active Auditoría y comentarios.
3. Seleccione un [espacio de datos](https://help.salesforce.com/s/articleView?id=data.c360_a_data_spaces.htm) de destino en el que almacenar los datos de auditoría y comentarios.
4. Si utiliza una conexión complementaria de Data Cloud para conectar sus organizaciones a Data Cloud, solo verá los espacios de datos que se comparten con su organización complementaria.
5. Compruebe que los [informes y dashboards predefinidos estén instalados y disponibles](https://help.salesforce.com/s/articleView?id=ai.generative_ai_feedback_install_report.htm). La instalación puede tardar unos minutos en completarse.
6. Si desea proteger el acceso a los datos recopilados que son confidenciales, consulte [Implementar permisos de gobernanza de datos para objetos de auditoría y comentarios](https://help.salesforce.com/s/articleView?id=ai.generative_ai_feedback_data_governance.htm&type=5).

Puede desactivar la recopilación y el almacenamiento de datos en cualquier momento. Cuando desactiva la recopilación y el almacenamiento de datos, el flujo de datos que recopila los datos se detiene.

Para obtener más información sobre la IA generativa de Einstein, consulte [Activar la recopilación y el almacenamiento de datos de IA generativa de Einstein](https://help.salesforce.com/s/articleView?id=sf.generative_ai_feedback_enable.htm).

## Habilitar Agentforce

**Por qué:** Para comenzar a crear, personalizar, probar y lanzar agentes de IA.

Cómo hacerlo

1. En Configuración, en el cuadro Búsqueda rápida, escriba Agente y, a continuación, seleccione Agentes de Agentforce. Si no ve los agentes en la configuración, verifique que la IA generativa de Einstein esté habilitada para su organización.

1. Para habilitar Agentforce, active Agentforce.

## ¡Listo!

Enhorabuena. Ha preparado el terreno para configurar las funcionalidades de IA en Tableau Next.

_Continúe al_ [Paso 4: Habilitar funcionalidades de IA de Tableau Next](https://help.tableau.com/current/tableau-next/es-es/tableau_next_setup_guide_enable_tua_ai.htm)

## Recursos

- [Habilitar IA generativa de Einstein para Tableau Next](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_enable_ai.htm&type=5)
- [Configurar la IA generativa de Einstein](https://help.salesforce.com/s/articleView?id=ai.generative_ai_enable.htm&type=5)
- [Configurar la Capa de confianza de Einstein](https://help.salesforce.com/s/articleView?id=ai.generative_ai_trust_setup.htm&type=5)
- [Configurar la auditoría y los comentarios de la IA generativa de Einstein](https://help.salesforce.com/s/articleView?id=ai.generative_ai_feedback_enable.htm&type=5)
- [Habilitar Agentforce](https://help.salesforce.com/s/articleView?id=ai.agent_setup_enable.htm&type=5)