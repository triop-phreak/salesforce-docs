---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9f7f58020566d57a93d101e50296ed1d1ba92c6c490277d7ebc621821ca69162
title: "Paso 4: Habilitar funcionalidades de IA de Tableau Next"
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/tableau-next/tableau_next_setup_guide_enable_tua_ai.md
canonical_url: https://help.tableau.com/current/tableau-next/es-es/tableau_next_setup_guide_enable_tua_ai.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5f87211dbdec59cbc40a137692a4590763ea4bfd26d8fb0fa2a19f7626ea8a0e
description: "Step 4 of Tableau Next setup: enable Tableau Next AI features and Agentforce for Analytics."
products:
  - Tableau Next
---
[Saltar al contenido principal](#main-content)

# Paso 4: Habilitar funcionalidades de IA de Tableau Next

> [!WARNING]
> 
> A partir del 14 de octubre de 2025, Data Cloud pasará a llamarse Data 360. Durante esta transición, es posible que vea referencias a Data Cloud en nuestra aplicación y documentación. Si bien el nombre es nuevo, la funcionalidad y el contenido permanecen sin cambios.

**¿Quién realiza este paso?** Administrador de Tableau Next, administrador de Slack

**Información sobre este paso:** Aunque son opcionales, estas funcionalidades forman parte integral de Tableau Next.

## Configurar Agentforce for Analytics

**Por qué:** Agentforce for Analytics incluye varias funcionalidades útiles. Data Pro le ayuda a crear y refinar campos calculados en Tableau Next. La conservación de modelos semánticos le ayuda a obtener sugerencias de relaciones y a crear relaciones en Semántica de Tableau. Concierge: Las preguntas y respuestas de análisis le permiten hacer preguntas para explorar sus datos en el panel de Agentforce (en una página de detalles de métrica o en una vista del panel). Para obtener una descripción general más detallada de Agentforce for Analytics y su configuración, consulte [Agentforce para análisis](https://help.salesforce.com/s/articleView?id=analytics.tua_ai.htm) en la ayuda de Tableau Next.

Este paso tiene cuatro partes.

Cómo hacerlo

### Activar Agentforce para Analytics

1. En Configuración, en el cuadro Búsqueda rápida, escriba `Tableau Next` y seleccione Funcionalidades de Tableau Next.
2. Active Agentforce for Analytics.
3. Active las funcionalidades de agentes:
    
    1. Concierge: Preguntas y respuestas sobre el análisis incluye el subagente de análisis de datos
    2. Data Pro: Creación de modelos semánticos: incluye el subagente Data Pro - Preparación y modelado
    3. Inspector: Alertas proactivas incluye el subagente de administración de alertas de datos

### Crear un agente con la plantilla de análisis y visualización

El administrador de Tableau Next solo tiene que crear este agente una vez.

1. Añada el conjunto de permisos al usuario administrador de Tableau Next.
    
    1. En Configuración, en el cuadro Búsqueda rápida, escriba y seleccione Usuarios.
    2. Seleccione un usuario y haga clic en Asignaciones de conjuntos de permisos.
    3. Haga clic en Editar asignaciones.
    4. Seleccione un conjunto de permisos de Tableau Next para ese usuario. Para obtener información sobre los conjuntos de permisos de Tableau Next, consulte [Asignar conjuntos de permisos de Data 360 y Tableau Next a los usuarios](https://help.tableau.com/current/tableau-next/es-es/tableau_next_setup_guide_configure_data_cloud.htm#Assign).
    5. Seleccione el conjunto de permisos Arquitecto de Data Cloud y haga clic en Agregar.
    6. Seleccione el conjunto de permisos Administrador de Tableau Next y haga clic en Agregar.
    7. Guarde el trabajo.
2. Cree un agente de análisis y visualización, y agregue subagentes de análisis de datos y curación de modelos semánticos.
    
    1. En Configuración, en el cuadro Búsqueda rápida, escriba Agente y seleccione Agentes de Agentforce.
    2. Haga clic en Nuevo Agente.
    3. Seleccione Crear a partir de una plantilla, seleccione la plantilla Análisis y visualización y, a continuación, haga clic en Siguiente.
    4. Revise los subagentes y las acciones del agente incluidos con su plantilla.
    5. Añadir subagentes:
        
        1. Análisis de datos: incluye la acción Analizar datos.
        2. Data Pro - Preparación y modelado: incluye las acciones Crear campo calculado y Crear modelo de datos semántico
        3. Administración de alertas de datos: incluye la acción Crear alerta de datos
        
        Los subagentes que ha agregado se asignan a su agente y se pueden ver en el panel Subagentes de Agentforce Builder.
    6. Haga clic en Siguiente.
    7. Defina la configuración de su agente, como los [mensajes del sistema](https://help.salesforce.com/s/articleView?id=ai.copilot_setup_system_messages.htm) y la [configuración de idioma](https://help.salesforce.com/s/articleView?id=ai.copilot_setup_tone.htm). Estos ajustes determinan cómo se comportan los agentes y cómo se presentan en las conversaciones.
    8. Seleccione una fuente de datos para fundamentar las respuestas de su agente con la acción Responder preguntas con conocimiento y luego haga clic en Crear. Consulte [Asignar una biblioteca de datos a su agente](https://help.salesforce.com/s/articleView?id=ai.agent_setup_data_sources.htm) para obtener más información.
    9. Pruebe su agente en Agentforce Builder para confirmar que su agente funciona como se espera y [cumple con sus estándares de seguridad](https://help.salesforce.com/s/articleView?id=ai.service_agent_secure_actions.htm).
    10. Cuando tenga todo listo, [active su agente](https://help.salesforce.com/s/articleView?id=ai.copilot_setup_activate_deactivate.htm).
3. Cree un nuevo conjunto de permisos o perfil para el acceso del agente.
    
    Puede crear conjuntos de permisos o perfiles para controlar qué usuarios pueden acceder a su nuevo agente de análisis y visualización. Si ya tiene un conjunto de permisos que funcionará para el Agente de análisis y visualización, no necesita crear uno nuevo.
    
    Para crear un nuevo conjunto de permisos:
    
    1. En Configuración, en el cuadro Búsqueda rápida, escriba y, a continuación, seleccione Conjuntos de permisos.
    2. Haga clic en Nuevo.
    3. Escriba la información de su conjunto de permisos.
    4. Agregue los permisos y la configuración necesarios al conjunto de permisos. Para obtener más información, consulte [Crear conjuntos de permisos](https://help.salesforce.com/s/articleView?id=platform.perm_sets_create.htm) y [Configurar permisos y acceso en conjuntos de permisos](https://help.salesforce.com/s/articleView?id=platform.perm_sets_permissions_access.htm) en la ayuda de Salesforce.
4. Ceda acceso al agente.
    
    1. En Configuración, en el cuadro Búsqueda rápida, escriba `Agents`y seleccione Agentes de Agentforce.
    2. En la página Configuración de agentes de Agentforce, haga clic en el nombre de su agente para abrir su página Detalles.
    3. En la página Detalles del agente, seleccione la pestaña Acceso del agente.
    4. La pestaña Acceso de agentes solo aparece para los agentes de empleados de Agentforce.
    5. En Conjuntos de permisos con acceso de agente, haga clic en Agregar.
    6. Busque el conjunto de permisos creado en el paso anterior.
    7. Haga clic en Agregar.

El agente se asigna a los conjuntos de permisos seleccionados. Ahora puede ver el acceso actualizado en la pestaña Acceso de agentes.

Para obtener más información, consulte [Administrar el acceso de los agentes de empleados.](https://help.salesforce.com/s/articleView?id=ai.agent_manage_aea_access.htm) Para obtener la lista completa de funcionalidades del agente, incluidas las funcionalidades opcionales de la capa semántica, consulte la sección Activar Agentforce para análisis en [Configurar Agentforce para análisis](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_enable_agentforce_templates.htm).

Una vez completados estos pasos, los usuarios pueden seleccionar el agente y elegir el nuevo agente de Agentforce en Tableau Next.

![El menú desplegable de Einstein Copilot está abierto y el menú Seleccionar agente tiene Análisis y Visualización resaltados.](/tableau/current/es-es/tableau-next/es-es/Img/tabnext_select_agent.png)

Más información: [Configurar Agentforce for Analytics](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_enable_agentforce_templates.htm)

## Habilitar IA semántica

Por qué: Necesario para el modelado asistido por IA en Semántica de Tableau, que incluye Crear una acción de campo calculado con Agentforce.

Cómo hacerlo

1. En Tableau Next, haga clic en Administración y luego en Configuración.
2. En la página General, habilite una o más de estas opciones:
    
    - IA semántica integrada: esto acelera y agiliza la creación y el mantenimiento de modelos semánticos.
    - Optimización de IA del modelo semántico (Beta): Esto permite verificaciones automatizadas en modelos de datos semánticos para detectar oportunidades de optimización. Esta herramienta expone problemas con resoluciones guiadas para mejorar la calidad y confiabilidad del modelo para agentes y análisis basados en IA.
    - Generador de descripciones semánticas (Beta): crea borradores de descripciones para las entidades de su modelo semántico con IA. Las descripciones precisas aumentan la precisión de la respuesta del agente. Asegúrese de revisar y editar las sugerencias antes de guardarlas.
    - Calibración de preguntas y respuestas (Beta): puede acceder a esta herramienta en Tableau Next para probar las preguntas en Concierge y luego verificar y calibrar los resultados.

## ¡Listo!

Enhorabuena. Ha configurado Tableau Next con grandes funcionalidades de agentes para el análisis en el flujo de su trabajo.

_Continúe al_ [Paso 5: Configurar y administrar Slack y los resúmenes de información de métricas](https://help.tableau.com/current/tableau-next/es-es/tableau_next_setup_guide_slack_insights.htm)

## Recursos

- [Configurar Agentforce for Analytics](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_enable_agentforce_templates.htm)
- [Crear un agente a partir de una plantilla de agente de empleado de Agentforce](https://help.salesforce.com/s/articleView?id=ai.agent_employee_agent_setup.htm)
- [Crear un campo calculado con Einstein](https://help.salesforce.com/s/articleView?id=analytics.tua_data_sdm_calc_fields_create_ai.htm)
- [Sugerencias de relaciones](https://help.salesforce.com/s/articleView?id=analytics.tua_data_sdm_suggest_rel.htm)
- Concierge: Preguntas y respuestas de análisis en [Limitaciones](https://help.salesforce.com/s/articleView?id=analytics.tua_metric_analytics_qa_limitations.htm) y [prácticas recomendadas](https://help.salesforce.com/s/articleView?id=analytics.tua_metric_analytics_qa_bp.htm) de Tableau Next
- [Gestionar el acceso de los agentes de empleados](https://help.salesforce.com/s/articleView?id=ai.agent_manage_aea_access.htm)