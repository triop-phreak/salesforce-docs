---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: cbdca229fd1f14a492e8a0e42e753223bda956edfbcfce05cccd03bf92c5d270
title: Introducción a Tableau+ Bundle
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/online/to_tab_plus_get-started.md
canonical_url: https://help.tableau.com/current/online/es-es/to_tab_plus_get-started.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 26a50b1666ab200c043c953b0afdb13f482fe5db32c69e4e10954cc5a166c06e
description: Get started with Tableau+ Bundle features.
products:
  - Tableau Cloud
---
[Saltar al contenido principal](#main-content)

# Introducción a Tableau+ Bundle

Tableau+ Bundle es un paquete integral diseñado para la adopción integral de análisis de agente autoservicio en Tableau Cloud y Tableau Next. Incluye funcionalidades premium diseñadas para implementaciones más grandes o complejas, como la vista previa de la versión y un límite de 50 sitios, funcionalidad de IA premium como Tableau Agent y Premier Success para Tableau Cloud. Con Tableau+ Bundle, los clientes también obtienen acceso a la primera plataforma de análisis de agentes del mundo: Tableau Next

Tableau+ Bundle incluye algunas funcionalidades que requieren configuración, y este tema describe lo que debe hacer para cada una de ellas. Algunas son exclusivas de Tableau+ Bundle, mientras que otras se comparten con ediciones de Tableau Cloud. Algunas requieren configuración en Salesforce.

Los pasos iniciales dependen del tipo de cliente que sea:

- Nuevos clientes de Tableau
    
    Como nuevo cliente de Tableau Cloud, debe familiarizarse con Tableau Cloud antes de explorar las características únicas de Tableau+ Bundle. Consulte [Introducción](https://help.tableau.com/current/online/es-es/to_get_started.htm) y [Acerca de Tableau+ Bundle](https://help.tableau.com/current/online/es-es/to_tab_plus_features.htm) para comenzar y siga los pasos de configuración que se indican a continuación.
- Clientes existentes de Tableau Cloud
    
    Para los clientes existentes de Tableau Cloud que actualizan a Tableau+ Bundle, no hay mucho que hacer en cuanto a “migrar”. Sus sitios existentes permanecen (no es necesario “migrarlos”), pero las funcionalidades únicas de Tableau+ Bundle requieren cierta configuración.

## Configurar Tableau Cloud y Salesforce para las funcionalidades de Tableau+ Bundle

Estas funcionalidades de Tableau+ Bundle requieren configuración antes de poder usarlas:

- **Tableau Pulse**: [Configurar su sitio para Tableau Pulse](https://help.tableau.com/current/online/es-es/pulse_set_up.htm) (**Nota:** Asegúrese de habilitar los resúmenes de métricas clave de Tableau Pulse, que se describen en el mismo tema, aquí: [IA en Tableau para Tableau Pulse](https://help.tableau.com/current/online/es-es/pulse_set_up.htm#tableau-ai)).
- **Tableau Agent** en Prep, Catalog y creación web: [Activar la IA en su sitio de Tableau Cloud](https://help.tableau.com/current/online/es-es/setup_tabAI_site_setting.htm) para habilitar Tableau Agent.
    
    Esto requiere configuración en cada sitio de Tableau Cloud _y_ en una organización de Salesforce que tenga configurada la IA generativa de Einstein. También requiere una instancia de Data 360.
    
    - Se proporciona una instancia de Data 360 a los clientes de Tableau+ Bundle que no tengan una.
    - Para aquellos que no tienen una edición Enterprise o una organización de Salesforce superior, se les proporcionará una como parte de Tableau+ Bundle.
- **Data 360**: configure Data 360 estableciendo un usuario administrador y activando Data 360 según se indica en [Paso 2: Configurar un usuario arquitecto de Data Cloud](https://help.tableau.com/current/online/es-es/setup_tabAI_site_setting.htm#setup_dc_permissions).

Las siguientes funcionalidades no son exclusivas de Tableau+ Bundle, pero brindan una funcionalidad importante adicional en su instancia de Tableau Cloud:

- **Data Management**: [Acerca de Data Management](https://help.tableau.com/current/online/es-es/dm_overview.htm) (viene con un bloque de recursos. Para obtener más información, consulte [Bloques de recursos](https://help.tableau.com/current/online/es-es/to_resource_blocks.htm)).
- **Advanced Management**: [Acerca de Tableau Advanced Management en Tableau Cloud](https://help.tableau.com/current/online/es-es/itm_intro.htm)
- **Tableau Cloud Manager (TCM)**: administre varios sitios de Tableau Cloud mediante TCM. Los clientes de Tableau+ Bundle consiguen hasta 50 sitios. Para obtener más información sobre cómo usar TCM, consulte [Utilizar Tableau Cloud Manager](https://help.tableau.com/current/online/es-es/cloud_manager_intro.htm).
- [Premier Success](https://www.salesforce.com/services/success-plans/overview/premier-success-plans/): Obtenga el máximo valor de Tableau con orientación experta y soporte rápido.
- [eLearning](https://www.tableau.com/es-es/learn/training/elearning): Aprenda Tableau a su propio ritmo utilizando cursos en línea.