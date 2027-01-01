---
schema_version: "1"
llms_txt: https://docs.salesforce.com/architect/llms.txt
id: 5c51eb5b1c153ccfa7caf1e8a3914bcc817dad6a051cfd4735acca94a01255d6
title: Arquitectura de agente de compañía y patrones de diseño
collection: architect
version: next
locale: es-mx
portal_url: https://docs.salesforce.com/architect/next/es-mx/fundamentals/guides/enterprise-agentic-architecture.md
canonical_url: https://staging.architect.salesforce.com/docs/architect/es-mx/fundamentals/guide/enterprise-agentic-architecture.html
source_site: staging.architect.salesforce.com
content_type: documentation
content_hash: 311ba425452de27597100fe5d1aacfc6c0ff1a418b395d4892bcb7f1e83f6d7f
products:
  - Fundamentos
  - Architect Site Content Repo
updated_at: 2025-10-01T00:00:00Z
---
# Acerca de este documento técnico

**Enterprise Agentic Architecture and Design Patterns** aporta estructura a las posibilidades de arquitecturas de múltiples agentes, identificando y resaltando cómo se pueden combinar funciones novedosas para agentes de IA para entregar soluciones de agentes fiables, repetibles, ampliables y gestionables. Inspirándose en “Patrones de diseño” para la programación orientada a objetos, establecemos patrones que se pueden combinar y ampliar para resolver los muchos desafíos emocionantes que antes de las tecnologías de agentes estaban fuera del ámbito de los sistemas de negocio construidos sobre tecnologías deterministas tradicionales.

Tras la discusión de la justificación para arquitecturas de múltiples agentes, presentamos numerosos patrones de agentes, desde patrones sencillos que aprovechan el procesamiento del lenguaje natural para determinar la intención del usuario, a patrones de múltiples agentes que proporcionan la separación de preocupaciones entre agentes, a patrones de agentes de UX que aportan razonamiento de agentes a la presentación e interacción con sistemas, información y contenido.

## ¿Qué obtendrá de este documento?

En primer lugar, obtendrá una nueva forma de pensar acerca de agentes: agentes como componentes, agentes como compositores, agentes como actores, agentes como colaboradores y, lo más importante, agentes dentro de una arquitectura más grande que actúan con intención y actúan dentro de su ámbito de preocupaciones individual.

Obtendrá los indicadores que necesita para concebir soluciones de agente enriquecido que abarcan trayectorias de usuarios e informan experiencias de agente significativas, experiencias que nunca antes habían sido posibles.

Las secciones iniciales de este documento proporcionan la justificación para arquitecturas de múltiples agentes. Lea estos para una mejor comprensión de los desafíos y oportunidades que presentan las arquitecturas de múltiples agentes.

A continuación se muestran definiciones y descripciones de patrones de agentes, desde sencillos a complejos, que cubren patrones que admiten interacciones, patrones para agentes especializados, patrones para operaciones en segundo plano y patrones de larga ejecución. Cada patrón incluye un diagrama de los componentes clave que realizan el patrón, además de recomendaciones de uso y casos de uso representativos.

Por último, el apéndice incluye ejemplos de cómo se combinan estos patrones en soluciones holísticas de agentes que admiten una experiencia de agente más amplia, por ejemplo, para dar cobertura a Servicio al cliente o Ventas intermediadas. Haga referencia a esta sección para ver cómo una experiencia de agente enriquecida aprovecha la descomposición y la separación de problemas en el nivel de agente y acción para dirigir la reutilización en el nivel de interacción, con agentes compartidos que admiten partes integrantes internas y externas, tanto en modo de asistencia como autónomo.

## 1\. Arquitectura del sistema de múltiples agentes

Como los arquitectos de negocio integran la IA generativa en sus ecosistemas, deben abordar un conjunto común de preguntas de diseño:

- ¿Cuántos agentes se requieren?
- ¿Cómo interoperarán los agentes?
- ¿Cuál es la división del trabajo entre agentes y humanos?
- ¿Cómo se reúnen estos componentes en un sistema coherente?

Este documento presenta una metodología basada en patrones para diseñar y crear soluciones de agentes.

Los agentes _monolíticos_ son el punto de partida para la mayoría de las soluciones de agentes. Los agentes, y más específicamente los agentes Agentforce, tienen un desempeño capaz en una variedad de temas. Para casos de uso comunes, comience con un único agente.

A medida que su organización crece, las arquitecturas de múltiples agentes son el enfoque preferido. La _arquitectura de múltiples agentes_ permite una mayor escala, control y flexibilidad en comparación con sistemas monolíticos de un solo agente.

La arquitectura de múltiples agentes proporciona estos beneficios clave:

- **Desglose de complejidad y desempeño aumentado**: Un sistema de múltiples agentes especializados proporciona funciones aumentadas y simplifica la adhesión a las instrucciones.
- **Modularidad y ampliabilidad**: los agentes individuales se pueden agregar, sustituir, modificar y probar con mayor facilidad, lo que promueve la agilidad.
- **Resilencia y tolerancia a fallos**: El fallo de un único componente no compromete todo el sistema, lo que lleva a una mejor resistencia general.
- **Gobernanza descentralizada**: La solución de problemas y la gestión pueden aislarse para agentes específicos y sus aplicaciones correspondientes, lo que simplifica el mantenimiento y la supervisión.

<img style="border:1px solid #e5e5e5;margin:2rem 0rem" src="https://a.sfdcstatic.com/developer-website/prod/images/architect/Ent-Agentic-Design-Patterns-Agentforce-Arch.png" alt="Salesforce Agentforce Architecture">

## 2\. Principios arquitectónicos básicos

La racionalización de una arquitectura de múltiples agentes comienza con la proyección de principios arquitectónicos principales en las funciones y la estructura de los agentes. Las arquitecturas de múltiples agentes resultantes son entonces una manifestación del diseño del sistema principal y los principios de arquitectura del sistema que están alineados con el “grano” exclusivo de las tecnologías de IA.

Los principios clave que dirigen esta arquitectura incluyen:

- Gestionar la complejidad a través de la descomposición
- Mejorar la resiliencia y reducir la fragilidad a través del desacoplamiento
- Mejorar la fiabilidad y la eficiencia a través de la reutilización de código
- Mejore la fiabilidad de los agentes limitando el ámbito de preocupación de cualquier agente
- Mejorar el mantenimiento y la evolución del sistema a través de la modularidad y la capacidad de ampliación
- Simplificar la gestión y la responsabilidad de los agentes a través de la especialización

