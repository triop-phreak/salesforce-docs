---
schema_version: "1"
llms_txt: https://docs.salesforce.com/architect/llms.txt
id: 1f3b45e2c52cd0ef10437c6159bb5ed4147f66622ca6b3dc1a7034cdc3cf8089
title: Cómo crear diagramas de Salesforce
collection: architect
version: next
locale: es-mx
portal_url: https://docs.salesforce.com/architect/next/es-mx/reference-diagrams/guides/introduction.md
canonical_url: https://staging.architect.salesforce.com/docs/architect/es-mx/reference-diagrams/guide/introduction.html
source_site: staging.architect.salesforce.com
content_type: documentation
content_hash: 7c08a6bb01c22bd2a21970ad4c971fccd9854472ce5526d0210a02f9e397fb8b
products:
  - Diagramas de referencia
  - Architect Site Content Repo
updated_at: 2024-09-01T00:00:00Z
---
## Introducción

Los diagramas son una herramienta esencial y una parte clave del trabajo arquitectónico. Nos permiten comunicar muchas ideas diferentes a muchos tipos diferentes de partes interesadas.

Los diagramas ayudan a los equipos de entrega a permanecer alineados, sirviendo como una única fuente de verdad sobre las realidades de implementaciones y productos. Los diagramas también son una forma crítica de empoderar a las partes interesadas de negocio para que tomen las decisiones de compra y tecnología correctas.

**Los diagramas siempre deben:**

