---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ba8aade5ceab85586eead322adfb74cef2e55dceb102aaeb86541e0f6d43970f
title: Introducción a Tableau Knowledge
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/online/tableau_knowledge_start.md
canonical_url: https://help.tableau.com/current/online/es-es/tableau_knowledge_start.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 92daa689b5e7b1fbbe816f18b202c89b204c74618bcd407764b656fa8cccf5db
description: Introduces AI in Tableau features in Tableau Cloud for admins, analysts, and business users with trust layer security.
products:
  - Tableau Cloud
---
[Saltar al contenido principal](#main-content)

# Introducción a Tableau Knowledge

Utilice esta guía para empezar a usar Tableau Knowledge.Los procedimientos detallados en esta guía le guían por los pasos iniciales de configuración y le explican cómo crear su primer gráfico de información.

**Nota:** Actualmente, Tableau Knowledge solo está disponible en inglés.

## Licencias y roles

Tableau Knowledge está disponible en Tableau Cloud+ y Tableau+.

Su rol en el sitio de Tableau Cloud determina las acciones que puede realizar:

| Tarea | Rol en el sitio de Tableau Cloud requerido |
| --- | --- |
| Crear, cambiar o eliminar un gráfico de información | Creator del administrador de sitio de Tableau Cloud, Explorer del administrador de sitio de Tableau Cloud y Creator de Tableau Cloud |
| Consultar un gráfico de información como usuario o a través de un agente | Explorer de Tableau Cloud o Viewer de Tableau Cloud |

**Nota:** Si un usuario no tiene permisos de visualización para un recurso específico, este no aparecerá en su gráfico de información.

## Activar Tableau Knowledge

Tableau Cloud incluye Tableau Knowledge como funcionalidad, pero Tableau Cloud la oculta hasta que la active.

Para activar Tableau Knowledge:

1. Si no tiene una organización de Salesforce, cree una ahora.Para obtener información sobre cómo configurar una organización de Salesforce, consulte [Activar la IA en su sitio de Tableau Cloud](https://help.tableau.com/current/online/es-es/setup_tabAI_site_setting.htm).
2. En Tableau Cloud, haga clic en Configuración.
3. Localice la sección Configuración de inteligencia artificial por funcionalidad.
4. Busque la fila que dice Tableau Knowledge.
5. En la columna Acciones (…), haga clic en los puntos suspensivos y establezca Tableau Knowledge en Activado.
6. En la parte superior de la página Configuración, guarde la configuración.
7. La pestaña Tableau Knowledge aparece en el panel de navegación izquierdo.

## Abra la página de inicio de Tableau Knowledge

Para abrir la página de inicio de Tableau Knowledge, haga clic en Tableau Knowledge en el panel de navegación izquierdo.Si no está allí, consulte [Activar Tableau Knowledge](#turn-on).Tableau Knowledge se abre en una nueva ventana.Para volver a Tableau Cloud, haga clic en el botón Volver a Tableau Cloud en la parte inferior de la página.

## Explorar la página de inicio de Tableau Knowledge

Cuando abre la página de inicio de Tableau Knowledge, verá una descripción general del estado de sus gráficos.Las métricas son relevantes _solo_ para el gráfico de información seleccionado.El dashboard no muestra datos si aún no ha creado o activado un gráfico.

Este dashboard tiene varias secciones:

1. **Selector de gráfico de información**: el selector muestra hasta cinco gráficos de información.El gráfico de información predeterminado es el primero.Al seleccionar un gráfico, el resto de la página cambia para que sea relevante para el gráfico seleccionado.Solo un gráfico de información puede ser el gráfico de información predeterminado.Para obtener más información, consulte [Gráfico de información predeterminado](https://help.tableau.com/current/online/es-es/tableau_knowledge_about.htm#default-graph).
    
    **Nota:** Solo los nodos que tiene permiso para ver aparecen en el gráfico de información.
2. **Métricas**: en la sección de métricas encontrará estos puntos de datos:
    
    - **Cobertura de contexto**: el porcentaje de entidades que tienen un contexto empresarial mínimo para que un agente de inteligencia artificial las interprete y responda a preguntas sobre ellas.
    - **Total de nodos**: el número total de nodos incluidos en el gráfico.
    - **Relaciones**: el número total de aristas incluidas en el gráfico en todos sus nodos.
    - **Problemas**: el número de problemas planteados para el gráfico de información.Utilice Tableau Agent para Knowledge para obtener sugerencias o el menú Chat para solucionar estos problemas y mantener este número lo más bajo posible.Para obtener más información, consulte [Tableau Agent para Knowledge](https://help.tableau.com/current/online/es-es/tableau_knowledge_about.htm#assistant).
3. **Puntuación de salud**: un porcentaje que indica lo saludable que es su gráfico de información.Cuanto mayor sea este número, mejor.El sistema calcula este porcentaje a partir de la media de la tasa de finalización de cada elemento de la sección Cuadro de mandos de calidad.
4. **Cuadro de mandos de calidad**: proporciona un desglose de la puntuación de estado.Estas métricas componen la puntuación de salud:
    
    - **Certificación**: las fuentes de datos publicadas requieren revisión y certificación, por lo que son de confianza.Este gráfico indica el porcentaje de fuentes certificadas.
    - **Propiedad**: cada tipo de entidad requiere un propietario.El gráfico representa el porcentaje de activos propios.
    - **Descripciones**: cuando las entidades tienen descripciones, los agentes entienden para qué sirven.Este gráfico representa el porcentaje de nodos que tienen descripciones.
    - **Nodos conectados**: los nodos huérfanos confunden a los agentes, mientras que los nodos conectados les ayudan a comprender las relaciones entre nodos.El gráfico representa el porcentaje de nodos conectados.
5. **Acciones recomendadas**: una lista generada por IA de sugerencias propuestas por Tableau Agent para Knowledge a fin de mejorar el rendimiento de su gráfico de información.Haga clic en cualquiera de los botones para ver el problema que requiere su atención.

## Crear su primer gráfico de información

1. En la página de inicio de Tableau Knowledge, haga clic en Administrar gráficos.
2. En la parte superior de la página Gráfico de conocimiento, haga clic en \+ Crear gráfico.
3. El primer paso es seleccionar los libros de trabajo que desea incluir en el gráfico.Para incluir un libro de trabajo, haga clic en la pestaña Libros de trabajo.Los libros de trabajo disponibles aparecen en el widget.También puede buscar o filtrar los resultados en el widget.Para seleccionar un libro de trabajo, haga clic en la casilla de verificación.
4. El siguiente paso es seleccionar fuentes de datos publicadas para incluirlas en el gráfico.Para incluir una fuente, haga clic en la pestaña Fuentes de datos publicadas.Las fuentes de datos publicadas disponibles aparecen en el widget.También puede buscar o filtrar los resultados en el widget.Para seleccionar una fuente, haga clic en la casilla de verificación.
5. Cuando haya terminado de seleccionar, haga clic en Continuar.
6. En el campo Nombre del gráfico, asigne un nombre único al gráfico.
7. Agregue una descripción opcional.
8. Haga clic en Crear gráfico en la parte inferior de la página.
9. Actualice la página Gráficos de información.Aparece su nuevo gráfico de información.Espere hasta que esté listo.Cuando esté listo, proceda al siguiente paso: [Establecer el gráfico de información como predeterminado](#set-as-default).

## Establecer el gráfico de información como predeterminado

Como solo tiene un gráfico creado, establezca el gráfico como su gráfico de información predeterminado.Para obtener más información, consulte [Gráfico de información predeterminado](https://help.tableau.com/current/online/es-es/tableau_knowledge_about.htm#default-graph).

Si no establece un gráfico de información predeterminado, verá un mensaje de error.Para eliminarlo, establezca el gráfico de información como predeterminado.

Para establecer el gráfico de información como predeterminado:

1. En la página de inicio de Tableau Knowledge, haga clic en Administrar gráficos.
2. La página muestra una sección con el gráfico de información que ha creado.
3. En esa sección, haga clic en el menú Más (3 puntos verticales).
4. Seleccione Establecer como predeterminado.
5. Confirme que, en la página Administrar gráficos, la sección del gráfico de información muestra un icono Predeterminado.

## Navegar por su gráfico de información

Las vistas de gráfico y explorador le permiten navegar por el gráfico de información y también buscar un nodo específico o desglosar el gráfico y explorar nodos individuales.

**En la vista de gráfico**

Para buscar un nodo:

En la barra de búsqueda, escriba el nombre de un nodo.A medida que escribe, aparecen los resultados de la búsqueda.Haga clic en uno y vaya directamente al nodo.

Para acercar el zoom:

En la barra de navegación, haga clic en el icono +.

Para alejar el zoom:

En la barra de navegación, haga clic en el icono -.

Para desglosar:

Haga doble clic en un nodo.

**En la vista de explorador**

Para explorar el gráfico:

El gráfico se representa como un árbol vertical con cada nodo contraído.Para desglosar, expanda el nodo correspondiente.

Para buscar un nodo:

En la barra de búsqueda, escriba el nombre de un nodo.A medida que escribe, aparecen los resultados de la búsqueda.Haga clic en uno y vaya directamente al nodo.

## Añadir preferencias empresariales globales

Las preferencias empresariales globales se aplican a todo el gráfico de información.Añadir preferencias empresariales globales permite a los agentes:

- Comprender cómo se utilizan los datos en toda la organización
- Aclarar la terminología específica
- Alinear y explicar los principios con los que trabaja la empresa

Puede crear una preferencia empresarial mediante una única instrucción en lenguaje natural o bien cargar un archivo con sus preferencias empresariales.Para cada preferencia del archivo, Tableau Knowledge genera una preferencia empresarial.

Si utiliza un archivo, siga las siguientes directrices:

- Separe cada preferencia empresarial con una línea en blanco: una preferencia por párrafo.
- Guarde el archivo en cualquiera de los formatos admitidos: PDF, DOCX, TXT, MD o CSV.

Para añadir una preferencia empresarial global:

1. En Tableau Knowledge, haga clic en Administrar gráficos en el menú de navegación de la izquierda.
2. Haga clic en el botón Añadir +.
3. Seleccione Añadir preferencias empresariales.
4. Elija cómo desea proceder.Puede seleccionar Agregar preferencia para añadir una sola instrucción o seleccionar Cargar archivo para cargar un archivo de preferencias.
5. Si elige Agregar preferencia, complete los campos de la siguiente manera:
    
    1. Título: puede asignar un título a la preferencia empresarial para facilitar la identificación.
    2. Alcance: este campo no se puede cambiar.Debería ser Todas las entidades (global)
    3. Preferencia: añada instrucciones para el agente.Por ejemplo, “Al preguntar sobre los ingresos, sume siempre TOTAL\_AMOUNT”.
    
    Guarde sus preferencias.
6. Si eligió Cargar un documento:
    
    1. Arrastre y suelte un archivo en la ventana de carga o use el botón Examinar para localizar su archivo.
    2. Rellene los campos de la siguiente manera:
        
        1. Título: puede asignar un título a la preferencia empresarial para facilitar la identificación.
        2. Alcance: no lo cambie, debe decir Todas las entidades (global)
    
    Guarde sus preferencias.

## Conectar su gráfico de información al Protocolo de contexto de modelo (MCP) de Tableau

Conectar su gráfico de información al servidor MCP de Tableau permite que Tableau Agent y otros agentes consulten su gráfico de información.Para empezar a usar un servidor MCP de Tableau, lea la guía de [introducción](https://tableau.github.io/tableau-mcp/docs/getting-started).

## Más información

Cuando esté en la página de inicio, haga clic en el botón Iniciar recorrido, que abre un recorrido en pantalla por todos los elementos del menú y proporciona ayuda contextual para las páginas de Tableau Knowledge.

## Consulte también

- [Acerca de Tableau Knowledge](https://help.tableau.com/current/online/es-es/tableau_knowledge_about.htm)
- [Ayuda de Tableau Cloud](https://help.tableau.com/current/online/es-es/tableau-online-home.htm)
- [Tableau Cloud: Tableau MCP Server](https://tableau.github.io/tableau-mcp/docs/intro)
- [Ayuda de Salesforce: Tableau](https://help.salesforce.com/s/articleView?id=analytics.tableau.htm&type=5)