---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b978f1412e50ec7e6d640c5c11ebd9ceb9787d7a5187a5d1164d9428f33d13b7
title: Configurar aplicaciones conectadas con confianza de OAuth 2.0
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server-linux/connected_apps_eas.md
canonical_url: https://help.tableau.com/current/server-linux/es-es/connected_apps_eas.htm
source_site: help.tableau.com
content_type: documentation
content_hash: dab80f41841cc529415bf0b547c21c5ce1c7c9a49b538c63b860f502951dc025
description: Configure connected apps with OAuth 2.0 trust by registering an external authorization server.
---
[Saltar al contenido principal](#main-content)

# Configurar aplicaciones conectadas con confianza de OAuth 2.0

Como administrador de Tableau Server, puede registrar uno o más servidores de autorización externos (EAS) para establecer una relación de confianza entre Tableau Server y el EAS usando el protocolo estándar OAuth 2.0.

**Importante:**

- Algunos de los procedimientos de este tema requieren configuración con software y servicios de terceros. Hemos hecho todo lo posible por verificar los procedimientos para habilitar la funcionalidad EAS en Tableau Server. Sin embargo, el software y los servicios de terceros pueden cambiar o su organización puede ser diferente. Si tiene problemas, consulte la documentación de terceros para obtener detalles de configuración autorizados y asistencia.
- Para habilitar la integración a través de EAS, Tableau Server debe estar configurado para usar SSL para el tráfico HTTP.
- Para que el token de sesión sea válido, los relojes de la aplicación externa y el servidor que aloja la aplicación externa deben configurarse en hora universal coordinada (UTC). Si alguno de los relojes usa un estándar diferente, no se confiará en la aplicación conectada.

## Funcionamiento de las aplicaciones conectadas de Tableau con la confianza de OAuth 2.0

La relación de confianza entre su sitio de Tableau Server y la aplicación externa se establece y verifica a través de un token de autenticación en el estándar JSON Web Token (JWT).

Cuando se carga contenido de Tableau insertado en su aplicación externa, se utiliza un flujo de OAuth de código de autorización. Cuando los usuarios inicien sesión correctamente en el IdP, iniciarán sesión automáticamente en Tableau Server. Siga los pasos que se describen a continuación para registrar su EAS con Tableau Server

### Componentes clave de una aplicación conectada

Los siguientes componentes del sistema conectado funcionan junto con el JWT en su aplicación externa para autenticar a los usuarios y mostrar contenido insertado.

- **Servidor de autorización externo (EAS):** el servidor, normalmente su IdP, que funciona como interfaz entre el usuario y la aplicación externa. El servidor autentica y autoriza el acceso del usuario al contenido protegido de Tableau.
- **URL del emisor:** la URL que identifica de forma única la instancia EAS.

### Flujo de trabajo de la aplicación conectada

#### Integración de flujos de trabajo

El siguiente diagrama ilustra cómo funciona la autenticación entre el servidor de autorización externa (EAS), la aplicación externa (servidor web y página web) y la aplicación conectada de Tableau.

![](/tableau/current/es-es/server-linux/es-es/Img/connectedapp_how_EAS.png)

1. **El usuario visita la página web:** cuando un usuario visita el contenido insertado en una página web, la página web envía una petición GET a la aplicación externa.
2. **La aplicación externa redirige la solicitud a EAS:** la aplicación externa responde con una página web que redirecciona al servidor de autorización externo (EAS).
3. **El usuario se autentica con EAS:** el usuario se autentica y autoriza con el EAS.
4. **EAS responde a la página web con el código de autorización:** el EAS responde a la página con un código de autorización y redirecciona nuevamente a la página web.
5. **EAS convierte el código de autorización a JWT:** la página web llama al EAS para convertir el código de autorización en un JWT, que la página web coloca en la URL del contenido incrustado.
6. **La página web solicita contenido de Tableau:** la página web carga el iFrame y envía una solicitud GET a Tableau.
7. **Tableau valida el token:** Tableau valida el JWT en la URL con la firma y responde con el contenido y respeta los alcances de inserción definidos en el JWT.

## Crear una aplicación conectada

### Paso 1: Antes de comenzar

Para registrar un EAS con de Tableau Server, debe tener un EAS ya configurado. Además, el EAS debe enviar un JSON Web Token (JWT) válido que contenga los reclamos registrados y el encabezado que se enumeran en la siguiente tabla.

<table style="width: 90%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');margin-left: 0;margin-right: auto;" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">Notificación</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">Nombre</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="font-weight: bold;">Descripción o valor requerido</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">"<code>kid</code>"</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">ID de clave</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Obligatorio (en el encabezado). Un identificador de clave único del proveedor de identidad.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">"<code>iss</code>"</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Emisor</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Requerido (en encabezado o como notificación). URI de emisor único, , que identifica la aplicación de conexión de confianza y su clave de firma.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">"<code>alg</code>"</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Algoritmo</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Obligatorio (en el encabezado). Algoritmo de firma JWT. Los nombres de algoritmos admitidos aparecen enumerados en la página <a href="https://www.javadoc.io/doc/com.nimbusds/nimbus-jose-jwt/2.21/com/nimbusds/jose/JWSAlgorithm.html" target="_blank">Class JWSAlgorithm</a>, en la documentación de javadoc.io. El algoritmo de firma se puede configurar mediante el comando <a href="https://help.tableau.com/current/server-linux/es-es/cli_configuration-set_tsm.htm#eas_algorithms" class="xref">vizportal.oauth.external_authorization_server.blocklisted_jws_algorithms</a>.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">"<code>sub</code>"</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Asunto</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Nombre de usuario  del usuario de <span class="mc-variable Variables.ProductName variable">Tableau Server</span> autenticado.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">"<code>aud</code>"</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Audiencia</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>El valor debe ser: "<code>tableau</code>"</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">"<code>exp</code>"</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Tiempo de expiración</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Un JWT válido no debe haber caducado. El tiempo de caducidad del JWT (en UTC) debe estar dentro del período de validez máximo configurado. El período de validez máximo se puede configurar mediante el comando <a href="https://help.tableau.com/current/server-linux/es-es/cli_configuration-set_tsm.htm#eas_max_expiration_period" class="xref">vizportal.oauth.external_authorization_server.max_expiration_period_in_minutes</a>.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">"<code>jti</code>"</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">ID de JWT</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">La notificación de ID de JWT proporciona un identificador único para el JWT y distingue entre mayúsculas y minúsculas.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">"<code>scp</code>"</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Ámbito</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>Para <i>insertar flujos de trabajo</i>, los valores admitidos incluyen:</p><p>"<code>tableau:views:embed</code>"<br>"<code>tableau:views:embed_authoring</code>" (agregado en Tableau Server 2022.3)<br>"<code>tableau:metrics:embed</code>" (Retirada en Tableau Server 2023.3)<br>"<code>tableau:ask_data:embed</code>"(Agregado en Tableau Server 2023.1. Retirado en Tableau Server 2024.2)</p><p><b>Notas:</b></p><ul><li>Los valores deben pasarse como un tipo de lista.</li><li>Para <code>tableau:views:embed</code>, el ámbito respeta los permisos de los usuarios ya configurados en <span class="mc-variable Variables.ProductName variable">Tableau Server</span> y permite a los usuarios interactuar con las herramientas en la vista insertada si están disponibles en la vista original.</li><li>Recomendamos que el código de inserción excluya el parámetro de la barra de herramientas. Para obtener más información, consulte <a href="#known_issues" class="xref">Problemas conocidos (solo para insertar flujos de trabajo)</a> más adelante.</li></ul><p>Para conocer <i>los flujos de trabajo de autorización de la API de REST</i>, consulte <a href="https://help.tableau.com/current/server-linux/es-es/connected_apps_scopes.htm#scopes" class="xref">Métodos de la API de REST que admiten la autorización JWT</a>.</p><p>Para <i>Flujos de trabajo de la API de metadatos que utilizan la API de REST para la autenticación</i>, el único alcance admitido es <code>tableau:content:read</code>.</p><p>Para <i>Flujos de trabajo de VizQL Data Service que utilizan la API de REST para la autenticación</i>, el único alcance admitido es <code>tableau:viz_data_service:read</code>.</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><code>https://tableau.com/groups</code></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Pertenencia a un grupo dinámico</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Solo para <i>insertar flujos de trabajo</i>.<p>El valor debe coincidir con el nombre de uno o más grupos en Tableau Server. Para obtener más información, consulte <a href="https://help.tableau.com/current/server-linux/es-es/groups_create_local.htm#assertions" class="xref">Pertenencia a grupos dinámicos mediante confirmaciones</a>.</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">(Atributos de usuario)</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">(Valores de atributo de usuario)</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1"><p>Solo para <i>insertar flujos de trabajo</i>.</p><p>A partir de Tableau Server 2025.1, incluir atributos de usuario en el JWT. Luego, cuando las funciones de atributos de usuario se usan en el contenido insertado, Tableau verifica el contexto del usuario autenticado y determina qué datos se pueden mostrar en el tiempo de ejecución.</p><p><b>Notas:</b></p><ul><li><p>Consulte la ayuda de la <a href="https://help.tableau.com/current/api/embedding_api/es-es/docs/embedding_api_user_attributes.html#known-issues" target="_blank">API de inserción de Tableau (versión 3)</a> para ver los <i>problemas conocidos</i> y <i>limitaciones</i> que podrían afectar a su flujo de trabajo.</p></li><li>Para que el atributo de usuario funcione, 1) debe habilitar la capacidad del atributo de usuario a través del método <a href="https://help.tableau.com/current/api/rest_api/en-us/REST/rest_api_ref_site.htm#update_embedding_settings_for_site" target="_blank">Actualizar la configuración de inserción de un sitio</a> que utiliza la API de REST de Tableau y habilite la opción TSM <a href="https://help.tableau.com/current/server/es-es/cli_configuration-set_tsm.htm#uaf" target="_blank">features.VizDataServiceClientEnable</a>, y 2) el autor del contenido debe crear una <a href="https://help.tableau.com/current/pro/desktop/es-es/functions_functions_user.htm#user_attributes" target="_blank">función de atributo de usuario</a>.</li><li>Los atributos de usuario distinguen entre mayúsculas y minúsculas.</li></ul></td></tr></tbody></table>

**Nota:** Las notificaciones de JWT anteriores están documentadas en la sección [Nombres de notificaciones registradas](https://datatracker.ietf.org/doc/html/rfc7519#section-4.1), en la documentación distribuida por la organización Internet Engineering Task Force (IETF).

### Paso 2: Registrar su EAS con Tableau Server

Al registrar su EAS con Tableau Server, establece una relación de confianza entre el EAS y . Esto significa que cuando los usuarios acceden al contenido de Tableau insertado en su aplicación externa, se les redirige para autenticarse con el IdP. El EAS genera el token de autenticación, que se pasa a Tableau Server para su verificación. Una vez que se verifica la relación de confianza, se otorga a los usuarios acceso al contenido insertado.

**Nota:** Algunos EAS admiten la opción de mostrar un cuadro de diálogo de consentimiento que solicita la aprobación de los usuarios para que la aplicación acceda al contenido de Tableau. Para garantizar la mejor experiencia para sus usuarios, le recomendamos que configure su EAS para que dé su consentimiento automáticamente a la solicitud de la aplicación externa en nombre de los usuarios.

#### Acerca de los EAS a nivel de sitio

A partir de Tableau Server 2024.2, puede configurar EAS a nivel de sitio. Para registrar un EAS a nivel de sitio, las aplicaciones conectadas deben estar habilitadas en Tableau Server Manager (TSM).

Hay dos formas de registrar EAS en todo el servidor: mediante la interfaz de usuario web de TSM o mediante la CLI de TSM.

Después de registrar el EAS, la relación de confianza establecida se aplica a todos los sitios de Tableau Server.

### Opción 1: usar la interfaz de usuario web de TSM

1. Como administrador de Tableau Server, inicie sesión en la interfaz de usuario web de Tableau Services Manager (TSM). Para obtener más información, consulte [Iniciar sesión en la interfaz de usuario web de Tableau Services Manager](https://help.tableau.com/current/server-linux/es-es/sign_in_tsm.htm#sign-in-to-the-tsm-web-ui).
2. Aplique _una_ de las siguientes opciones:
    
    - En Tableau Server 2024.2 y versiones posteriores, vaya a la página Acceso e identidad de los usuarios > pestaña Aplicaciones conectadas.
    - En Tableau Server 2023.3 y versiones anteriores, vaya a la página Acceso e identidad de los usuarios > pestaña Servidor de autorización.
3. Aplique _una_ de las siguientes opciones:
    - En Tableau Server 2024.2 y versiones posteriores:
        
        1. Seleccione la casilla de verificación Habilitar aplicaciones conectadas.
        2. Seleccione el segundo botón de selección, Permitir aplicaciones conectadas (configurar a nivel de sitio) y confianza de OAuth 2.0 en todo el servidor (configurar a continuación).
        3. En el cuadro de texto URL del emisor, pegue la URL del emisor del EAS.
        4. Haga clic en el botón Guardar cambios pendientes.
            
            ![](/tableau/current/es-es/server-linux/es-es/Img/connectedapp_eas_register_new.png)
    - En Tableau Server 2023.3 y versiones anteriores:
        
        1. Seleccione la casilla de verificación Habilitar acceso OAuth para contenido insertado.
        2. En el cuadro de texto URL del emisor, pegue la URL del emisor del EAS.
        3. Haga clic en el botón Guardar cambios pendientes.
            
            ![Formulario de registro de servidor de autorización externo.](/tableau/current/es-es/server-linux/es-es/Img/connectedapp_eas_register.png)
4. Cuando termine, haga lo siguiente:
    1. En la esquina superior derecha de la página, haga clic en el botón Cambios pendientes.
    2. En la esquina inferior derecha de la página, haga clic en el botón Aplicar cambios y reiniciar para detener y reiniciar Tableau Server.
        
        ![Una lista de cambios de configuración externa pendientes para autorización con opción de aplicar o descartar cambios.](/tableau/current/es-es/server-linux/es-es/Img/connectedapp_eas_save.png)

### Opción 2: usar la CLI de TSM

1. Abra un símbolo del sistema como administrador en el nodo inicial (nodo en el que esté instalado TSM).
2. Ejecute los comandos siguientes:
    
    tsm configuration set -k vizportal.oauth.external\_authorization.enabled -v true
    tsm configuration set -k vizportal.oauth.external\_authorization\_server.issuer -v "<issuer\_url\_of\_EAS>"
    tsm restart

A partir de Tableau Server 2024.2, puede registrar uno o más EAS en un sitio. Después de registrar el EAS a nivel de sitio, la relación de confianza establecida se aplica únicamente al sitio.

**Nota:** Uno de los requisitos previos para configurar EAS a nivel de sitio es que las aplicaciones conectadas estén habilitadas en TSM.

### Paso 1: Habilitar las aplicaciones conectadas

1. Como administrador de Tableau Server, inicie sesión en la interfaz de usuario web de Tableau Services Manager (TSM). Para obtener más información, consulte [Iniciar sesión en la interfaz de usuario web de Tableau Services Manager](https://help.tableau.com/current/server-linux/es-es/sign_in_tsm.htm#sign-in-to-the-tsm-web-ui).
2. Vaya a la página Acceso e identidad de los usuarios > pestaña Aplicaciones conectadas.
3. Seleccione la casilla de verificación Habilitar aplicaciones conectadas.
4. Aplique _una_ de las siguientes opciones:
    
    - Seleccione el primer botón de selección, Permitir aplicaciones conectadas (configurar a nivel de sitio), para permitir el registro de EAS solo a nivel de sitio.
        
        ![](/tableau/current/es-es/server-linux/es-es/Img/connectedapp_eas_register_radio.png)
    - (Predeterminado) Seleccione el segundo botón de selección, Permitir aplicaciones conectadas (configurar a nivel de sitio) y confianza de OAuth 2.0 en todo el servidor (configurar a continuación) para permitir el registro de EAS tanto a nivel de sitio como a nivel de servidor. Si elige esta opción, asegúrese de que la URL del emisor especificada a nivel de sitio sea diferente de la URL del emisor a nivel de servidor.
        
        ![](/tableau/current/es-es/server-linux/es-es/Img/connectedapp_eas_register_radio_default.png)
5. Haga clic en el botón Guardar cambios pendientes.
6. Cuando termine, haga lo siguiente:
    1. En la esquina superior derecha de la página, haga clic en el botón Cambios pendientes.
    2. En la esquina inferior derecha de la página, haga clic en el botón Aplicar cambios y reiniciar para detener y reiniciar Tableau Server.

### Paso 2: Registrar el EAS

1. Como administrador de Tableau Server, inicie sesión en Tableau Server.
2. En el panel izquierdo, seleccione Configuración > Aplicaciones conectadas.
3. Haga clic en la flecha desplegable del botón Nueva aplicación conectada y seleccione OAuth 2.0 Trust.
4. En el cuadro de diálogo Crear aplicación conectada, siga estos pasos:  
    1. En el cuadro de texto Nombre, indique un nombre para la aplicación conectada.
    2. En el cuadro de texto URL del emisor, pegue la URL del emisor del EAS.
    3. Seleccione Habilitar aplicación conectada. Por motivos de seguridad, una aplicación conectada está desactivada de forma predeterminada cuando se crea.
    4. Cuando haya terminado, haga clic en el botón Crear.
    ![](/tableau/current/es-es/server-linux/es-es/Img/connectedapp_create_eas.png)
5. Después de crear la aplicación conectada, copie el ID del sitio de la aplicación conectada. El ID del sitio se usa para el reclamo "aud" (audiencia) de JWT descrito en el paso 1 anterior.
    
    ![Detalles del servidor de autorización externo, con un botón para copiar el ID del sitio.](/tableau/current/es-es/server-linux/es-es/Img/connectedapp_eas_button_luid.png)

### Paso 3: Siguientes pasos

#### Para insertar flujos de trabajo

Después de configurar de Tableau Server para usar su EAS, debe añadir el código de inserción a su aplicación externa. Asegúrese de incluir el JWT válido generado por su EAS, como se describe en el paso 1, en el componente web al que llama su aplicación externa.

Para obtener más información sobre cómo incorporar contenido de Tableau, consulte lo siguiente:

- Inserte contenido usando la [API v3 de inserción de Tableau](https://help.tableau.com/current/api/embedding_api/es-es/index.html) .
- Atributos de usuario para el control de acceso basado en atributos (ABAC), el acceso bajo demanda y la pertenencia a grupos dinámicos, consulte [Personalizar y controlar el acceso a los datos](https://help.tableau.com/current/api/embedding_api/es-es/docs/embedding_api_user_attributes.html) en la API v3 de inserción de Tableau.
- Incrustar métricas, consulte el tema [Incrustar métricas en páginas web](https://help.tableau.com/current/pro/desktop/es-es/embed_metrics.htm) en la ayuda de Tableau. (En Tableau Server 2023.3, Tableau eliminó la capacidad de insertar métricas).

**Nota:** Para que los usuarios se autentiquen correctamente cuando accedan a contenido incrustado, los navegadores deben estar configurados para permitir cookies de terceros.

##### Controle dónde se puede insertar el contenido utilizando la lista de admisión de dominios para insertar

A partir de Tableau Server 2023.3, usted y sus usuarios pueden controlar si el contenido de Tableau se puede insertar sin restricciones o restringirse a ciertos dominios mediante el método Actualizar configuración de inserción para el sitio en la API de REST de Tableau.

De forma predeterminada, la configuración del sitio `unrestrictedEmbedding` para insertar está establecida en `true` para permitir la inserción sin restricciones. Alternativamente, usted y sus usuarios pueden establecer la configuración en `false` y especificar los dominios donde el contenido de Tableau en aplicaciones externas se puede insertar usando el parámetro `allowList`.

Para obtener más información, consulte uno de los siguientes artículos:

- [Actualizar configuración de incrustación para el sitio](https://help.tableau.com/current/api/rest_api/en-us/REST/rest_api_ref_site.htm#update_embedding_settings_for_site) en la ayuda de la API de REST de Tableau
- [Configuración del sitio de Tableau para insertar](https://help.tableau.com/current/api/embedding_api/en-us/docs/embedding_api_site.html#about-tableau-site-settings-for-embedding) en la ayuda de Tableau Embedding API v3.

#### Para flujos de trabajo de autorización de API de REST

Una vez configurado el JWT, debe agregar el JWT válido a la solicitud de inicio de sesión de la API de REST para obtener acceso autorizado. Para obtener más información, consulte [Alcances del acceso para aplicaciones conectadas](https://help.tableau.com/current/server-linux/es-es/connected_apps_scopes.htm).

#### Para flujos de trabajo de la API de metadatos

Una vez configurado el JWT, debe agregar el JWT válido a la solicitud de inicio de sesión de la API de REST. Para obtener más información, consulte [Alcances del acceso para aplicaciones conectadas](https://help.tableau.com/current/server-linux/es-es/connected_apps_scopes.htm).

#### Para tokens externos para flujos de trabajo SCIM

Una vez configurado el JWT, debe tener habilitada la capacidad SCIM. Para obtener más información, consulte [Configurar aplicaciones conectadas con confianza de OAuth 2.0](#scim).

### Problemas conocidos (solo para insertar flujos de trabajo)

Hay un par de problemas conocidos al usar aplicaciones conectadas que se tratarán en una versión futura.

- **Funciones de la barra de herramientas:** cuando el contenido incrustado tenga definido el parámetro de la barra de herramientas, no todas las funciones de la barra de herramientas funcionarán. Para solucionar este problema, le recomendamos que oculte el parámetro de la barra de herramientas como en el siguiente ejemplo.
    
    <tableau-viz id='tab-viz' src='https://<your\_server>/t/<your\_site>/...'
    	toolbar='hidden'>
    </tableau-viz>

- **Fuentes de datos publicadas:** las fuentes de datos publicadas que se hayan configurado para Preguntar al usuario las credenciales de la base de datos no se mostrarán. Para solucionar este problema, si es posible, recomendamos a los propietarios de fuentes de datos que incorporen sus credenciales de base de datos.
- **Vistas integradas en varios sitios:** En Tableau Server 2023.1 y versiones anteriores, cambiar entre vistas en diferentes sitios en el mismo navegador provoca un error 1008: No se pudo recuperar el secreto para la aplicación de conexión. Para solucionar este problema, actualice a Tableau Server 2023.3 o posterior.

### Solución de problemas

Cuando el contenido insertado no se muestra en su aplicación externa o si falla la autorización de la API de REST de Tableau, puede usar las herramientas del desarrollador de un navegador para inspeccionar e identificar los códigos de error que podrían estar asociados con la función EAS habilitada en de Tableau Server.

Consulte la tabla a continuación para revisar la descripción del código de error y la posible resolución.

<table style="width: 90%;margin-left: 0;margin-right: auto;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">Código de error</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">Resumen</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">Descripción</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="font-weight: bold;">Posible resolución o explicación</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">5</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">SYSTEM_USER_NOT_FOUND</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">No se ha podido encontrar al usuario de Tableau</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><br>Para resolver este problema, verifique que el valor de la notificación '<code>sub</code>' (sujeto) en JWT sea "nombre de usuario" para el Tableau Server autenticado. Este valor diferencia entre mayúsculas y minúsculas.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">16</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">LOGIN_FAILED</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Error al iniciar sesión</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Este error suele deberse a uno de los siguientes problemas de notificaciones en JWT:<ul><li>El '<code>exp</code>' (tiempo de caducidad) excede el período de validez máximo predeterminado. Para resolver este problema, revise <a href="https://help.tableau.com/current/server/es-es/connected_apps_eas.htm#jwt" target="_blank">las notificaciones registradas</a> necesarias para JWT con validez y asegúrese de que se utiliza el valor correcto. Para cambiar el período de validez máximo, puede utilizar el comando <a href="https://help.tableau.com/current/server-linux/es-es/cli_configuration-set_tsm.htm#eas_max_expiration_period" class="xref">vizportal.oauth.external_authorization_server.max_expiration_period_in_minutes</a>.</li><li>El '<code>sub</code>' (sujeto) llama a un usuario desconocido. Para resolver este problema, verifique que la notificación '<code>sub</code>' sea "nombre de usuario". Este valor diferencia entre mayúsculas y minúsculas.</li></ul></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">67</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">FEATURE_NOT_ENABLED</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">El acceso bajo demanda no es compatible</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">El acceso bajo demanda está disponible únicamente a través de sitios con licencia de Tableau Cloud.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">10081</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">COULD_NOT_RETRIEVE_IDP_METADATA</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Falta el extremo de los metadatos de EAS</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Para resolver este problema, verifique que EAS se haya configurado correctamente y que se llame al emisor correcto.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">10082</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">AUTHORIZATION_SERVER_ISSUER_NOT_SPECIFIED</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Falta el emisor</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Para resolver este problema, verifique que se llame al emisor correcto. Para cambiar la URL del emisor, puede utilizar el comando <a href="https://help.tableau.com/current/server-linux/es-es/cli_configuration-set_tsm.htm#eas_issuer" class="xref">vizportal.oauth.external_authorization_server.issuer</a>.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">10083</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">BAD_JWT</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">El encabezado JWT contiene problemas</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Faltan las notificaciones de '<code>kid</code>' (ID secreta) o '<code>clientId</code>' (emisor) en el encabezado JWT. Para resolver este problema, asegúrese de incluir esta información.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">10084</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">JWT_PARSE_ERROR</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">JWT contiene problemas</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Para resolver este problema, verifique lo siguiente:<ul><li>El valor de '<code>aud</code>' (audiencia) al que se hace referencia en JWT use el valor de "tableau". Este valor diferencia entre mayúsculas y minúsculas.</li><li>Los valores '<code>aud</code>' (Audiencia) y '<code>sub</code>' (Asunto) están incluidos en el JWT.</li></ul></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">10085</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">COULD_NOT_FETCH_JWT_KEYS</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">JWT no ha podido encontrar las claves</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">No se ha podido encontrar el secreto.<p>Para resolver este problema, verifique que se llame al emisor correcto. Para cambiar la URL del emisor, puede utilizar el comando <a href="https://help.tableau.com/current/server-linux/es-es/cli_configuration-set_tsm.htm#eas_issuer" class="xref">vizportal.oauth.external_authorization_server.issuer</a>.</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">10087</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">BLOCKLISTED_JWS_ALGORITHM_USED_TO_SIGN</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Problema con el algoritmo de firma JWT</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Para resolver el problema, puede eliminar el algoritmo de firma. Para obtener más información, consulte <a href="https://help.tableau.com/current/server-linux/es-es/cli_configuration-set_tsm.htm#eas_algorithms" class="xref">vizportal.oauth.external_authorization_server.blocklisted_jws_algorithms</a>.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">10088</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">RSA_KEY_SIZE_INVALID</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Problema con los requisitos de firma JWT</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Para resolver este problema, verifique con EAS o IdP que el JWT se firme con un tamaño de clave RSA de 2048.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">10091</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">JTI_ALREADY_USED</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Se requiere JWT único</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">JWT ya se ha utilizado en el proceso de autenticación. Para resolver este problema, EAS o IdP debe generar un nuevo JWT.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">10092</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">NOT_IN_DOMAIN_ALLOW_LIST</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">No se especifica el dominio del contenido insertado</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Para resolver este problema, asegúrese de que el ajuste <code>unrestrictedEmbedding</code> se establece en <code>true</code> o que el parámetro <code>domainAllowlist</code> incluye los dominios donde el contenido de Tableau está insertado mediante <a href="https://help.tableau.com/current/api/rest_api/en-us/REST/rest_api_ref_site.htm#embedding_settings_for_site" target="_blank">Actualizar configuración de inserción para el sitio</a> en la API de REST de Tableau.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">10094</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">MISSING_REQUIRED_JTI</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Missing JWT&nbsp;ID</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Para resolver este problema, verifique que el valor '<code>jti</code>' (JWT ID) esté incluido en el JWT.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">10096</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">JWT_EXPIRATION_EXCEEDS_CONFIGURED_EXPIRATION_PERIOD</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">El '<code>exp</code>' (tiempo de caducidad) excede el período de validez máximo predeterminado. Para resolver este problema, revise <a href="https://help.tableau.com/current/server/es-es/connected_apps_eas.htm#jwt" target="_blank">las notificaciones registradas</a> necesarias para JWT con validez y asegúrese de que se utiliza el valor correcto. Para cambiar el período de validez máximo, puede utilizar el comando <a href="https://help.tableau.com/current/server-linux/es-es/cli_configuration-set_tsm.htm#eas_max_expiration_period" class="xref">vizportal.oauth.external_authorization_server.max_expiration_period_in_minutes</a>. </td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">10097</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">SCOPES_MALFORMED</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Problemas con la reclamación de ámbitos</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Este error puede ocurrir cuando la reclamación "<code>scp</code>" (Ámbito) no se encuentra en el JWT o no se ha pasado como un tipo de lista. Para resolver este problema, compruebe que "<code>scp</code>" se incluye en el JWT y se pasa como un tipo de lista. Para obtener ayuda con la resolución de problemas con un JWT, consulte <a href="https://jwt.io/" target="_blank">Depurador</a> en el sitio de auth0.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">10098</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">JWT_UNSIGNED_OR_ENCRYPTED</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">JWT no está firmado o está cifrado</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Tableau no admite JWT sin firmar o cifrados.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">10099</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">SCOPES_MISSING_IN_JWT</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Reclamación de ámbitos faltantes</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Al JWT le falta la reclamación requerida "<code>scp</code>" (Ámbito). Para resolver este problema, verifique que el valor '<code>scp</code>' esté incluido en el JWT. Para obtener ayuda con la resolución de problemas con un JWT, consulte <a href="https://jwt.io/" target="_blank">Depurador</a> en el sitio de auth0.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">10100</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">JTI_PERSISTENCE_FAILED</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Error de ID de JWT inesperado</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Hubo un error inesperado con el "<code>jti</code>" (ID de JWT). Para resolver este problema, se debe generar un nuevo JWT con un nuevo valor '<code>jti</code>'.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">10103</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">JWT_MAX_SIZE_EXCEEDED</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">JWT supera el tamaño máximo</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Este error puede ocurrir cuando el tamaño de JWT excede los 8000 bytes. Para resolver este problema, asegúrese de que solo se transmitan las reclamaciones necesarias a <span class="mc-variable Variables.ProductName variable">Tableau Server</span>.</td></tr></tbody></table>