A diferencia de las arquitecturas de agentes más primitivas (por ejemplo, las que se centran en los LLM como la estructura arquitectónica principal), _Agentforce se concibió para la orquestación de múltiples agentes desde su creación_. La orquestación de múltiples agentes subyace en el motor de razonamiento de Atlas y el razonamiento de agentes para crear rutas de programación dinámicas y efectivas en una respuesta de agente para ampliar drásticamente la capacidad de entregar un aumento de agente amplio y profundo a la experiencia de usuario (UX).

En Agentforce este tipo de coordinación está activada por estos protocolos abiertos e interoperables clave y Productos de Salesforce:

- **Agentforce** proporciona un subsistema Agent para encapsular todos los elementos clave de un agente: temas, instrucciones, acciones, salvaguardas, contexto, invocaciones, salidas, detalles de ejecución, registros, etc.
- **Acciones**: proporcione ganchos para acceder a datos, flujos de llamadas, invocar sistemas externos y llamar a otros agentes.
- **Datos 360**: proporciona una capa de virtualización de datos para aportar contexto específico e individualizado al agente (aprovechando el perfil unificado y la cadena clave de Data 360 para extraer información específica de toda la compañía).

Además, para agentes de toda la compañía o para acceder a agentes o recursos, admitimos:

- **Protocolo de contexto de modelo (MCP)**: es una capa de comunicación segura que conecta agentes con herramientas de negocio, datos y Knowledge para garantizar la precisión contextual.
- **Protocolo de agente a agente (A2A)**: es un apretón de manos estandarizado para la delegación entre agentes que permite una coordinación segura y gobernada entre sistemas, organizaciones y proveedores.

Estos principios proporcionan la base para construir un sistema ampliable y gobernable de inteligencia orquestada.

### Consideraciones adicionales

Las soluciones sólidas de agentes requieren enfoques claros para los requisitos no funcionales que sustentan la entrega de tecnología efectiva:

- Seguridad y gobernanza (Gestión de identidad y acceso, Privacidad de datos, Seguridad de datos y Modelado de amenazas).
- Observabilidad y monitoreo (Rastreo distribuido, Registro centralizado, Mediciones y Tableros).
- Operacionalización y gestión del ciclo de vida (Especificación, Generación de casos de prueba, Pruebas, Comentarios, Aprendizaje continuo, Desuso).

Estas son consideraciones arquitectónicas clave para la creación de soluciones de Enterprise Agentic que no se tratan en este documento técnico; sin embargo, se abordarán en publicaciones futuras.

## 3\. Taxonomía de agente de compañía

Para gestionar un panorama de agentes de toda la compañía, los arquitectos deben clasificar los agentes a través de dos lentes complementarias: función técnica y repercusión empresarial.

### 3.1 Clasificación de funciones funcionales

Esta taxonomía categoriza las funciones funcionales que los agentes pueden asumir en una arquitectura.

- **Funciones de canal/UX**: Defina la modalidad de interacción (por ejemplo, Sin encabezado, Solicitud, Chats y mensajes o Espacios de trabajo gestionados por IA).
- **Funciones de especialistas**: Encapsule Knowledge de dominio profundo (por ejemplo, Experto de dominio, Knowledge Minion, Asistente o Planificador).
- **Funciones de servicio**: público Realice tareas transaccionales discretas (por ejemplo, Generación, Resumen, Transformación o Configuración).
- **Funciones de mantenimiento y servicio proactivo**: Céntrese en el estado y la calidad de los datos (por ejemplo, Depuración, Conformación, Calidad de datos o Enriquecimiento de datos).
- **Funciones de larga duración**: Gestione procesos durante periodos de tiempo prolongados (por ejemplo, Concierge, Gerente de proyecto, Nutridor o Vigilante/Alterador).

## 4\. La plantilla Mapa agente

Para facilitar un diseño y una comunicación claros, el **Mapa de agentes** es la plantilla estándar para describir soluciones de agentes. Define entidades clave, sistemas e interacciones dentro de un patrón de diseño específico.

Estos son los componentes de plantilla de mapa agente:

- Las **capas de usuario** definen los actores humanos en el sistema (por ejemplo, clientes, empleados autenticados (SF-Users) y empleados no autenticados).
- Las **capas de agentes** describen agentes requeridos, patrones exhibidos, relaciones entre sí e instrucciones que se utilizan para actualizar patrones específicos.
- **Contexto/Acciones** son los recursos, las funciones o las acciones que gestiona o accede el agente.
- Los **orígenes** son los datos, las aplicaciones, las bases de Knowledge y otros sistemas subyacentes a los que se conectan los agentes.

Los apéndices A y B ilustran patrones de agentes a nivel del sistema demostrando su composición dentro de los swimlanes de la plantilla de mapa de agentes.

## 5\. Marcos de trabajo de patrones agentes

En Salesforce, utilizamos una biblioteca de patrones de agentes para organizar y entregar soluciones de agentes fiables y predecibles. Estos patrones son nuestros planes para resolver problemas arquitectónicos comunes.

Se agrupan en cuatro categorías principales:

- **Patrones de interacción**: Céntrese en la implicación de agentes y la experiencia de usuario (UX).
- **Patrones de especialista/trabajador**: Encapsule Knowledge profundo o habilidades específicas en un dominio concreto.
- **Patrones de utilidades y gestión de datos**: Realice tareas específicas, a menudo repetibles, que admiten otros agentes o procesos.
- **Patrones de larga ejecución**: Gestione procesos y flujos de trabajo que se producen durante periodos prolongados, que implican múltiples pasos.

Las siguientes secciones detallan patrones clave de cada categoría. Cada descripción de patrón proporciona una **Descripción general**, **Tipo de salida**, **Orientación de uso** de patrón, **Casos de uso** representativos y un **Diagrama de solución**, así como asignación a la **Rúbrica de madurez** de Salesforce Agentic.

## 6\. Patrones de interacción

Los _patrones de interacción_ son diseños fundamentales que se centran en la implicación de agentes y la experiencia de usuario.

### Patrón Greeter

