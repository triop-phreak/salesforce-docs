---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 08a9181e4e90446608f1e43c74a666c8a09267e8b87c6b68bb45591a96d35346
title: Introducción a Tableau Studio
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/public/desktop/tableau-studio.md
canonical_url: https://help.tableau.com/current/public/desktop/es-es/tableau-studio.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e4335e91f3bf53ae435814c6c02faf29e909169b5893c84093f2480eba73cc9d
description: Tableau Studio lleva la potencia de Tableau Agent a la experiencia de Tableau Desktop que ya conoce y tanto le gusta
---
[Saltar al contenido principal](#main-content)

# Introducción a Tableau Studio

Tableau Studio lleva la potencia de Tableau Agent a la experiencia de Tableau Desktop que ya conoce y tanto le gusta.Diseñada para optimizar su experiencia de creación, esta guía presenta capacidades clave en toda la plataforma: navegar por la página de inicio rediseñada, conectarse sin problemas a sus fuentes de datos y aprovechar la asistencia de IA con Tableau Agent.También aprenderá a optimizar su espacio de trabajo visual con el modo Lienzo y a ampliar la funcionalidad con extensiones y paquetes de espacio de trabajo personalizados.

## Requisitos generales

Asegúrese de cumplir los siguientes requisitos:

1. Descargue e instale la versión 2026.3.1 de Tableau Desktop y asegúrese de que su clave de producto esté aprovisionada para Tableau Studio.
2. Compruebe que tiene permisos de sitio de Creator o superiores.
3. Active Tableau Agent para su sitio.
4. Inicie sesión en un sitio de Tableau que tenga una licencia elegible:
    
    - **Tableau Cloud**: requiere Tableau Cloud+, Tableau+ o una prueba de un nuevo sitio de Tableau Cloud.Para obtener más información, consulte [Activar IA para Tableau en su sitio en la nube](https://help.tableau.com/current/online/es-es/setup_tabAI_site_setting.htm).
    - **Tableau Server** (versión 2026.3 y posteriores): Requiere Tableau Server+.Si usa una puerta de enlace personalizada con autenticación OAuth, Tableau Agent para dashboards no está disponible.Para obtener más información, consulte [Activar la IA en su sitio de Tableau Server](https://help.tableau.com/current/server/es-es/sites_gai_server.htm).

**Nota**: Si no tiene Tableau+, Tableau Cloud+ o Tableau Server+, puede usar una prueba de un sitio nuevo de Tableau Cloud para explorar Tableau Studio.La prueba crea un nuevo sitio de Tableau Cloud independiente de cualquier sitio existente.Para empezar, [regístrese para una prueba](https://www.tableau.com/es-es/products/trial).Luego, inicie sesión en el sitio de prueba como administrador de sitio y active Tableau Agent.Para obtener más información, consulte [Activar la IA en Tableau con una prueba del sitio nuevo de Tableau Cloud.](https://help.tableau.com/current/online/es-es/setup_tabAI_site_setting.htm#turn-on-AI-in-Tableau-with-a-tableau-cloud-new-site-trial)  
Si es usuario de Tableau+, Tableau Cloud+ o Tableau Server+, no necesita una prueba.Descargue la última versión de Tableau Desktop e inicie sesión con sus credenciales.Los administradores de sitio deben activar la configuración del sitio de Tableau Agent para todos los usuarios.

## Página de inicio

Al abrir Tableau Studio, lo primero que ve es la nueva página de inicio.Es un diseño renovado y visualmente actualizado que agiliza los primeros pasos y se articula en torno al campo Tableau Agent.

La página de inicio refleja el enfoque de Tableau centrado en el chat para la creación.El objetivo es una nueva experiencia de creación que no omita ninguna funcionalidad y permita a los usuarios experimentados acceder directamente a la interfaz completa de Tableau que ya conocen.

A partir de ahí, puede usar lenguaje natural para trabajar con sus datos a través de Tableau Agent.El agente se basa en su fuente de datos conectada para sugerir, crear y aplicar cambios directamente en Tableau Studio.

### Conectarse a los datos

Cuando selecciona Conectar en Tableau Studio, el nuevo menú Conectar ofrece un diseño renovado y simplificado que agiliza el acceso a sus datos.En lugar de una larga lista de tipos de archivo y servidores, puede elegir entre cuatro opciones claras: Fuentes de datos publicadas, Archivos, Conectores y Fuentes de datos guardadas.Cada opción incluye un icono y una breve descripción para que pueda ver qué hace antes de seleccionarla.

El menú Conectar refleja el mismo objetivo que el resto de la nueva experiencia: una nueva forma de empezar que no deja atrás ninguna capacidad.Los tipos de archivo y las bases de datos que solía encontrar en el panel Conectar siguen estando disponibles.Ahora puede acceder a ellos a través de Archivos y conectores, donde puede buscar en la lista completa de fuentes.

Desde allí, puede conectarse a datos publicados en su servidor, abrir un archivo en su equipo, conectarse a un servidor o a una base de datos en la nube, o volver a conectarse a una fuente de datos que haya guardado.Una vez que esté conectado, Tableau Agent puede trabajar con su fuente de datos de inmediato.

## Tableau Agent

Tableau Agent es un asistente de creación con tecnología de IA integrado en Tableau Studio que le permite crear y refinar visualizaciones mediante una conversación natural.En lugar de configurar manualmente gráficos, campos calculados y hojas de trabajo desde cero, usted describe lo que quiere y Tableau Agent se encarga del resto, basándose en su fuente de datos conectada para sugerir, crear y aplicar cambios directamente en Tableau Studio.

### Usar habilidades de Studio

Las habilidades de Tableau Studio son capacidades seleccionadas y flujos de trabajo de análisis reutilizables que expanden la funcionalidad de Tableau Agent al tiempo que conservan los controles de creación principales, incluidos el espacio de trabajo principal, la interfaz de chat y los comandos de barra diagonal.Proporcionan orientación paso a paso para tareas especializadas, como auditar la calidad de los datos, solucionar problemas de cálculos o revisar libros de trabajo, sin necesidad de abrirlos o ejecutarlos manualmente.

Aunque son similares a la asistencia general de los agentes, las habilidades de Tableau difieren en los siguientes aspectos:

- **Fiabilidad de ejecución:** la asistencia general se basa en un amplio conocimiento del modelo y una redacción abierta, mientras que las habilidades instaladas siguen flujos de trabajo paso a paso probados y adaptados a tareas específicas.
- **Mecanismo de activación**: las solicitudes generales requieren explicaciones descriptivas, mientras que las habilidades se activan automáticamente mediante frases de activación breves o comandos de barra.
- **Alcance de origen**: las habilidades integradas vienen preinstaladas con Tableau Studio, mientras que las habilidades personalizadas se pueden crear o descargar desde Tableau Exchange para adaptarse a flujos de trabajo especializados.

Para obtener más información sobre las habilidades, consulte [Añadir habilidades de Tableau Studio.](https://help.tableau.com/current/pro/desktop/es-es/tableau-studio-agent-skills.htm)

### Extensiones programadas con vibe coding

Con el vibe coding, crear una extensión de Tableau ya no requiere conocimientos de desarrollador.Puede construir extensiones fácilmente con solo describir sus requisitos en un lenguaje sencillo.

Tableau Agent gestiona el scaffolding, la lectura, la aplicación de parches, la validación y la publicación de extensiones, incluso en espacios personales.Al seleccionar automáticamente la superficie y el modo de alojamiento adecuados, sus capacidades de creación admiten extensiones de visualización, dashboard y espacio de trabajo.

## Modo Lienzo

El modo Lienzo amplía su espacio de trabajo visual al tiempo que conserva los controles de creación principales, incluida la barra de herramientas principal (deshacer/rehacer, presentación, enfoque, Mostrarme y controles de Tableau Agent), la pestaña de la fuente de datos y la barra de estado inferior.Oculta la pestaña Datos, los estantes de filas y columnas y las tarjetas de marcas, filtros y páginas.

Aunque es similar al modo de presentación, el modo lienzo difiere en los siguientes aspectos:

- **Persistencia del estado:** La configuración del modo de presentación se guarda en el archivo .twb y se restaura al volver a abrirlo.El estado del modo Lienzo no se guarda, por lo que se restablece al volver a abrir el libro de trabajo.
- Visibilidad de la barra de herramientas principal: La barra de herramientas principal permanece visible en el modo Lienzo, mientras que el modo de presentación la oculta.

- **Pestaña de fuente de datos y barra de estado:** El modo Lienzo mantiene ambas accesibles, mientras que el modo de presentación las oculta.

## Extensiones del espacio de trabajo

Las extensiones de espacio de trabajo son un tipo de extensión de Tableau que se ejecuta en el nivel de espacio de trabajo, por lo que no está vinculada a un solo libro de trabajo.Añaden aplicaciones de panel lateral personalizadas a Tableau Studio.Se cargan localmente desde el directorio Mi repositorio de Tableau.

1. Para añadir una extensión de espacio de trabajo, descargue el archivo .trex de la extensión y colóquelo en su repositorio de Tableau.
2. En Tableau Studio, seleccione Extensiones y, a continuación, Agregar extensión de espacio de trabajo.
3. En el cuadro de diálogo que aparece, navegue hasta su repositorio de Tableau y seleccione la extensión que desea cargar.

Nota: Las extensiones de espacio de trabajo no se pueden empaquetar en un .twbx.Si llega uno en un paquete importado, use Importar paquete.

Para obtener más información sobre las extensiones de espacio de trabajo, consulte [Usar extensiones de espacio de trabajo](https://help.tableau.com/current/pro/desktop/es-es/tableau-studio-workspace-extensions.htm).

## Paquetes

Los paquetes le permiten agrupar contenido web junto con extensiones, como extensiones de espacio de trabajo, visualización y dashboard, directamente dentro de un archivo .twbx para simplificar el uso compartido.

Para personalizar paquetes, puede editarlos con Tableau Agent o desempaquetar los archivos de origen para modificarlos en un IDE.

El acceso y la distribución se gestionan mediante permisos: los permisos estándar del libro de trabajo rigen el uso, la publicación requiere derechos de publicación y los administradores de sitio controlan la disponibilidad general, el comportamiento de las ventanas emergentes y las fuentes de descarga.

Los administradores pueden habilitar paquetes en un sitio accediendo a Configuración y seleccionando Paquetes.

## Otros artículos de esta sección