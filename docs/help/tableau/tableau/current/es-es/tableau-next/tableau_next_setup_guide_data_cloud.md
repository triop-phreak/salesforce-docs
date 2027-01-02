---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a530b4d5816f8aa179d0884f28a1999f8c8b3b8fec954bb5c599bf3400f477aa
title: "Paso 6: Conectar, transformar y armonizar los datos en Data Cloud"
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/tableau-next/tableau_next_setup_guide_data_cloud.md
canonical_url: https://help.tableau.com/current/tableau-next/es-es/tableau_next_setup_guide_data_cloud.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 33cd0b6d2e96070fcc024ae059520d5a0fe9d116f0512e3482ba5e7bad6191f1
description: "Step 6 of Tableau Next setup: connect, transform, and harmonize data in Data 360."
products:
  - Tableau Next
---
[Saltar al contenido principal](#main-content)

# Paso 6: Conectar, transformar y armonizar los datos en Data Cloud

> [!WARNING]
> 
> A partir del 14 de octubre de 2025, Data Cloud pasará a llamarse Data 360. Durante esta transición, es posible que vea referencias a Data Cloud en nuestra aplicación y documentación. Si bien el nombre es nuevo, la funcionalidad y el contenido permanecen sin cambios.

**¿Quién realiza este paso?** Cualquier usuario con un conjunto de permisos de Arquitecto de Data Cloud.

**Información sobre este paso:** Tableau Next se basa en los datos de Data Cloud. Antes de poder utilizar todas las funciones de Tableau Next, necesita datos con los que trabajar. Sin embargo, estos pasos no tienen por qué realizarse como parte de la configuración.

**Nota:** Data Cloud es un producto complejo y potente por derecho propio. Dado que Data Cloud y Tableau Next no pueden funcionar sin datos en Data Cloud, se enumeran los pasos generales para agregar datos a Data Cloud. La información de esta página se proporciona a un alto nivel y no pretende ser suficiente para la implementación. Consulte la documentación más detallada para conocer todos los detalles y pasos.

### Incorporar datos en Data Cloud

**Por qué:** Para empezar a utilizar Data Cloud, debe conectar una fuente de datos. Durante la ingesta de datos, los datos se introducen en Data Cloud en su forma original y se almacenan en un objeto de lago de datos (DLO).

Cómo hacerlo

1. [Planificar su estrategia de Data Cloud](https://help.salesforce.com/s/articleView?id=data.c360_a_plan_data_strategy.htm).
2. [Conectar datos](https://help.salesforce.com/s/articleView?id=data.c360_a_data_ingestion.htm).

Más información: [Comprender los términos de los datos de Salesforce](https://help.tableau.com/current/online/es-es/tableau_next_sf_datacloud_terms.htm)

### Configurar objetos de modelo de datos (DMO)

**Por qué:** Crear, ver y administrar objetos de modelo de datos (DMO). Los DMO son fundamentales para Data Cloud. Familiarícese con las definiciones, conceptos y recursos relacionados con los DMO antes de crearlos o trabajar con ellos.

Cómo hacerlo

1. [Preparar y modelar datos](https://help.salesforce.com/s/articleView?id=data.c360_a_prepare_and_model_data.htm).
2. [Crear, ver y administrar DMO](https://help.salesforce.com/s/articleView?id=data.c360_a_data_model_objects.htm).

## Crear un modelo semántico

**Por qué:** Semántica de Tableau es una nueva capa de Data Cloud en la que puede definir, gobernar y consultar todas las métricas de su negocio. Semántica de Tableau funciona sobre las fuentes de datos de Data Cloud y potencia todas las experiencias de consumo que obtienen datos de Data Cloud. Se aplica a todas las fuentes de datos que conecta o ingiere en Data Cloud y sirve como fuente única de información para todos sus niveles de consumo.

Cómo hacerlo

1. En Data Cloud, en la pestaña Capa semántica, haga clic en **Nuevo modelo**.
2. Seleccione **Comenzar con un nuevo modelo** y, a continuación, haga clic en **Siguiente**.
3. Seleccione los objetos de datos para su modelo semántico.
4. Anule la selección de cualquier campo que no desee incluir en el modelo semántico.
5. Haga clic en **Siguiente** y escriba la información del modelo.
6. Asigne al modelo un nombre descriptivo y un nombre de API, e introduzca una descripción opcional. No puede cambiar el nombre de la API una vez creado el modelo.
7. Haga clic en **Crear**.
8. Una vez creado el modelo, puede agregar objetos de datos y cambiar las definiciones.

Más información: [Crear un modelo semántico en Tableau Next](https://help.salesforce.com/s/articleView?id=analytics.tua_data_sdm_create.htm&type=5)

## Habilitar la preparación del agente de análisis

**Por qué:** Opcional, pero obligatorio para Concierge. Realice esta tarea para verificar la preparación de su modelo y marcarlo como maduro y listo para su uso por parte del agente de análisis.

Cómo hacerlo

1. En Data Cloud, en la pestaña Capa semántica, seleccione el modelo semántico relevante haciendo clic en su nombre.
2. En el Generador de modelos semánticos, haga clic en el icono del portapapeles ![Un icono del portapapeles.](/tableau/current/es-es/tableau-next/es-es/Img/TabNext_Analytics_Agent_Readiness.png). Se abre la página de preparación del agente de análisis.
3. Lea cada elemento de la lista de verificación. Según su propio criterio, marque la casilla de cada elemento para confirmar que el modelo semántico cumple con los criterios recomendados.
4. Una vez marcadas todas las casillas, se activa el botón Activar.
5. El Creador de modelos semánticos muestra una descripción emergente que indica que un agente de análisis puede responder preguntas basadas en este modelo semántico.

Más información: [Habilitar la preparación del agente de análisis](https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_agent_readiness_enable.htm)

## ¡Listo!

Enhorabuena. Ha incorporado datos a Data Cloud, ha configurado un objeto de modelo de datos y ha creado un modelo semántico para añadir contexto empresarial a sus datos.

_Continúe al_ [Paso 7: Construir Tableau Next](https://help.tableau.com/current/tableau-next/es-es/tableau_next_setup_guide_build.htm)

## Recursos

- [Conectar datos](https://help.salesforce.com/s/articleView?id=data.c360_a_data_ingestion.htm) en Data Cloud
- Vídeo: [Guía de inicio rápido de Data Cloud](https://salesforce.vidyard.com/watch/FgGjA1fmzSzQR2o1u1UTmA?_gl=1*1mvf48h*_gcl_aw*R0NMLjE3NTc1NDMwMzUuQ2owS0NRand3NFRHQmhDS0FSSXNBRkxYbmRURDRDMi1kTE1RNFNPVW1GcW1YWTRDTU8wckxZTmh1U2VzUmRGdGZOX1lsb25rSUZVUFI5WWFBanZrRUFMd193Y0I.*_gcl_au*MjAwMzA0MzIxMC4xNzU2OTQxMDY1*_ga*OTM4NzQ1ODI0LjE3NTY5NDEwNjQ.*_ga_H6M98GGB18*czE3NTc1NTMzOTAkbzEzJGcxJHQxNzU3NTUzMzkxJGo1OSRsMCRoMA..)
- Trailhead: [Configuración de Data Cloud para administradores de sistemas](https://trailhead.salesforce.com/content/learn/modules/customer-360-audiences-for-admins)
- [Introducción al uso de Data Cloud](https://help.salesforce.com/s/articleView?id=data.c360_a_product_considerations.htm)
- [Límites y pautas de Data Cloud](https://help.salesforce.com/s/articleView?id=data.c360_a_limits_and_guidelines.htm)
- Trailhead: [Navegar por la configuración](https://trailhead.salesforce.com/content/learn/modules/starting_force_com/starting_tour)
- Hoja de trabajo: [Lista de comprobación y consideraciones de Data Cloud](https://resources.docs.salesforce.com/rel1/doc/en-us/static/pdf/Data_Cloud_Checklist.pdf) (PDF)

- [Data Cloud: Conectores e integraciones](https://help.salesforce.com/s/articleView?id=data.c360_a_sources_targets.htm) (lista completa de conectores, servicios de conectores, integraciones y datos empresariales disponibles de forma nativa)
- [Configurar y mantener Data Cloud](https://help.salesforce.com/s/articleView?id=data.c360_a_set_up.htm)