- **Descripción general**: El _patrón Greeter_ es un patrón sencillo y fácil de implementar que utiliza lenguaje natural para determinar la intención del usuario. A continuación, dirige al usuario al agente humano apropiado.
- **Tipo de salida**: Traspaso/Distribución al siguiente recurso.
- **Valor de negocio**: Facilite un primer contacto transparente y eficiente para los clientes mientras maximiza la resolución de intenciones y la recopilación de contexto para los proveedores de servicio.
- **Orientación de uso**: de patrones Configure el agente como el recurso de implicación principal para canales de marca. Proporcione instrucciones sobre la marca, los productos y los servicios que se emparejan con instrucciones de enrutamiento basadas en la intención del usuario. El agente recopila y resume la intención de entregar una transferencia cálida.
- **Caso de uso representativo**: Imagine una página web que utiliza un bot de chat para presentar un menú de opciones donde los usuarios deben hacer clic en todas las opciones antes de que se les enrute a un humano. Para mejorar la productividad y la eficiencia de back-office, los chatbots a menudo utilizan interacciones y rutas de trabajo complejas y complicadas. Esto lleva a un escenario de fatiga de “llenar, elegir y hacer clic” para clientes que a menudo da como resultado frustración si su contexto se encuentra fuera de las opciones de menú disponibles. Al sustituir los chatbots tradicionales por la _Puerta principal auténtica_, que utiliza interacciones de lenguaje natural, alivia la carga y proporciona una interacción similar a la humana.
- **Receta Agentforce**:
  - Agente de servicio Agentforce: [Reunir un Agente de servicio con Agentforce Builder](https://trailhead.salesforce.com/content/learn/modules/quick-start-assemble-a-service-agent-with-agentforce-builder)
    - El Agente de servicio empaquetado tiene funciones de transferencia configurables que admiten la transferencia:
      - A agentes humanos
      - A agentes de IA
      - A agentes externos
  - Patrones específicos de la industria que contienen ejemplos de código
- **Diagrama**:
  <img style="border:1px solid #e5e5e5;margin:2rem 0rem" src="https://a.sfdcstatic.com/developer-website/prod/images/architect/Ent-Agentic-Design-Patterns-Greeter-Pattern.png" alt="Patrón más claro">

- **Madurez de Salesforce Agentic**: Nivel 1 (o Nivel 0 si utiliza el Agente de servicio listo para su uso con transferencia y distribución integradas)

### Patrón de operador

- **Descripción general**: El _patrón Operador_ se basa en el _patrón Mayor_ enrutando solicitudes al agente especializado o humano apropiado e intención de negociación (si es necesario).
- **Tipo de salida**: Traspaso/Transferencia al siguiente recurso.
- **Orientación de uso**: de patrones Combine instrucciones específicas de marca y servicio con instrucciones sobre dónde enviar al usuario basándose en la intención. Defina recursos de distribución, que pueden ser humanos u otros agentes.
- **Caso de uso representativo**: Utilice la _Puerta de entrada_ para escenarios donde hay un alto grado de especialización entre representantes humanos o de IA.
- **Diagrama**:
  <img style="border:1px solid #e5e5e5;margin:2rem 0rem" src="https://a.sfdcstatic.com/developer-website/prod/images/architect/Ent-Agentic-Design-Patterns-Operator-Pattern.png" alt="Patrón de operador">

- **Madurez de Salesforce Agentic**: Nivel 2

### Patrón de orquestador

- **Descripción general**: El _patrón Orquestador_ gestiona un "Enjambre" de agente de IA. Cuando recibe una solicitud de usuario, pasa la expresión a uno o más agentes especializados y luego agrega las respuestas para el usuario. A diferencia del _patrón Operador_, sigue siendo el primer punto de contacto (POC).
- **Tipo de salida**: Coteje y prepare respuestas de agentes de trabajadores.
- **Orientación de uso**: de patrones Configurado como el implicador principal. Proporcione instrucciones para cada agente de trabajo de asistencia (por ejemplo, un Priorizador o una SME de dominio) que permite al orquestador transmitirles expresiones.
- **Caso de uso representativo**: Utilice el _Patrón de orquestador_ como la puerta principal de agente para asistir a clientes que podrían necesitar debatir múltiples temas por plática, lo que requiere soluciones de múltiples agentes e interacciones coherentes. En una arquitectura multisistema, considere el _Patrón de orquestador_ para coordinar respuestas entre sistemas y con la colaboración de agentes externos.
- **Diagrama**:
  <img style="border:1px solid #e5e5e5;margin:2rem 0rem" src="https://a.sfdcstatic.com/developer-website/prod/images/architect/Ent-Agentic-Design-Patterns-Orchestrator-Pattern.png" alt="Patrón de orquestador">

- **Madurez de Salesforce Agentic**: Nivel 3

### Patrón de escucha/noticias

- **Descripción general**: El _patrón Escucha/Noticias_ aflora contexto y perspectivas durante el flujo de una plática. El _oyente_ se desencadena durante cada turno conversacional para buscar y mostrar información relevante para un empleado.
- **Tipo de salida**: Proporcione contexto relevante basándose en plática, que puede tener formato para efectos (por ejemplo, realizando comparaciones o resaltando puntos clave).
- **Orientación de uso**: de patrones Adjunte el oyente a un canal por turnos (por ejemplo, chat, voz o SMS). Defina temas para cada área de asunto. El agente consume la transcripción, identifica temas e invoca acciones para buscar y publicar contenido relevante en noticias en tiempo real en ejecución para el empleado.
- **Caso de uso representativo**: Utilice el _Asistente universal_ para ayudar a los representantes de Servicio al cliente o Ventas.
- **Diagrama**:
  <img style="border:1px solid #e5e5e5;margin:2rem 0rem" src="https://a.sfdcstatic.com/developer-website/prod/images/architect/Ent-Agentic-Design-Patterns-Listener-Feed.png" alt="Patrón de escucha/alimentación">

- **Madurez de Salesforce Agentic**: Nivel 3

### Patrón Espacio de trabajo (Radar O'Reilly)

- **Descripción general**: El _patrón Espacio de trabajo (Radar O’Reilly)_ gestiona un UX con capacidad de respuesta de un solo panel de vidrio en el flujo de una plática. Procesa cada expresión para actualizar partes de la UX con contenido relevante.
- **Tipo de salida**: Proporcione contexto relevante ubicado en un portlet en una vista de un solo panel de vidrio más grande.
- **Orientación de uso**: de patrones Un agente de _Orquestador_ pasa expresiones a un conjunto de agentes de _Temas_. Cada agente Tema evalúa la declaración para determinar si es necesaria una actualización de UX. Si es así, envía actualizaciones dinámicas al LWC correspondiente.
- **Caso de uso representativo**: Esto funciona como una puerta principal de agente avanzado.
- **Diagrama**:
  <img style="border:1px solid #e5e5e5;margin:2rem 0rem" src="https://a.sfdcstatic.com/developer-website/prod/images/architect/Ent-Agentic-Design-Patterns-Workspace-Radar-O-Reilly.png" alt="Patrón Espacio de trabajo (Radar O&apos;Reilly)">

- **Madurez de Salesforce Agentic**: Nivel 3

## 7\. Patrones de especialistas

Los _patrones especializados_ encapsulan Knowledge profundo o habilidades en un dominio concreto, y normalmente están orquestados por _patrones de interacción_.

### Patrón de respuesta

- **Descripción general**: El _patrón Respondedor_ es un patrón efectivo para el autoservicio que utiliza GenAI para determinar el lenguaje natural para la recuperación de Knowledge, no solo palabras clave.
- **Tipo de salida**: Knowledge resumido y referencias/citas a materiales de apoyo.
- **Orientación de uso**: de patrones Organice e ingrese materiales de origen fiables (por ejemplo, Knowledge Stores o Preguntas más frecuentes) para configurar el agente. Posicione al agente en sitios web corporativos o en portales internos. Monitoree preguntas para identificar y solucionar brechas Knowledge.
- **Caso de uso representativo**: Facilitar las búsquedas de lenguaje natural en un sitio web corporativo, interactuar con un bot de beneficios de RRHH y proporcionar componentes de autoservicio para todos los integrantes.
- **Diagrama**:
  <img style="border:1px solid #e5e5e5;margin:2rem 0rem" src="https://a.sfdcstatic.com/developer-website/prod/images/architect/Ent-Agentic-Design-Patterns-Answerbot-Pattern.png" alt="Patrón de respuesta">

- **Madurez de Salesforce Agentic**: Nivel 1

### Patrón de PYME de dominio

- **Descripción general**: El _patrón Pyme de dominio_ es un patrón fundamental que proporciona un front-end de lenguaje natural para un dominio de negocio (por ejemplo, Pedidos o Reclamaciones).
- **Tipo de salida**: Proporcione contenido relevante, temas, datos e información con formato acerca del dominio.
- **Orientación de uso**: de patrones Utilice este patrón para encapsular un asunto o dominio de negocio. Configure el agente con la capacidad de realizar operaciones CRUD apropiadas. Haga que estos agentes estén disponibles a través de [_patrones de interacción_](https://staging.architect.salesforce.com/docs/architect/es-mx/fundamentals/guide/enterprise-agentic-architecture#6-patrones-de-interacci%C3%B3n) (por ejemplo, - Orchestrator u Listener).
- **Caso de uso representativo**: Mantener un dominio de datos de negocio, proporcionar un "Agente de pedidos" o "Agente de inventario" y proporcionar una interfaz de agente para un dominio de negocio.
- **Diagrama**:
  <img style="border:1px solid #e5e5e5;margin:2rem 0rem" src="https://a.sfdcstatic.com/developer-website/prod/images/architect/Ent-Agentic-Design-Patterns-Domain-SME-Pattern.png" alt="Patrón de PYME de dominio">

- **Madurez de Salesforce Agentic**: Nivel 2

### Patrón de interrogador

- **Descripción general**: El _patrón Interrogador_ es un agente de SME que se puede interrogar sobre un tema para reunir contexto desde múltiples orígenes para responder a preguntas. La función de agente clave aprovechada es la capacidad de extraer contexto y conectar conceptos en un cuerpo de contenido, del modo en que lo haría un humano después de leer e internalizar el contenido. Este patrón mitiga la necesidad de "integración de silla giratoria".
- **Tipo de salida**: Proporcione respuestas a preguntas.
- **Orientación de uso**: de patrones A menudo se configura como un widget de consola conectado al contexto actual del usuario de modo que pueda formular preguntas directamente. También se utiliza junto con recursos Knowledge como Preguntas más frecuentes, Políticas y Catálogos de productos. Emparejar el _patrón Interrogador_ con solicitudes estándar para ampliar respuestas comunes a preguntas comunes.
- **Caso de uso representativo**: Utilizar como agente asistente de contratos; Asistente de consultas de beneficios o agente trabajador especializado en patrones de múltiples agentes (por ejemplo, Escucha o Espacio de trabajo).
- **Diagrama**:
  <img style="border:1px solid #e5e5e5;margin:2rem 0rem" src="https://a.sfdcstatic.com/developer-website/prod/images/architect/Ent-Agentic-Design-Patterns-Interrogator-Pattern.png" alt="Patrón de interrogador">

- **Madurez de Salesforce Agentic**: Nivel 2

### Patrón de priorizador

- **Descripción general**: El _patrón Priorizador_ se utiliza para ordenar un conjunto de tareas u objetos de trabajo basándose en un objetivo definido. Aprovecha la IAgen para análisis cualitativos, análisis de datos no estructurados o análisis integrador entre múltiples dominios de datos.
- **Tipo de salida**: Proporcione perspectivas generativas.
- **Orientación de uso**: de patrones Utilice lenguaje natural para describir las cualidades deseadas para la priorización. Fundamente el agente utilizando un conjunto de opciones seleccionables. Combine con el patrón Oyente para crear una "Siguiente mejor acción" con capacidad de respuesta en el flujo de trabajo.
- **Caso de uso representativo**: Utilice como generador de _Next Best Action_ o agente de trabajo especializado en patrones de múltiples agentes o de larga ejecución.
- **Diagrama**:
  <img style="border:1px solid #e5e5e5;margin:2rem 0rem" src="https://a.sfdcstatic.com/developer-website/prod/images/architect/Ent-Agentic-Design-Patterns-Prioritizer-Pattern.png" alt="Patrón de priorización">

- **Madurez de Salesforce Agentic**: Nivel 2

## 8\. Patrones de utilidades y datos

Los _patrones de utilidades_ realizan tareas repetibles específicas que admiten otros agentes o procesos.

### Patrón de generador

- **Descripción general**: El _patrón Generador_ es un patrón básico para crear nuevo contenido (por ejemplo, resúmenes de casos o borradores de email) a partir de entradas y estándares existentes. A menudo se implementa como una solicitud y puede incrustarse en otros agentes.
- **Tipo de salida**: Proporcione contenido generado que se ajuste al formato y la intención solicitados.
- **Orientación de uso**: de patrones El _patrón Generador_ se puede utilizar en la mayoría de los otros patrones o como un patrón independiente. El contexto se puede proporcionar a través de la solicitud, la hidratación durante la ejecución o pasos de enriquecimiento adicionales.
- **Caso de uso representativo**: Proporcione resúmenes de casos, borradores de email, artículos Knowledge o propuestas/respuestas a los QBR.
- **Diagrama**:
  <img style="border:1px solid #e5e5e5;margin:2rem 0rem" src="https://a.sfdcstatic.com/developer-website/prod/images/architect/Ent-Agentic-Design-Patterns-Generator-Pattern.png" alt="Patrón de generador">

- **Madurez de Salesforce Agentic**: Nivel 1

### Patrón de administrador de datos

- **Descripción general**: El _patrón Administrador de datos_ es un patrón autónomo en segundo plano que introduce un paso de agente en operaciones de datos para garantizar una calidad, conformidad y enriquecimiento coherentes de los datos.
- **Tipo de salida**: Proporcione campos de datos y registro actualizados antes de guardar.
- **Orientación de uso**: de patrones Incruste la calidad de los datos en el punto de creación de datos agregando administradores de datos que registran flujos desencadenadores antes de guardar datos. Ayuda a garantizar la aplicación coherente de datos de categorización, resumen y estado.
- **Caso de uso representativo**: Garantizar actualizaciones de estilo "Pizza-Tracker" coherentes, enriqueciendo datos de cuentas y eliminando direcciones y códigos postales no coincidentes.
- **Diagrama**:
  <img style="border:1px solid #e5e5e5;margin:2rem 0rem" src="https://a.sfdcstatic.com/developer-website/prod/images/architect/Ent-Agentic-Design-Patterns-Data-Steward-Pattern.png" alt="Patrón de administrador de datos">

- **Madurez de Salesforce Agentic**: Nivel 2

### Patrón de jardinero de datos Zen

- **Descripción general**: El _patrón Zen Data Gardener_ es un patrón en segundo plano programado que se utiliza para preparar y estandarizar datos, aprovechando el razonamiento de bajo costo para validar, enriquecer y conformar datos entre dominios de datos no conectados.
- **Tipo de salida**: Proporcione registros actualizados y/o tareas de gestión de datos.
- **Orientación de uso**: de patrones Utilice el patrón para activar la validación y revisión periódica de datos. Para datos que cambian lentamente, programe el agente en una cadencia lenta (por ejemplo, mensualmente). Combine con el [patrón Administrador de datos](https://staging.architect.salesforce.com/docs/architect/es-mx/fundamentals/guide/enterprise-agentic-architecture#patr%C3%B3n-de-administrador-de-datos) para proporcionar operaciones de calidad de datos prospectivas y retrospectivas.
- **Caso de uso representativo**: Garantizar la alineación entre los beneficios vendidos y el sistema de reclamaciones, así como la validación periódica de licencias de corredor con registros nacionales.
- **Diagrama**:
  <img style="border:1px solid #e5e5e5;margin:2rem 0rem" src="https://a.sfdcstatic.com/developer-website/prod/images/architect/Ent-Agentic-Design-Patterns-Zen-Gardener-Pattern.png" alt="Patrón Zen Data Gardener">

- **Madurez de Salesforce Agentic**: Nivel 4

### Patrón de configurador

- **Descripción general**: El _patrón Configurador_ genera artefactos de configuración (por ejemplo, SQL/SOQL, JSON y CSV) desde requisitos de lenguaje natural. También puede ejecutarse de forma inversa para validar una configuración existente frente a requisitos.
- **Tipo de salida**: Proporcione registros actualizados, tareas de gestión de datos o cree problemas/errores para correcciones.
- **Orientación de uso**: de patrones Fundamente el agente utilizando estándares, directrices o ejemplos específicos. Configure requisitos de construcción utilizando orígenes como contratos o especificaciones de productos. Conecte el _patrón Configurador_ al sistema de destino para enviar la configuración generada.
- **Caso de uso representativo**: Generación de registros de configuración de productos para productos de seguro médico y validación de condiciones de pago/contrato para proveedores de salud.
- **Diagrama**:
  <img style="border:1px solid #e5e5e5;margin:2rem 0rem" src="https://a.sfdcstatic.com/developer-website/prod/images/architect/Ent-Agentic-Design-Patterns-Configurer-Pattern.png" alt="Patrón de configurador">

- **Madurez de Salesforce Agentic**: Nivel 4

### Patrón de juez y jurado

- **Descripción general**: El _patrón Juez y jurado_ está diseñado para minimizar las alucinaciones utilizando un conjunto de agentes "jurados" y un agente "juez" que evalúa la congruencia de las respuestas para garantizar que son coherentes y fundamentadas materialmente.
  - El _Enfoque de conjunto_ está integrado en Agentforce y el motor de razonamiento de Atlas para abordar la pertinencia y la veracidad de las respuestas. El _patrón Jurado y Jurado_ se basa en esta función cuando son esenciales altos niveles de precisión.
  - La combinación de Fundamentación de _datos_ (por ejemplo, “encuentre su respuesta en estos registros/documentos”) y _Ingeniería de solicitudes_ (por ejemplo, “solo devuelva una respuesta si se encuentra en estos registros” o “valide su respuesta en esta fuente externa”) también son formas efectivas de minimizar las alucinaciones.
- **Tipo de salida**: Proporcione perspectivas generativas.
- **Orientación de uso**: de patrones Utilizar cuando hay una gran necesidad de resultados generativos coherentes y fundamentados. Un _agente Juez_ compila una solicitud fundamentada y la pasa a dos o más _agentes Jurados_, y luego el Juez evalúa las respuestas. Para obtener mejores resultados, utilice diferentes modelos (por ejemplo, uno de OpenAI y otro de Anthropic) para cada agente del jurado.
- **Caso de uso representativo**: Proporcione respuestas de alta fidelidad y fundamentadas en hechos para minimizar las alucinaciones.
- **Diagrama**:
  <img style="border:1px solid #e5e5e5;margin:2rem 0rem" src="https://a.sfdcstatic.com/developer-website/prod/images/architect/Ent-Agentic-Design-Patterns-Jury-Pattern.png" alt="Patrón de juez y jurado">

- **Madurez de Salesforce Agentic**: Nivel 2

### Modelo de patrón de modelos

- **Descripción general**: El _patrón Modelo de modelos_ aprovecha múltiples agentes expertos para generar una amplia gama de perspectivas, y luego extrae el consenso. A diferencia del [patrón Juez y jurado](https://staging.architect.salesforce.com/docs/architect/es-mx/fundamentals/guide/enterprise-agentic-architecture#patr%C3%B3n-de-juez-y-jurado), este patrón abarca múltiples puntos de vista para mejorar la riqueza.
  - Este patrón también puede denominarse patrón Panel de expertos cuando existen modelos expertos con diferentes puntos de vista (POV) que puede ser útil tocar.
  - A diferencia del patrón Juez y Jurado, donde la intención es garantizar que la respuesta agente converge en una “verdad” accesible comúnmente, el _patrón Modelo de modelos_ amplía el ámbito de la respuesta aprovechando la diversidad en el entorno agente.
  - Este patrón asume que hay agentes adicionales que tienen un POV distinto. Por ejemplo, en un entorno de múltiples organizaciones y múltiples agentes o un entorno con múltiples agentes proporcionados por proveedores entre pilas de tecnología, el _patrón Modelo de modelos_ proporciona una estructura para integrar múltiples POV.
  - Al considerar este patrón, también considere otros enfoques, a menudo más ligeros:
    - En vez de definir múltiples agentes expertos, especifique múltiples solicitudes y haga que el sistema trabaje como un conjunto de solicitudes.
    - Aproveche la “fundamentación” a través de acciones que acceden a datos apropiados en contexto.
- **Tipo de salida**: Proporcione perspectivas generativas.
- **Orientación de uso**: de patrones La función de un agente _Agregador_ es formar y devolver un POV enriquecido basándose en los conceptos clave que devolvieron los agentes Modelo. Los Agentes de modelo determinan una respuesta basándose en su POV exclusivo.
- **Caso de uso representativo**: Utilice en situaciones que pueden beneficiarse de la combinación de puntos de vista dispares para aumentar la calidad de las respuestas.
  Por ejemplo, un entorno agente multisistema donde los agentes privilegiados (por ejemplo, un _agente ERP_) pueden tener un POV valioso y de otro modo inaccesible.
- **Diagrama**:
  <img style="border:1px solid #e5e5e5;margin:2rem 0rem" src="https://a.sfdcstatic.com/developer-website/prod/images/architect/Ent-Agentic-Design-Patterns-Model-of-Models-Pattern.png" alt="Modelo de modelo">

- **Madurez de Salesforce Agentic**: Nivel 2

## 9\. Patrones de procesos de larga ejecución

Los _patrones Proceso de larga_ ejecución gestionan procesos que se producen durante periodos prolongados e implican múltiples pasos y actores.

### Patrón de gestor de proyectos

- **Descripción general**: El _patrón Gestor de proyectos_ es un patrón complejo que supervisa un proyecto de larga duración. Coordina actividades, realiza un seguimiento de la finalización, notifica a los usuarios y representa el estado del proyecto a las partes interesadas.
- **Tipo de salida**: Existen múltiples resultados (por ejemplo, casos, tareas, actualizaciones de estado y notificaciones).
- **Orientación de uso**: de patrones Utilice como patrón de paraguas para admitir actividades regulares, repetidas y de múltiples pasos. El _patrón Gestor de proyectos_ toma una plantilla/esquema de entrada de un proyecto (incluyendo tareas, funciones y dependencias), luego crea una instancia de casos y actividades y los asigna a usuarios.
- **Caso de uso representativo**: Utilizar para la gestión de la instalación de cuentas y la implicación de ventas de negocio.
- **Diagrama**:
  <img style="border:1px solid #e5e5e5;margin:2rem 0rem" src="https://a.sfdcstatic.com/developer-website/prod/images/architect/Ent-Agentic-Design-Patterns-Project-Manager-Pattern.png" alt="Patrón de gestor de proyectos">

- **Madurez de Salesforce Agentic**: Nivel 4

## 10\. Arquetipos de orquestación de compañía

Aunque los patrones describen funciones de agentes, los _arquetipos de orquestación_ definen los planes a nivel del sistema para el modo en que colabora una flota de agentes. Estos arquetipos aclaran las funciones de _Agentforce_ como cerebro de orquestación y _MuleSoft_ como conector y adaptador universal.

**Arquetipo 1: SOMA (organización única, múltiples agentes)**

- **Definición**: Múltiples agentes colaboran en una organización de Salesforce que utiliza datos y gobernanza compartidos.
- **Flujo arquitectónico**: En Agentforce, un _agente Supervisor_ actúa como una única puerta principal, enrutando solicitudes a _agentes Especialistas_ dentro de la organización. Para funciones externas, los agentes utilizan el _cliente Agentforce MCP_ con MuleSoft actuando como contenedor de MCP para API no activadas por MCP.
- **Consideraciones clave**: Este patrón centraliza la lógica de orquestación en Salesforce (similar al contexto de CRM y Data 360) para preservar la gobernanza, la identidad, los permisos y la observabilidad unificados.

**Arquetipo 2: MOMA (organización múltiple, múltiples agentes)**

- **Definición**: Los agentes colaboran entre múltiples organizaciones de Salesforce, lo que requiere una coordinación segura entre datos y límites de permisos.
- **Flujo arquitectónico**: Un _agente Supervisor_ en una organización delega una tarea a un agente en otra organización a través del protocolo estandarizado _agente a agente (A2A)_. Este apretón de manos garantiza Trust a nivel de organización, flujo de identidad de usuario y contexto de plática compartido.
- **Consideraciones clave**: Este patrón mantiene la autonomía de la organización mientras activa flujos de trabajo de toda la compañía, lo que proporciona una base para operaciones de agentes coherentes en estados complejos de múltiples organizaciones.

**Arquetipo 3: Proveedores múltiples A2A (orquestación dirigida por Salesforce)**

- **Definición**: Un _agente Supervisor_ en Salesforce coordina el trabajo entre una mezcla de agentes nativos de Salesforce y agentes de otros proveedores (por ejemplo, Google/Vertex o LangGraph) a través del protocolo A2A.
- **Flujo arquitectónico**: El _agente Supervisor_ procesa la solicitud y orquesta un plan, invocando agentes de proveedores internos y externos a través del protocolo A2A. Para sistemas externos que no tienen capacidad A2A, _MuleSoft_ puede exponer una "fachada de agente ligera" que encierra la herramienta existente y se comunica con A2A.
- **Consideraciones clave**: Este arquetipo mantiene el cerebro de la orquestación cerca de CRM y Data 360 utilizando A2A para producir una composición limpia y gobernable sin un nivel de orquestación separado.

**Arquetipo 4: Proveedores múltiples A2A (Orquestación dirigida por MuleSoft)**

- **Definición**: La orquestación se inicia desde un punto de entrada que no sea Salesforce, que requiere un orquestador externo neutro para realizar el razonamiento y el enrutamiento.
- **Flujo arquitectónico**: Un _agente de interfaz_ de usuario en un sistema externo reenvía la solicitud a un servicio de orquestación (conceptualizado como _MuleSoft Conductor_), que interpreta la intención y planifica la tarea. El conductor utiliza a continuación el A2A para enrutar llamadas a agentes de proveedores, incluyendo agentes Agentforce para CRM o acciones de servicio.
- **Consideraciones clave**: Este patrón es para puntos de entrada que no son de Salesforce donde un orquestador neutro es arquitectónicamente preferible. Mantiene la UX en el sistema de dominios mientras centraliza el razonamiento, la gobernanza, la política y la observabilidad en MuleSoft.

## 11\. Conjunto de soluciones: Redacción de patrones

Estos patrones individuales y arquetipos de orquestación son elementos constructivos arquitectónicos diseñados para componerse en soluciones integrales. El Mapa de soluciones de agente se utiliza para visualizar cómo se conectan estos componentes.

- Una _Solución de servicios_ para miembros para un proveedor de cuidados sanitarios es una implementación estándar del arquetipo SOMA. Utiliza un Answerbot para usuarios anónimos, un _Orquestador_ para miembros autenticados y múltiples _agentes Pymes de dominio_ (por ejemplo, Caso, Reclamaciones y Beneficios) para gestionar solicitudes específicas.
- Un _portal de corredor_ B2C es una composición compleja que utiliza un agente _Orquestador de_ portal para invocar un _agente Gestor de proyectos_ de larga ejecución para un proceso RFP, que a su vez utiliza _agentes Desatendida_, _Administradora de datos_ e _Interrogadora_ para operaciones de datos de back-office.

## 12\. Conclusión

Una metodología de patrón de diseño agente proporciona la disciplina arquitectónica requerida para crear sistemas de IA de negocio sólidos, ampliables y mantenibles. Al desglosar la complejidad y promover la modularidad, estos patrones permiten a los arquitectos ofrecer soluciones agentes fiables y predecibles.

La elección del arquetipo de orquestación es una decisión estratégica basada en dónde trabajan los usuarios, dónde reside el contexto y cómo rige la compañía la interacción entre humanos, agentes y sistemas. Comprendiendo la distinción entre agentes de creación y orquestándolos, y aprovechando protocolos abiertos como _MCP_ y _A2A_, los arquitectos pueden ir más allá de la creación de bots aislados para diseñar un sistema de razonamiento de negocio cohesionado, gobernado y distribuido. Este enfoque proporciona un lenguaje compartido y un conjunto de planes reutilizables para construir una arquitectura de agentes sostenible.

## Apéndice: Mapas de soluciones y arquitecturas del sistema

Este apéndice proporciona ejemplos concretos de cómo se componen los patrones de agentes en soluciones a nivel del sistema.

### Apéndice A: Ejemplo de composición de patrón básico

Este diagrama ilustra cómo se pueden conectar cinco patrones fundamentales entre sí para crear un flujo de trabajo de servicio al cliente común.
<img style="border:1px solid #e5e5e5;margin:2rem 0rem" src="https://a.sfdcstatic.com/developer-website/prod/images/architect/Ent-Agentic-Design-Patterns-Starter-Patterns.png" alt="Composición de patrón básica">

1. **Answerbot**: Un usuario anónimo formula una pregunta, gestionada por un agente basado en Knowledge.
2. **Operador**: La pregunta de un empleado es clasificada por un Operador, que asigna un campo a la plática y la pasa a un agente más especializado.
3. **Orquestador**: Un usuario autenticado (SF User) se implica con un Orchestrator que coordina múltiples agentes para gestionar una consulta potencialmente multifacética.
4. **PYME de dominio**: Los agentes especializados (por ejemplo, Agentes de RRHH o Agentes de beneficios) son invocados por el orquestador para realizar actualizaciones de materia y recuperar datos específicos.
5. **Generador**: Los agentes de utilidades se utilizan para resumir detalles de cuenta o cerrar un caso después de que se complete la interacción.

### Apéndice B: Mapa de soluciones de agente - Servicios de miembros

Este mapa de soluciones detalla una arquitectura agente para un caso de uso de Servicios de miembros, demostrando la composición de múltiples patrones.

- **Perfiles de usuario**: La solución sirve para tres tipos de usuario distintos: Usuario anónimo, Miembro autenticado y Usuario de SF (por ejemplo, un CSR humano).
- **Patrones de interacción**: Un _bot de respuesta_ gestiona consultas anónimas de "Buscar un documento", mientras que un orquestador (Puerta principal de agencia) gestiona consultas de usuarios autenticados. Un _patrón Escucha/Noticias_ asiste al usuario de SF.
- **Reutilización de agente de dominio**: Los _agentes PYME de dominio_ especializado (por ejemplo, Agente de casos, Agente de reclamaciones o Agente de beneficios) se reutilizan entre diferentes flujos de interacción.
- **Autonomía y asistencia**: El sistema combina _agentes autónomos_ (para dirigir la interacción del usuario) y _agentes de asistencia_ (para aumentar las CSR humanas).
- **Orígenes de datos**: La arquitectura integra una mezcla de orígenes de datos públicos y de compañía, con un amplio uso de _Data 360_ y _MuleSoft_ para la conectividad.

<img style="border:1px solid #e5e5e5;margin:2rem 0rem" src="https://a.sfdcstatic.com/developer-website/prod/images/architect/Ent-Agentic-Design-Patterns-Member-Services-Example.png" alt="Ejemplo de servicios de miembros">

### Apéndice C: Arquitectura del sistema - Centro de contacto

Este diagrama ilustra una arquitectura lógica para una solución de IA de asistencia en un Centro de contacto, organizada en capas funcionales.

- **Agentes orquestadores**: Gestione experiencias de usuario para diferentes personas (por ejemplo, Anónimo, Miembro externo o CSR) y orqueste el flujo de interacción general.
- **Agentes de trabajo**: _Múltiples agentes Pymes_ se centran en dominios de negocio principales como Knowledge, Caso/Reclamaciones/Beneficios y Directorio de proveedores. También se incluye un agente de _Next Best Action_.
- **Agentes de utilidades**: Realice tareas específicas reutilizables como Traducción, Cierre de casos y Resumen de llamadas.
  Integración y sistemas principales: Todo el sistema agente está conectado a través de una capa de integración entre plataformas a recursos de datos no estructurados, recursos de datos estructurados y sistemas de negocio principales.
- **Gobernanza**: Una capa de gobernanza proporciona observabilidad, evaluación y gestión para los LLM/SLM utilizados por los agentes.
  Arquitectura del sistema del centro de contacto <img style="border:1px solid #e5e5e5;margin:2rem 0rem" src="https://a.sfdcstatic.com/developer-website/prod/images/architect/Ent-Agentic-Design-Patterns-Contact-Center.png" alt="">

### Apéndice D: Mapa de soluciones de agente - Portal de corredores

Este mapa de soluciones detalla una interacción compleja y de larga duración para un portal de corredores de seguros médicos B2B. El modelo incluye un _agente de portal_ (_Orquestador_) que facilita la trayectoria del corredor por múltiples pasos (por ejemplo, enviar una RFP y recibir una propuesta). Este orquestador invoca a un agente _Gestor de proyectos_, que a su vez coordina varios agentes desatendidos para transformaciones y calidad de datos de back-office, como Extractor de RFP, Transformación de censo y Administrador de datos.
<img style="border:1px solid #e5e5e5;margin:2rem 0rem" src="https://a.sfdcstatic.com/developer-website/prod/images/architect/Ent-Agentic-Design-Patterns-Broker-Portal-Example.png" alt="Mapa de soluciones agente del portal de corredores">

### Apéndice E: Arquitectura del sistema - Agentes de B2C Broker

Este diagrama muestra una arquitectura lógica para una solución de B2C Broker, que demuestra un enfoque por capas similar al Centro de contacto. Incluye _agentes de orquestador_ para diferentes personas de usuario, _agentes de trabajador_ reutilizables para dominios clave (por ejemplo, Knowledge, Servicios de miembros o Comisiones) y _agentes de utilidades_ para funciones específicas como traducción y resumen.
<img style="border:1px solid #e5e5e5;margin:2rem 0rem" src="https://a.sfdcstatic.com/developer-website/prod/images/architect/Ent-Agentic-Design-Patterns-Broker-Agents.png" alt="Arquitectura del sistema de agentes de B2C">

### Apéndice F: Arquitectura del sistema - Contratación de proveedores

Este diagrama muestra una arquitectura lógica para una solución Contratación de proveedores. Los agentes _de orquestadores_ gestionan interacciones completas, los _agentes de trabajadores_ gestionan intenciones específicas dentro de un dominio (por ejemplo, un agente de PYME de contratación) y los agentes de _utilidades_ realizan tareas discretas como comparar contratos o generar perspectivas.
<img style="border:1px solid #e5e5e5;margin:2rem 0rem" src="https://a.sfdcstatic.com/developer-website/prod/images/architect/Ent-Agentic-Design-Patterns-Provider-Contracting.png" alt="Arquitectura del sistema de contratación de proveedores">

### Apéndice G: Tabla de resumen de patrones de interacción

La siguiente tabla resume varios patrones de interacción clave, experiencias de usuario habituales y fines arquitectónicos principales.

<table class="tools-table"><tbody><tr><th>Patrón</th><th>Experiencia de usuario (UX)</th><th>Propósito</th></tr>
  <tr><td class="check-col">Greeter</td><td>Texto paso a paso (Chat, Voice, SMS, etc.) que finaliza con el respondedor transfiriendo la interacción a un humano</td><td class="check-col">Este es un patrón sencillo que se utiliza para determinar la intención del usuario y luego enrutar al usuario al agente humano apropiado.</td></tr>
  <tr><td class="check-col">Operador</td><td>Texto paso a paso (Chat, Voice, SMS, etc.) que finaliza con el respondedor transfiriendo la interacción a un agente humano o Especialista</td><td class="check-col">Esto se utiliza para enrutar solicitudes a agentes híbridos apropiados. Basándose en Greeter, es un patrón sencillo que negocia la intención y luego transfiere la interacción a un humano especializado o agente de IA.</td></tr>
  <tr><td class="check-col">Orchestrator</td><td>Texto paso a paso (Chat, Voice, SMS, etc.) con el respondedor recopilando y agregando respuestas de agentes especializados y entregándolas a la UX</td><td class="check-col">Esto se utiliza para coordinar un “Enjambre” de agentes de IA gestionado que responde a una plática a medida que progresa. Un agente Orquestador pasa el texto de cada turno a uno o más agentes especializados y luego agrega las respuestas de cada uno.</td></tr>
  <tr><td class="check-col">Bot de respuesta</td><td>Solicitud y respuesta</td><td class="check-col">Esta es una interfaz de lenguaje natural que utiliza recursos Knowledge, preguntas frecuentes, políticas, etc. para formar respuestas.</td></tr>
  <tr><td class="check-col">Interrogator</td><td>Solicitud y respuesta</td><td class="check-col">Esta es una interfaz de lenguaje natural que se utiliza para formular preguntas en un dominio o área específicos.</td></tr>
  <tr><td class="check-col">Escucha / Noticias en tiempo real</td><td>Texto paso a paso (Chat, Voice, SMS, etc.) que finaliza con el patrón Orchestrator alimentando una noticia en tiempo real lineal</td><td class="check-col">Esto se utiliza para aflorar contexto y perspectivas en el flujo de plática.</td></tr>
  <tr><td class="check-col">Espacio de trabajo (Radar O'Reilly)</td><td>Texto paso a paso (Chat, Voice, SMS, etc.) que finaliza con una visualización de pantalla frontal de un solo panel de vidrio adaptativa</td><td class="check-col">Esto se utiliza para gestionar una unidad de medida con capacidad de respuesta de un solo panel de vidrio en el flujo de plática.</td></tr>
</table>

## Acerca de los autores

David Harshbarger es un exitoso empresario y líder tecnológico que ha trabajado para muchas compañías de software líderes, diseñando soluciones que alinean el grano de la arquitectura con el grano del negocio de modo que los tecnólogos estén trabajando con, no en contra, su tecnología de activación. Hoy en día, David trabaja como Arquitecto de compañía principal en Salesforce, apoyando Ciencias de la salud y la vida.

Chacha Choudhury es un CTO/arquitecto jefe de TI altamente logrado y visionario con décadas de experiencia, actualmente se desempeña como Arquitecto de compañía principal liderando el Programa de Arquitectura de Salesforce y la Comunidad Global de Arquitectos. Es reconocido por su experiencia en el establecimiento de estrategias de tecnología para toda la compañía, impulsando la modernización de la arquitectura y siendo pionero en soluciones innovadoras, incluyendo aplicaciones de IA generativa e IA agente.