- Leer de izquierda a derecha y de arriba a abajo, lo más cerca posible
- Transmitir un mensaje de forma concisa, con un ámbito de información apropiado para la capacidad de lectura
- Utilizar [componentes estándar de](https://staging.architect.salesforce.com/docs/architect/es-mx/reference-diagrams/guide/kit-of-parts) diagramas de Salesforce, incluyendo tarjetas y un encabezado con una descripción clara que describe el contenido, el ámbito y el propósito del diagrama

## Ámbito de diagrama

El ámbito de un diagrama debe limitarse únicamente a la información crítica que transmitir para un tema específico. Cualquier cosa que no sea necesaria para capturar el mensaje que pretende comunicar debe excluirse. Se pueden (y se deben) crear múltiples diagramas para capturar conceptos variables, con el fin de comunicar y restringir más claramente el enfoque del contenido del diagrama.

- Definir la información/mensaje crítico que necesita transmitir a su audiencia
- Clasificar ámbito(s) lógico(s) con el fin de centrar la información para capturar el mensaje
- Identificar los tipos de diagrama más apropiados para utilizar como plantillas

## Tipos de diagrama

Diagramas de Salesforce definió nuestros tipos de diagramas más útiles/populares para ayudarle a utilizar plantillas fácilmente y comprender convenciones de diagramas. Nuestros recursos actuales se clasifican como:

### Mapas de capacidad

- Capturar la combinación de propiedades y funciones clave relevantes incluidas en una solución
- Centrarse en funciones, controladores de negocio y valores

✨ Buscar mapas de funciones en la [Galería de arquitectura](https://staging.architect.salesforce.com/docs/architect/es-mx/reference-diagrams/guide/section-capability-map) de referencia

### Panorama del sistema

- Capturar los productos y/o sistemas técnicos implicados en una implementación concreta
- Centrarse en las propiedades, los aspectos de propiedades específicos y las conexiones entre propiedades

✨ Encontrar ejemplos y plantillas de Panorama del sistema en la [Galería de arquitectura](https://staging.architect.salesforce.com/docs/architect/es-mx/reference-diagrams/guide/section-system-landscape) de referencia

### Arquitecturas de soluciones

- Incluir productos o tecnologías con integración, comportamiento y/o funcionalidad
- Centrarse en las conexiones detalladas y/o aspectos de comunicación entre propiedades

✨ Encontrar ejemplos y plantillas de Arquitectura de soluciones en la [Galería de arquitectura](https://staging.architect.salesforce.com/docs/architect/es-mx/reference-diagrams/guide/section-solution-architecture) de referencia

### Hojas de ruta

- Ayude a las organizaciones a planificar y visualizar la implementación estratégica de funciones, componentes, funciones y sistemas a lo largo del tiempo
- Proporcionar una vista clara del orden de implementación, las dependencias y las prioridades

✨ Encontrar ejemplos y plantillas de hojas de ruta en la [Galería de arquitectura](https://staging.architect.salesforce.com/docs/architect/es-mx/reference-diagrams/guide/section-roadmap) de referencia

### Interacción / Proceso / Flujos

- Capturar pasos basados en tiempo, flujos de datos o interacciones requeridos para dar cobertura a un proceso
- Centrarse en y aclarar (con numeración secuenciada) el orden de aspectos/propiedades

✨ Buscar ejemplos y plantillas de diagramas de interacción, proceso y flujo en la [Galería de arquitectura](https://staging.architect.salesforce.com/docs/architect/es-mx/reference-diagrams/guide/section-interaction-process-flow) de referencia

### Modelos de datos / ERD

- Capturar entidades (objetos), relaciones y conceptos para implementaciones de metadatos

✨ Encontrar ejemplos y plantillas de modelos de datos en la [Galería de modelos](https://developer.salesforce.com/docs/platform/data-models/guide/get-started.html) de datos

Consulte ejemplos de los tipos de diagramas en la [Galería de arquitectura](https://staging.architect.salesforce.com/diagrams) de referencia o nuestra [Galería de modelos](https://developer.salesforce.com/docs/platform/data-models/guide/get-started.html) de datos exclusiva. Utilice una plantilla para crear rápidamente/fácilmente un diagrama para su caso de uso.

## Pasos para crear un diagrama:

- Defina el **ámbito** del mensaje que necesita transmitir:

  - _Piense en su audiencia, qué propiedades/aspectos necesita representar, qué información es necesaria para capturar el mensaje y qué se puede excluir_

- Asegúrese de que existe un **Encabezado** con un **Título** claro y una **Descripción** concisa y cuidadosamente redactada que captura el propósito, el ámbito y el mensaje de su diagrama

<img class="center" src="https://architect.salesforce.com/ns-assets/legacy/howto-header.png" alt="Asegúrese de que hay un Encabezado con un Título claro y una Descripción concisa y redactada cuidadosamente que captura el propósito, el ámbito y el mensaje de su diagrama"></img>

- Utilice **Tarjetas** para capturar las propiedades (sistemas, conceptos, entidades, etc.)

- Capturar detalles de propiedad o aspectos clave/capacidades según sea necesario en **Atributos de tarjeta**

<img class="center" src="https://architect.salesforce.com/ns-assets/legacy/howto-cards.png" alt="Atributos de tarjeta"></img>

- Representar relaciones según sea necesario con **Conectores** entre sus propiedades de tarjeta

<img class="center" src="https://architect.salesforce.com/ns-assets/legacy/howto-connectors.png" alt="Conectores"></img>

- Incorporar **iconos de tarjeta** cuando sea útil, esté disponible o apropiado

<img class="center" src="https://architect.salesforce.com/ns-assets/legacy/howto-cardicons.png" alt="Iconos de tarjeta"></img>

- Utilizar **pies** de página e **iconos de pie** de página para capturar cualquier otro aspecto de propiedad clave

<img class="center" src="https://architect.salesforce.com/ns-assets/legacy/howto-footerfootericons.png" alt="Iconos de pie"></img> de página

**Advertencia:** debido a una limitación actual con Lucidchart, los iconos de pie de página en diagramas que se crean desde una plantilla se desacoplan de la tarjeta. Tendrá que volver a acoplar los iconos arrastrándolos al centro del pie de página.

Consulte la [página Componentes estándar](https://staging.architect.salesforce.com/docs/architect/es-mx/reference-diagrams/guide/kit-of-parts) para obtener más detalles y mejores prácticas.

**¿Tiene Salesforce Diagrams entrada o preguntas?** Por favor, háganos saber sus opiniones [aquí](https://docs.google.com/forms/d/e/1FAIpQLSe5RmVA2ZtpfGlR2u436FA4QN6QmJGdAWxtZ_AcRLMAH_US9Q/viewform?usp=sf_link).
