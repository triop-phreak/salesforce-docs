---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b9ebe57cdfb66cabf6dbd7f6ab25abc1bad3d12f7999472878c30cd784abace3
title: Usar Tableau Agent para Tableau Studio
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/public/desktop/tableau-studio-agent.md
canonical_url: https://help.tableau.com/current/public/desktop/es-es/tableau-studio-agent.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6509d2d042584468c465c00891fdbdfc54d092455cd00124b615e748cc9657d9
description: Tableau Agent es un asistente de creación con tecnología de IA integrado en Tableau Studio que le permite crear y refinar visualizaciones mediante una conversación natural
---
[Saltar al contenido principal](#main-content)

# Usar Tableau Agent para Tableau Studio

Tableau Agent es un asistente de creación con tecnología de IA integrado en Tableau Studio que le permite crear y refinar visualizaciones mediante una conversación natural.En lugar de configurar manualmente gráficos, campos calculados y hojas de trabajo desde cero, usted describe lo que quiere y Tableau Agent se encarga del resto, basándose en su fuente de datos conectada para sugerir, crear y aplicar cambios directamente en Tableau Studio.

## Requisitos generales

Asegúrese de cumplir los siguientes requisitos:

1. Descargue e instale la versión 2026.3.1 de Tableau Desktop y asegúrese de que su clave de producto esté aprovisionada para Tableau Studio.
2. Compruebe que tiene permisos de sitio de Creator o superiores.
3. Active Tableau Agent para su sitio.
4. Inicie sesión en un sitio de Tableau que tenga una licencia elegible:
    
    **Tableau Cloud**: requiere Tableau Cloud+, Tableau+ o un sitio de prueba de Tableau Cloud.Para obtener más información, consulte [Activar IA para Tableau en su sitio en la nube](https://help.tableau.com/current/online/es-es/setup_tabAI_site_setting.htm).
    
    **Tableau Server** (versión 2026.3 y posteriores): Requiere Tableau Server+.Si usa una puerta de enlace personalizada con autenticación OAuth, Tableau Agent para dashboards no está disponible.Para obtener más información, consulte [Activar la IA en su sitio de Tableau Server](https://help.tableau.com/current/server/es-es/sites_gai_server.htm).

**Nota**: Si no tiene Tableau+, Tableau Cloud+ o Tableau Server+, puede usar una prueba de un sitio nuevo de Tableau Cloud para explorar Tableau Studio.La prueba crea un nuevo sitio de Tableau Cloud independiente de cualquier sitio existente.Para empezar, [regístrese para una prueba](https://www.tableau.com/es-es/products/trial).Luego, inicie sesión en el sitio de prueba como administrador de sitio y active Tableau Agent.Para obtener más información, consulte [Activar la IA en Tableau con una prueba del sitio nuevo de Tableau Cloud.](https://help.tableau.com/current/online/es-es/setup_tabAI_site_setting.htm#turn-on-AI-in-Tableau-with-a-tableau-cloud-new-site-trial)  
  
Si es usuario de Tableau+, Tableau Cloud+ o Tableau Server+, no necesita una prueba.Descargue la última versión de Tableau Desktop e inicie sesión con sus credenciales.Los administradores de sitio deben activar la configuración del sitio de Tableau Agent para todos los usuarios.

## Configurar Tableau Agent

Cuando inicie Tableau Agent por primera vez, deberá aceptar el EULA de Anthropic y elegir un directorio de proyecto para almacenar los archivos de su proyecto.

### Invocar Tableau Agent

Puede abrir el agente de dos formas:

- Menú Extensiones: expanda el menú de extensiones y seleccione Tableau Agent.
- Icono de Tableau Agent: seleccione el icono del Agente en el lado derecho de la barra de herramientas en Tableau Studio.

### Aceptar el EULA de Anthropic

Acepte el EULA de Anthropic cuando se le solicite antes de usar Tableau Agent en Tableau Studio.

1. Inicie Tableau Studio.
2. Invoque Tableau Agent.
3. Revise y acepte el EULA de Anthropic para continuar.
4. Confirme si se requieren aprobaciones adicionales de administrador si su organización gestiona las directivas de forma centralizada.

### Cómo protege Tableau Agent sus datos

Tableau Agent protege sus datos e interacciones en función de si el sitio de Tableau al que está conectado se encuentra en Tableau Cloud o Tableau Server:

- **Tableau Cloud:** Tableau Agent funciona con la Capa de confianza de Einstein.A medida que interactúa con el agente, el LLM no almacena ni sus datos ni sus conversaciones, y nunca se utilizan datos del cliente para entrenar modelos globales.
- **Tableau Server**: Tableau Agent se conecta directamente al proveedor de LLM designado por su organización.Dado que estas solicitudes omiten la Capa de confianza de Einstein, la protección de PII, la retención de datos y la seguridad se rigen estrictamente por el acuerdo empresarial de su organización con el proveedor de LLM.

Si utiliza la configuración predeterminada de Tableau Agent sin conectar una organización de Salesforce personalizada, se conectará automáticamente a una organización de Salesforce compartida y segura.Esta configuración predeterminada tiene la Capa de confianza de Einstein y la IA generativa prehabilitadas, lo que garantiza una protección de datos inmediata y lista para usar.

Si está conectado a una organización de Salesforce configurada, la Capa de confianza de Einstein utiliza el enmascaramiento de datos basado en patrones para proteger la información de identificación personal (PII) antes de que se envíen las solicitudes al LLM.

La capa de confianza de Einstein es una arquitectura de IA segura integrada en la plataforma de Salesforce.Se trata de un conjunto de acuerdos, tecnología de seguridad y controles de privacidad y datos que se utilizan para proteger a su empresa mientras explora las soluciones basadas en la IA generativa.

Como capa adicional de seguridad, la Capa de confianza de Einstein garantiza que el LLM olvide tanto la solicitud como la respuesta inmediatamente después del procesamiento.

Para obtener más información, consulte [IA en Tableau y la confianza.](https://help.tableau.com/current/tableau/es-es/tableau_gai_einstein_trust.htm)

## Usar Tableau Agent para ayudar a visualizar sus datos

Con plantillas de gráficos integradas, habilidades de Tableau y una estrecha integración con la superficie de creación de Tableau, Tableau Agent está diseñado para acelerar el paso de los datos sin procesar a información significativa.

Con la ventana de Tableau Agent abierta, utilice lenguaje natural para crear visualizaciones, solucionar problemas de cálculos o generar ideas sobre la mejor manera de contar su historia.

Solicite el gráfico que desee, como un gráfico de barras, de líneas, de cascada o un diagrama de cajas.El agente elige una plantilla coincidente (verá “Plantilla coincidente” en el chat) y la vuelve a vincular a su fuente de datos y campos.No hay una galería de plantillas para explorar, ya que solo el agente puede usarlas.Studio también puede utilizar marcadores (archivos .tbm) de su carpeta Marcadores como plantillas.

Las habilidades de Tableau son instrucciones escritas para un tipo específico de tarea.Puede encontrarlas en la Biblioteca de habilidades.El agente utiliza una habilidad cuando procede, o puede invocar una usted mismo con /skill-name.

### Acceder a su historial de chat

Use el historial de chat para continuar el trabajo anterior en lugar de empezar desde cero con cada nueva sesión.

1. Abra Historial de chat en la esquina superior derecha de la ventana del Agente.
2. Busque chats anteriores por tema.
3. Inicie un nuevo chat cuando desee un contexto limpio.
4. Para evitar duplicar esfuerzos, reutilice las salidas y los recursos anteriores siempre que sea adecuado.

Tableau Agent puede recordar detalles entre chats, como sus preferencias y el contexto de su trabajo, y utiliza esos recuerdos para adaptar sus respuestas.No es posible ver ni gestionar las memorias en la ventana de Tableau Agent.El agente los escribe en una carpeta de Mi repositorio de Tableau: Mi repositorio de Tableau/Tableau Agent/.memories.

### Usar modos de agente

Tableau Studio admite diferentes formas de trabajar según la complejidad y la velocidad de la tarea.

#### Modo de plan

Utilice el modo de plan para tareas más largas, con una gran carga de razonamiento o un uso intensivo de tokens.

- Ideal para análisis de varios pasos y solicitudes de mayor ambigüedad.
- Fomenta el razonamiento deliberado del agente antes de la acción.
- Útil cuando espera una planificación y un refinamiento iterativos.

#### Modo de ejecución automática

Usar el modo de ejecución automática

- El agente se ejecuta con menos interrupciones para los flujos de rutina.
- Ideal cuando desea una ejecución de extremo a extremo más rápida.
- Se combina mejor con una configuración de proyecto de confianza y solicitudes claras.

### Usar habilidades

Las habilidades de Tableau Studio son flujos de trabajo reutilizables y capacidades seleccionadas diseñados para ayudar a Tableau Agent con tareas especializadas en Tableau Studio.En lugar de completar manualmente procesos repetitivos o complejos, como auditar la calidad de los datos, solucionar problemas de cálculos erróneos, revisar libros de trabajo o borrar hojas de trabajo duplicadas, puede describir sus objetivos en un lenguaje sencillo.A continuación, Tableau Agent identifica y aplica automáticamente la habilidad adecuada directamente en su flujo de trabajo de creación.

Hay dos categorías principales de habilidades: habilidades integradas y habilidades personalizadas.

#### Habilidades integradas

Tableau Studio viene instalado con muchas habilidades creadas por Tableau para que pueda empezar.Añadimos más habilidades integradas con frecuencia.

#### Habilidades personalizadas

Para ampliar Tableau Agent más allá de sus capacidades predeterminadas, puede crear su propia habilidad o buscar habilidades predefinidas en Tableau Exchange que se adapten a su trabajo específico.

### Editar un mensaje anterior

Edite un mensaje anterior para volver a un punto previo del chat y tomar una dirección diferente.Úselo cuando una ruta de solicitud se desvíe o desee comparar direcciones alternativas.

Editar un mensaje solo cambia la conversación.No deshace los cambios que el agente realizó en su libro de trabajo, por lo que las hojas de cálculo, los cálculos o el formato que haya creado permanecen como están.Para revertir los cambios del libro de trabajo, use Deshacer en Tableau.

1. En la ventana de Tableau Agent, sitúe el ratón sobre el mensaje que desea cambiar.
2. Seleccione el icono de edición (lápiz).
3. Actualice el mensaje y, a continuación, seleccione Enviar.Para descartar los cambios, seleccione Cancelar.

**Nota**: No puede editar el primer mensaje de un chat.Si necesita volver tan atrás, inicie un nuevo chat en su lugar.