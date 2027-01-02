---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c7e8a390150c59df64acc3f81bed40b97de62168fb0d396f25bace683126ac3d
title: Activar IA en Tableau para su sitio
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server-linux/sites_gai_server.md
canonical_url: https://help.tableau.com/current/server-linux/es-es/sites_gai_server.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 85572400d546c613e71c50abe94a5fafccc6c083bb374122009bd77b7eb29b1e
description: Turn on AI in Tableau for your Tableau Server site.
products:
  - Tableau Server
---
[Saltar al contenido principal](#main-content)

# Activar la IA en su sitio de Tableau Server

_Compatible con Tableau Server versión 2025.3 y posteriores._

**Nota**: No se requiere capacidad adicional para entornos basados en núcleos cuando se utiliza Tableau Agent en Tableau Server.

Para obtener información sobre cómo configurar su sitio de Tableau Cloud para usar Tableau Agent, consulte [Activar IA en Tableau para su sitio de Tableau Cloud](https://help.tableau.com/current/online/es-es/setup_tabAI_site_setting.htm).

Como administrador de Tableau Server, puede configurar las capacidades de IA generativa para su sitio.Habilitar IA en Tableau permite a los usuarios interactuar con Tableau Agent en creación web, Tableau Prep y Dashboards (versión 2026.3 y posteriores) para simplificar el análisis de datos, crear cálculos y obtener información sobre su dashboard, obtener información y hacer preguntas sobre sus datos.

A partir de la versión 2025.3, Tableau Server admite la conexión directa a modelos de IA y, a partir de la versión 2026.3, también puede enrutar solicitudes a través de una puerta de enlace personalizada (Beta).

Para obtener más información sobre cómo usar Tableau Agent, consulte los siguientes recursos:

- [Crear vistas y explorar datos con Tableau Agent](https://help.tableau.com/current/pro/desktop/es-es/desktop_einstein.htm)
- [Crear flujos de Tableau Prep con Tableau Agent](https://help.tableau.com/current/prep/es-es/prep_einstein.htm)
- [Tableau Agent para dashboards (Beta)](https://help.tableau.com/current/pro/desktop/es-es/dashboard_narratives_overview.htm)

## Consideraciones

IA en Tableau en Tableau Server depende de conectarse y usar su propio proveedor de LLM.Al configurar IA en Tableau para Tableau Server, tenga en cuenta lo siguiente:

### PII y seguridad de datos

A diferencia de Tableau Cloud, en Tableau Server, la IA en Tableau se conecta directamente desde su implementación de Tableau Server al proveedor de LLM seleccionado o a través de una puerta de enlace personalizada (versión 2026.3 y posteriores).Sus solicitudes no utilizan la Capa de confianza de Einstein y sus funciones de gobernanza de datos asociadas, incluido el enmascaramiento de PII integrado.Tableau envía su pregunta de usuario y una pequeña muestra aleatoria de valores por campo a su cuenta del proveedor de LLM.Para obtener más información, consulte [IA en Tableau y confianza](https://help.tableau.com/current/tableau/es-es/tableau_gai_einstein_trust.htm).

### Facturación

Cuando se conecte a Tableau Agent en Tableau Server, utilizará su propia instancia de proveedor de LLM.Debido a que sus datos fluyen a través de esta conexión dedicada, sus solicitudes no pasan por Capa de confianza de Einstein ni incurren en ninguna facturación asociada.Su uso se facturará directamente, según su acuerdo de proveedor de LLM específico.

### Cumplimiento empresarial

En lugar de conectarse directamente a su proveedor de LLM, a partir de la versión 2026.3 de Tableau Server, puede configurar una puerta de enlace personalizada (Beta).Esto le permite enrutar el tráfico de IA al modelo de su elección y aplicar políticas como el registro personalizado, la limitación de velocidad y las políticas de red de confianza cero.

Para admitir el seguimiento y la auditoría del uso, Tableau envía la identidad del usuario solicitante a su puerta de enlace como encabezados HTTP personalizados en cada `/chat/completions` y `/embeddings` para que pueda medir el uso y la población de usuarios activos directamente a partir de lo que recibe la puerta de enlace, sin depender de los registros de Tableau Server.

**Nota**: La identidad se incluye en los encabezados de la solicitud, no en el cuerpo.En esta versión beta, el cuerpo de la solicitud utiliza una especificación de API personalizada, que no tiene campo de usuario.Agregue sus registros en los encabezados, no en la carga útil.

Para Beta, deberá agregar una puerta de enlace intermedia que cumpla con la especificación de la API Beta para que su puerta de enlace de LLM pueda consumir solicitudes de Tableau Agent.Para obtener más información, consulte [https://github.com/tableau/rest-api-samples/tree/master/llm-open-connector-beta](https://github.com/tableau/rest-api-samples/tree/master/llm-open-connector-beta).

Tableau incluye los siguientes encabezados de solicitud de identidad de usuario:

<table style="width: 100%;" class="simple-table"><colgroup><col><col></colgroup><tbody><tr><td><b>Encabezado de solicitud</b></td><td><b>Descripción</b></td></tr><tr><td><code>Tableau-User</code></td><td>El nombre visible del usuario</td></tr><tr><td><code>Tableau-UserEmail</code></td><td>El correo electrónico del usuario</td></tr><tr><td>T<code>ableau-SiteName</code></td><td>El nombre del sitio de Tableau</td></tr><tr><td><code>Tableau-LLMModel</code></td><td>El modelo que se invoca</td></tr></tbody></table>

**Búsqueda de mejor esfuerzo**: el seguimiento requiere una búsqueda correcta.Por ejemplo, `Tableau-UserEmail` es una búsqueda de mejor esfuerzo.Si este encabezado no está presente y se omite según la configuración de su servidor, la búsqueda falla pero la solicitud aún se realiza correctamente.Para obtener un seguimiento preciso, cree sus estadísticas de uso/usuario activo utilizando un encabezado que esté siempre presente, como `Tableau-User`.

## Requisitos previos para habilitar la IA en Tableau Server

Para configurar y activar Tableau Agent para Tableau Server, necesitará lo siguiente:

- Rol en el sitio Administrador de Tableau Server.La configuración del sitio de IA en Tableau es específica del sitio y, cuando está activada, permite que todos los usuarios con acceso a ese sitio utilicen la función de IA.
- Cuenta de proveedor de LLM activa o extremo de puerta de enlace personalizada.Según nuestro método de autenticación, una implementación activa con claves API, URL de extremo o credenciales de OAuth
- Su clave API.Lo necesitará para conectar Tableau Server a su proveedor de LLM de OpenAI, Azure OpenAI o su puerta de enlace personalizada cuando use el modo de autenticación de clave API.Recomendamos seguir las prácticas recomendadas de seguridad estándar y rotar la clave de API de forma regular.
- Si usa Azure OpenAI, un modelo de chat/finalización e inserciones implementado en Azure.
- Los modelos de LLM que quiere que Tableau Agent use para completar tareas como comprender las solicitudes de los usuarios y devolver resultados relevantes.A partir de la versión 2026.3, si utiliza una conexión directa de OpenAI, puede aceptar los valores predeterminados sugeridos.También puede seleccionar sus propios modelos.Si usa Azure OpenAI o una conexión de puerta de enlace personalizada, deberá seleccionar sus modelos.
    
    Tableau recomienda los siguientes modelos para obtener los mejores resultados:
    
    - Comprender las solicitudes de los usuarios (modelo de tareas pequeñas/rápidas): gpt-4o-mini o posterior
    - Realizar tareas analíticas (razonamiento complejo o modelo grande): gpt-4o o posterior o Claude Sonnet 4.6 o posterior
    - Contexto de datos de proceso (modelo de inserción): text-embedding-3-small o un modelo de inserción pequeño similar compatible con su proveedor de LLM.
- Si utiliza un proxy de reenvío con Tableau Server, debe configurarlo para la comunicación con el LLM.Para obtener más información, consulte [Configurar un proxy de reenvío](#configure_fwd_proxy) a continuación.

## Conexiones compatibles

<table style="width: 100%;"><colgroup><col><col><col></colgroup><tbody><tr><td><b>Tipo de conexión</b></td><td><b>Host/proveedor admitido</b></td><td><b>Modos de autenticación compatibles</b></td></tr><tr><td><b>OpenAI</b></td><td>API de OpenAI</td><td>Clave de API</td></tr><tr><td><b>Azure OpenAI</b> (Tableau Server versión 2026.2 y posteriores)</td><td>Microsoft Azure OpenAI Service</td><td>Clave de API</td></tr><tr><td><b>Puerta de enlace personalizada (beta)</b> (Tableau Server versión 2026.3 y posteriores)</td><td>Cualquier modelo</td><td>Sin autenticación, clave de API, OAuth</td></tr></tbody></table>

## Funcionalidades disponibles

Las siguientes funcionalidades de IA en Tableau están disponibles en Tableau Server:

- Creación web de Tableau: crear visualizaciones o completar tareas mediante una interfaz de usuario conversacional: para permitir a los usuarios explorar datos, crear visualizaciones y cálculos, así como descubrir información con la ayuda de Tableau Agent en la creación web de Tableau Server y en Tableau Desktop (versión 2025.3 y posteriores).Para obtener más información sobre Tableau Agent, consulte [Explorar los datos con Tableau Agent](https://help.tableau.com/current/online/es-es/web_author_einstein.htm).
- Tableau Agent para dashboards (Beta): Requiere Tableau Server+.No disponible si usa una puerta de enlace personalizada con autenticación OAuth.Debe participar en la beta para habilitar esta funcionalidad.Permita que los consumidores y autores de dashboards obtengan rápidamente una descripción general de su dashboard o información sobre las visualizaciones en su dashboard.También pueden hacer preguntas sobre sus datos mediante Preguntas y respuestas del dashboard.Como autor del dashboard, puede activar o desactivar cada capacidad en el nivel del dashboard.También puede configurar Información del dashboard para incluir o excluir ciertas hojas de trabajo, o centrarse solo en ciertos tipos de información.Para obtener más información, consulte [Tableau Agent para dashboards (beta)](https://help.tableau.com/current/pro/desktop/es-es/dashboard_narratives_overview.htm).
    
    **Nota**: Tableau Agent para dashboards requiere que los usuarios tengan la capacidad de permisos Acceso de IA y Consulta de datos completos en todos los libros de trabajo en los que quieran usar Tableau Agent.El permiso Consulta de datos completos garantiza que Tableau Agent tenga acceso a los datos subyacentes necesarios para funcionar.Para obtener más información, consulte [Permisos](https://help.tableau.com/current/online/es-es/permissions.htm#DashboardAgent).
- Tableau Agent en Tableau Prep puede recomendar pasos para limpiar y transformar sus datos: permita a los usuarios limpiar sus datos, crear campos calculados y crear flujos con la ayuda de Tableau Agent.Esta funcionalidad está disponible en la creación web de Tableau Prep en Tableau Server y en Tableau Prep Builder (versión 2025.3 y posteriores).Para obtener más información sobre Tableau Agent en Tableau Prep, consulte [Crear flujos de Tableau Prep con Tableau Agent](https://help.tableau.com/current/prep/es-es/prep_einstein.htm).

## Configurar IA en Tableau

Los pasos para configurar IA en Tableau y la información que debe introducir difieren según el proveedor de LLM que seleccione.Se admite la configuración de un proveedor de LLM diferente por sitio.

### Paso 1: Conectarse a su proveedor de LLM o puerta de enlace personalizada

1. Inicie sesión en Tableau Server como administrador del servidor.
2. En el sitio donde desea habilitar las funcionalidades de IA generativa, haga clic en Configuración.
3. En IA en Tableau, haga clic en Conectar.
    
    ![La configuración del sitio de Tableau Server para conectarse a un proveedor de LLM.](/tableau/current/es-es/server-linux/es-es/Img/tab_gai_server_connect_264.png)
4. En Conectarse al LLM, seleccione su proveedor en el menú desplegable Proveedor de LLM.
    
    ![El cuadro de diálogo Conectarse a LLM en Tableau Server que muestra las opciones del proveedor de modelos LLM.](/tableau/current/es-es/server-linux/es-es/Img/tab_gai_server_connect_dropdown_264.png)
5. De acuerdo con su selección, haga lo siguiente:
    
    - OpenAI: introduzca su Clave de API.
    - Azure OpenAI: introduzca su Clave de API y Nombre del recurso.
        
        **Nota**: Puede encontrar el nombre del recurso en el portal de Azure OpenAI, en la URL del extremo de Azure OpenAI.Por ejemplo, si su URL es “https://acme-jsmith.openai.azure.com/”, su nombre de recurso es “acme-jsmith”.Para obtener ayuda con la solución de problemas, consulte [Solucionar problemas de la integración de Azure OpenAI](#Troubleshoot).
    - Puerta de enlace personalizada (beta): acepte el descargo de responsabilidad para participar en la versión beta.
        
        - Escriba la URL de puerta de enlace personalizada (por ejemplo: https://puertaenlace.ejemplo.com/v1).
            
            **Nota**: Asegúrese de utilizar la versión correcta para la URL de su puerta de enlace personalizada.
        - Seleccione el modo de autenticación:
            
            - Sin autenticación: seleccione esta opción cuando la puerta de enlace esté protegida mediante reglas de red internas (p. ej., lista de admisión de IP o perímetro de VPC/VPN).
            - Clave de API: escriba el token/clave requerido por su puerta de enlace de API interna.
            - OAuth: proporcione los detalles del cliente OAuth requeridos:
                
                - ID de cliente y secreto de cliente: credenciales de aplicación generadas por su proveedor de identidad.
                - URL de redirección: el extremo de devolución de llamada requerido por Tableau Server.Introduzca una URL válida que acabe en `/auth/add_oauth_token` (ejemplo: `https://<your-server-name>/auth/add_oauth_token`).Si usa HTTP en lugar de HTTPS, el nombre de dominio debe ser `localhost`.
                - Archivo de configuración de OAuth: cargue un archivo de configuración XML personalizado configurado para su IdP.Para obtener más información, consulte [elementos XML](https://tableau.github.io/connector-plugin-sdk/docs/oauth#xml-elements) en el SDK del conector de Tableau.
6. Haga clic en Conectar.

### Paso 2: Establecer configuración del modelo

Si usa OpenAI, seleccione los modelos recomendados (seleccionados de forma predeterminada) y haga clic en Aplicar.Tableau recomienda estos modelos para obtener un rendimiento óptimo.Los modelos se actualizan automáticamente cada vez que Tableau cambia el modelo recomendado.

Si usa Azure OpenAI o una puerta de enlace personalizada, deberá seleccionar sus modelos.Para Azure OpenAI, los modelos que seleccione primero deben implementarse y nombrarse.Cualquiera que sea el nombre que utilice para el modelo implementado, es el mismo nombre que escribirá en los campos del modelo.Luego puede escribir ese nombre en el campo.

Los modelos seleccionados manualmente también deben ser mantenidos por usted, y la configuración se debe actualizar cuando los modelos ya no sean compatibles para evitar que los usuarios pierdan el acceso a Tableau Agent.

1. Haga clic en Editar modelos.
2. En Configuración del modelo, seleccione o escriba los ID de modelo específicos proporcionados por su host o puerta de enlace de LLM:
    
    - Comprender las solicitudes de los usuarios: seleccione o escriba el identificador de modelo pequeño (por ejemplo, gpt-4o-mini o posterior).
    - Crear visualizaciones, campos calculados y crear flujos: seleccione o escriba el identificador del modelo de razonamiento principal (por ejemplo, gpt-4o o claude Sonnet 4.6).
    - Contexto de datos de proceso: seleccione o escriba el identificador del modelo de inserción (por ejemplo, text-embedding-3-small).
        
        ![Cuadro de diálogo de configuración del modelo para Tableau Server.](/tableau/current/es-es/server-linux/es-es/Img/tab_gai_server_models_264.png)
3. Haga clic en Aplicar.

### Paso 3: Activar las funcionalidades de IA para los usuarios

**Nota**: Tableau Agent para dashboards requiere Tableau Server versión 2026.3 o posterior, Tableau Server+ y no está disponible si se utiliza una puerta de enlace personalizada con autenticación OAuth.

1. En Configuración de IA por funcionalidad, haga clic en Activar para cada funcionalidad que desee que esté disponible para los usuarios en este sitio (Tableau Agent para creación web, Tableau Agent en Tableau Prep, Tableau Agent para Dashboards (Beta)).
2. Haga clic en Guardar en la parte superior de la página Ajustes.
    
    ![Configuración del sitio de IA en Tableau para Tableau Server.](/tableau/current/es-es/server-linux/es-es/Img/tab_gai_server_AI_site_setting_264.png)

## Experiencia de autenticación del usuario final (puertas de enlace OAuth)

Cuando se configura una puerta de enlace personalizada mediante OAuth, se pedirá a los usuarios finales que accedan a Tableau Agent que inicien sesión en la puerta de enlace de LLM y permitan el acceso a Tableau Agent.

1. Al abrir Tableau Agent en un libro de trabajo o en una sesión de creación, después de escribir una pregunta, el panel del agente mostrará Iniciar sesión a la puerta de enlace de LLM.
2. Al hacer clic en Iniciar sesión se abre la pantalla de inicio de sesión del proveedor de identidad/OAuth de su organización en una ventana del navegador independiente.
3. Una vez autenticado, se redirige al usuario a Tableau y puede interactuar con Tableau Agent.

## Configurar un proxy de reenvío

Si Tableau está configurado para usar un proxy de reenvío para conectarse a Internet, entonces puede configurar Tableau Server para usar la configuración del puerto y el host del proxy para comunicarse con el LLM.

Use el comando [tsm configuration set](https://help.tableau.com/current/server/es-es/cli_configuration_tsm.htm#TSMSet) para realizar los cambios.

- Para los hosts de proxy HTTPS, utilice los siguientes pares clave-valor:
    
    `-k tomcat.https.proxyHost -v host.domain`
    
    `-k tomcat.https.proxyPort -v port_number`
    
    Por ejemplo, si su servidor proxy está en https://proxy.example.lan:8443, luego ejecute los siguientes comandos:
    
    `tsm configuration set -k tomcat.https.proxyHost -v proxy.example.lan`
    
    `tsm configuration set -k tomcat.https.proxyPort -v 8443`
    
    `tsm pending-changes apply`
    
    que reiniciará Tableau Server.Tenga esto en cuenta al configurar el entorno de producción.
- Para los hosts de proxy HTTP, utilice los siguientes pares clave-valor:
    
    `-k tomcat.http.proxyHost -v host.domain`
    
    `-k tomcat.http.proxyPort -v port_number`
    
    Una vez que haya configurado estas claves, ejecute
    
    `tsm pending-changes apply`
    
    que reiniciará Tableau Server.Tenga esto en cuenta al configurar el entorno de producción.

## Solucionar problemas de la integración de Azure OpenAI

Si encuentra errores al configurar o conectarse a Azure OpenAI para Tableau Agent, siga los siguientes pasos para probar el acceso a la red, verificar los nombres de implementación y resolver los códigos de error comunes de la API.

### Verificar la conectividad de red y el acceso a la API

Ejecute comandos curl directamente desde un terminal o el símbolo del sistema en el equipo host de Tableau Server para verificar que las directivas de seguridad de red, los proxies y los certificados permitan la comunicación saliente a Azure.

#### Probar el descubrimiento de modelos

Use el siguiente comando curl para verificar que Tableau Server pueda llegar al extremo de su recurso de Azure y enumerar modelos:

**Nota**: Puede encontrar el nombre del recurso en el portal de Azure OpenAI, en la URL del extremo de Azure OpenAI.Por ejemplo, si su URL es “https://acme-jsmith.openai.azure.com/”, su nombre de recurso es “acme-jsmith”.

**Windows**

Comando de PowerShell:

$env:RESOURCE\_NAME ="<RESOURCE\_NAME>"
$env:API\_KEY ="<YOUR\_API\_KEY>"

curl.exe -sS -i "https://$env:RESOURCE\_NAME.openai.azure.com/openai/v1/models"\`
-H "api-key: $env:API\_KEY" 

**MacOS**

curl -sS -i
"https://<RESOURCE\_NAME>.openai.azure.com/openai/v1/models" \\
	-H "api-key: <YOUR\_API\_KEY>"

#### Probar las finalizaciones de chat (inferencia)

Utilice el siguiente comando curl para verificar que su implementación específica pueda generar respuestas:

**Windows**

Comando de PowerShell:

$env:RESOURCE\_NAME ="<RESOURCE\_NAME>"
$env:API\_KEY ="<YOUR\_API\_KEY>"
$env:DEPLOYMENT\_NAME ="<DEPLOYMENT\_NAME>

curl.exe -sS -i -X POST
"https://$env:RESOURCE\_NAME.openai.azure.com/openai/v1/chat/completions" \`
-H "Content-Type: application/json" \`
-H "api-key: $env:API\_KEY"	\`		
--% -d "{\\"model\\": \\"%DEPLOYMENT\_NAME%\\", \\"messages\\": \[{\\"role\\": \\"user\\", \\"content\\": \\"Test connection\\"}\], \\"max\_completion\_tokens\\": 100}"

**MacOS**

curl -sS -i -X POST
"https://<RESOURCE\_NAME>.openai.azure.com/openai/v1/chat/completions" \\
	-H "Content-Type: application/json" \\
	-H "api-key: <YOUR\_API\_KEY>" \\
	-d '{
		"model": "<DEPLOYMENT\_NAME>",
		"messages: \[
		  {"role": "user", "content": "Test connection"}
		\],
		"max\_completion\_tokens": 100
	  }'

### Confirmar el nombre de la implementación frente al nombre del modelo base

Un error de configuración común es escribir el nombre del modelo base (por ejemplo, gpt-4o) en la configuración del sitio de Tableau en lugar del nombre de la implementación personalizada de Azure (por ejemplo, tableau-gpt-4o).

- **Nombre del modelo base**: el modelo LLM subyacente proporcionado por OpenAI (p. ej., gpt-4o, text-embedding-3-large).
- **Nombre de la implementación de Azure**: el alias personalizado asignado al modelo al crearlo en Azure OpenAI Studio o Azure AI Foundry.

> [!IMPORTANT]
> 
> **Importante**: Escriba siempre el nombre exacto de la implementación en la configuración del sitio de Tableau tanto para los modelos de chat como para los de incrustación.Compruebe que la versión del modelo asignada a la implementación sea compatible con Tableau Server.

### Códigos de error y resoluciones comunes

Encuentre soluciones a errores comunes.

- **HTTP 500 / UNKNOWN\_ERROR**: Error al recuperar los modelos
    
    - **Causa probable**: problema de acceso a la red, extremo mal configurado o bloqueo de certificado en el equipo host.
    - **Acción**: ejecute el comando curl descrito en la sección [Probar el descubrimiento de modelos](#Test_model_discovery) desde el host de Tableau Server.Verifique la configuración del proxy/firewall e inspeccione la salida de tsm y los registros del backend del servidor.
        
        **Recursos adicionales**:
        
        - [tsm security](https://help.tableau.com/current/server/es-es/cli_security_tsm.htm)
        - [Tableau Server Content Exploration Service](https://help.tableau.com/current/server/es-es/server_process_content-exploration.htm)
- **HTTP 404**: DeploymentNotFound
    
    - **Causa probable**: el nombre de la implementación proporcionado en la configuración no existe en su recurso de Azure.
    - **Acción**: compruebe que está usando el nombre de implementación de Azure personalizado (por ejemplo: tableau-gpt-4o) en lugar del nombre del modelo base (por ejemplo: gpt-4o).
- **HTTP 401 / 403**: Unauthorized / Forbidden
    
    - **Causa probable**: la clave de API no es válida o faltan los permisos del rol RBAC de Azure.
    - **Acción**: Compruebe la clave de API en la Configuración del sitio de Tableau Server.Asegúrese de que la clave o la identidad administrada tenga permisos activos para el recurso de Azure OpenAI.