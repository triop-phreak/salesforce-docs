---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 199918b5ea301ae5ebc97eef1467494666a1f27743d479ffbfbd32284d55700d
title: Configurar aplicaciones conectadas con confianza directa
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/online/connected_apps_direct.md
canonical_url: https://help.tableau.com/current/online/es-es/connected_apps_direct.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6d901ae1b88b98f34653a0d73c77795f920c6773f27dd44f4cbf37ae1eadd9aa
description: Configure a connected app with direct trust using a secret and JWT for embedded content.
---
[Saltar al contenido principal](#main-content)

# Configurar aplicaciones conectadas con confianza directa

A partir de principios de enero de 2022, las aplicaciones conectadas a Tableau ofrecen una experiencia de autenticación segura y sin problemas al facilitar una relación de confianza explícita entre el sitio de Tableau Cloud y las aplicaciones externas.

**Nota:** Para que el token de sesión sea válido, los relojes de la aplicación externa y el servidor que aloja la aplicación externa deben configurarse en hora universal coordinada (UTC). Si alguno de los relojes usa un estándar diferente, no se confiará en la aplicación conectada.

## Funcionamiento de las aplicaciones conectadas de Tableau con confianza directa

La relación de confianza entre el sitio de Tableau Cloud y la aplicación externa se establece y verifica mediante un token de autenticación en el estándar JSON Web Token (JWT), que utiliza un secreto compartido proporcionado por la aplicación Tableau conectada y firmado por la aplicación externa.

### Componentes clave de una aplicación conectada

Los siguientes componentes del sistema conectado funcionan junto con el JWT en su aplicación externa para autenticar a los usuarios y mostrar contenido insertado.

- **Secretos:** los secretos son claves compartidas por Tableau y su aplicación externa. Se utilizan en firmas que forman el JWT. Se requiere un secreto cuando se utilizan aplicaciones conectadas para incorporar autenticación o la autorización de la API de REST. Los secretos se pueden crear en una aplicación conectada, no caducan y siguen siendo válidos hasta que se eliminen.
- **Lista de dominios permitidos (solo para insertar flujos de trabajo):** puede especificar una lista de dominios permitidos en cada aplicación conectada. El contenido de Tableau insertado a través de una aplicación conectada solo se permite en los dominios especificados. Esto ayuda a garantizar que el contenido se exponga en los dominios que están protegidos y aprobados por su empresa.
- **Nivel de acceso (solo para insertar flujos de trabajo):** puede especificar qué contenido se puede insertar a través de una aplicación conectada asociando una aplicación conectada con un proyecto o con todos los proyectos. Si especifica un proyecto, solo el contenido del proyecto seleccionado se puede insertar a través de la aplicación conectada. Si desea especificar varios proyectos, debe utilizar la API de REST de Tableau.

### Flujo de trabajo de la aplicación conectada

#### Integración de flujos de trabajo

El siguiente diagrama ilustra cómo funciona la autenticación entre la aplicación personalizada (servidor web y página web) y la aplicación conectada de Tableau.

![Un diagrama que ilustra el flujo de datos entre una página web, una aplicación externa y Tableau.](/tableau/current/es-es/online/es-es/Img/connectedapp_how.png)

1. **El usuario visita la página web:** cuando un usuario visita el contenido insertado en una página web, la página web envía una petición GET a la aplicación externa para recuperar el HTML en esa página web.
2. **La aplicación externa construye un token de autenticación:** la aplicación externa construye un JWT, que contiene un secreto de la aplicación conectada (consulte el paso 3 a continuación para conocer los requisitos de JWT adicionales) y el alcance del acceso del usuario para el contenido insertado. El secreto está firmado por la aplicación externa y se utiliza para verificar la relación de confianza en un paso posterior.
3. **La aplicación externa responde con un token de autenticación:** la aplicación externa responde a la página con el JWT en la URL del contenido insertado llamado por la página web.
4. **La página web solicita contenido de Tableau**: con el intento de cargar el contenido insertado, la página web llama a la URL del contenido insertado, que envía una petición GET a Tableau.
5. **Tableau valida el token:** Tableau recibe el JWT y verifica la relación de confianza con la aplicación externa identificando la aplicación conectada y el secreto compartido utilizado en el JWT. Luego, Tableau crea una sesión para el usuario. La sesión no solo respeta los alcances de inserción definidos en el JWT, sino también las restricciones especificadas en la aplicación conectada, incluidos los dominios y los proyectos permitidos.
6. **Tableau devuelve el contenido según el contexto de inserción restringido:** el contenido insertado solo se carga cuando la página está bajo un dominio permitido y el contenido se publica en un proyecto permitido (si corresponde). El usuario autenticado solo puede interactuar con el contenido insertado por el alcance definido en el JWT.

## Crear una aplicación conectada

### Paso 1: Crear una aplicación conectada

Cree una aplicación conectada desde la página de configuración de Tableau Cloud.

1. Como administrador de sitio, inicie sesión en Tableau Cloud.
2. En el panel izquierdo, seleccione Configuración > Aplicaciones conectadas.
3. Seleccione la flecha desplegable del botón Nueva aplicación conectada y seleccione Confianza directa.
4. En el cuadro de diálogo Crear aplicación conectada, siga _uno_ de estos pasos:
    - Para _los flujos de trabajo de autorización de la API de REST (incluidos los flujos de la API de metadatos que utilizan la API de REST para la autenticación)_, en el cuadro de texto Nombre de la aplicación conectada, escriba un nombre para la aplicación conectada y haga clic en el botón Crear.
        
        **Nota:** Puede ignorar el nivel de acceso y la lista de dominios permitidos al configurar una aplicación conectada para la autorización de la API de metadatos y la API de REST.
    - Para _insertar flujos de trabajo_, haga lo siguiente:
        1. En el cuadro de texto Nombre de la aplicación conectada, indique un nombre para la aplicación conectada.
        2. En el menú desplegable Se aplica a, seleccione Todo el proyecto o Solo un proyecto para controlar qué vistas o métricas se pueden insertar. Si selecciona la opción "Solo un proyecto", seleccione el proyecto específico para el alcance. Para obtener más información sobre estas dos opciones, consulte [Nivel de acceso (solo para insertar flujos de trabajo)](#projects)
            
            **Notas:** 
            
            - En octubre de 2023 (Tableau 2023.3), Tableau eliminó la capacidad de insertar métricas.
            - En febrero de 2024 (Tableau 2024.1), podrá especificar varios proyectos mediante la API de REST de Tableau. Para obtener más información, consulte los métodos [Crear una aplicación conectada](https://help.tableau.com/current/api/rest_api/es-es/REST/rest_api_ref_connected_app.htm#create_connectedapp) y [Actualizar una aplicación conectada](https://help.tableau.com/current/api/rest_api/es-es/REST/rest_api_ref_connected_app.htm#update_connectedapp) en la ayuda de la API de REST de Tableau.
        3. En la lista de dominios permitidos, especifique los dominios utilizando las reglas descritas en [Formato de dominio](#domain_formatting) a continuación para controlar dónde se pueden insertar las vistas o métricas.
            
            **Importante:** Recomendamos utilizar la lista de dominios admitidos como práctica recomendada de seguridad para garantizar que el contenido de Tableau solo se inserte en las ubicaciones que usted permita.
        4. Cuando haya terminado, haga clic en el botón Crear.
            
            ![Un formulario para crear una aplicación conectada, que incluye campos para el nombre de la aplicación, el nivel de acceso y la lista de dominios permitidos.](/tableau/current/es-es/online/es-es/Img/connectedapp_create.png)
5. Junto al nombre de las aplicaciones conectadas, haga clic en el menú de acciones y seleccione Habilitar. Por motivos de seguridad, una aplicación conectada está desactivada de forma predeterminada cuando se crea.
    
    ![Habilitar, editar o eliminar el cuadro de diálogo de aplicaciones conectadas.](/tableau/current/es-es/online/es-es/Img/connectedapp_action_menu.png)
6. Tome nota del ID de la aplicación conectada, también conocido como ID de cliente, para usarlo en el paso 3 a continuación.
    
    ![Su ID de cliente y un botón "Copiar".](/tableau/current/es-es/online/es-es/Img/connectedapp_clientid.png)

### Paso 2: Generar un secreto

Puede generar un total de dos secretos para cada aplicación conectada. El segundo secreto se puede utilizar con fines de rotación de secretos para ayudar a proteger contra problemas si un secreto deje de ser seguro.

1. En la página de detalles de la aplicación conectada que creó en el paso 1, seleccione el botón Generar nuevo secreto.
2. Anote el ID secreto y el valor secreto para usarlos en el paso 3 a continuación.
    
    ![Fecha generada, ID y valor de una acción.](/tableau/current/es-es/online/es-es/Img/connectedapp_secret.png)

### Paso 3: Configurar el JWT

Después de haber generado un secreto, desea habilitar su aplicación externa para enviar un JWT válido. JWT es un estándar que se utiliza para transferir información de forma segura entre dos partes. El JWT está firmado por su aplicación externa para enviar información de forma segura a Tableau Cloud. El JWT hace referencia a la aplicación conectada, el usuario para el que se genera la sesión y el nivel de acceso que debe tener el usuario.

Un JWT válido incluye la siguiente información:

- ID de la aplicación conectada, también conocido como ID de cliente, del paso 1
- ID secreto y valor secreto generado en el paso 2
- Notificaciones registradas y encabezado:<table style="width: 90%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');margin-left: 0;margin-right: auto;" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1" style="width: 126px;"><col class="TableStyle-Basic-Border-Column-Column1" style="width: 126px;"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">Notificación</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">Nombre</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="font-weight: bold;">Descripción o valor requerido</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">"<code>kid</code>"</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">ID secreto</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Obligatorio (en el encabezado). El identificador de clave secreta de la aplicación conectada.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">"<code>iss</code>"</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Emisor</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Obligatorio (en el encabezado). URI de emisor único que identifica la aplicación de conexión de confianza y su clave de firma.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">"<code>alg</code>"</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Algoritmo</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Obligatorio (en el encabezado). Algoritmo de firma JWT. Solo se admite HS256.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">"<code>sub</code>"</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Asunto</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Nombre de usuario (dirección de correo electrónico) del usuario de <span class="mc-variable Variables.ProductName variable">Tableau Cloud</span> autenticado.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">"<code>aud</code>"</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Audiencia</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">El valor debe ser: "<code>tableau</code>"</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">"<code>exp</code>"</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Tiempo de expiración</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Un JWT válido no debe haber caducado. El tiempo de caducidad (en UTC) del JWT debe estar dentro del período de validez máximo, que es de 10&nbsp;minutos.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">"<code>jti</code>"</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">ID de JWT</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Requerido como notificación. La notificación de ID de JWT proporciona un identificador único para el JWT y distingue entre mayúsculas y minúsculas.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">"<code>scp</code>"<p><b style="font-style: normal;">Importante:</b> No use "<code>scope</code>".</p></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Ámbito</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Para <i>insertar flujos de trabajo</i>, los valores admitidos incluyen:<p>"<code>tableau:views:embed</code>"<br>"<code>tableau:views:embed_authoring</code>"<br>"<code>tableau:metrics:embed</code>" (Retirada en octubre de 2023 (Tableau 2023.3))<br>"<code>tableau:ask_data:embed</code>" (Retirada en febrero de 2024 (Tableau 2024.1))</p><p><b>Notas:</b></p><ul><li>Los valores deben pasarse como un tipo de lista.</li><li>Para <code>tableau:views:embed</code> y <code>tableau:views:embed_authoring</code>, el ámbito respeta los permisos de los usuarios ya configurados en <span class="mc-variable Variables.ProductName variable">Tableau Cloud</span> y permite a los usuarios interactuar con las herramientas en la vista insertada si están disponibles en la vista original.</li><li>Recomendamos que el código de inserción excluya el parámetro de la barra de herramientas. Para obtener más información, consulte <a href="#known_issues" class="xref">Problemas conocidos (solo para insertar flujos de trabajo)</a> más adelante.</li></ul><p>Para conocer <i>los flujos de trabajo de autorización de la API de REST</i>, consulte <a href="https://help.tableau.com/current/online/es-es/connected_apps_scopes.htm#scopes" class="xref">Métodos de la API de REST que admiten la autorización JWT</a>.</p><p>Para <i>Flujos de trabajo de la API de metadatos que utilizan la API de REST para la autenticación</i>, el único alcance admitido es <code>tableau:content:read</code>.</p><p>Para <i>Flujos de trabajo de VizQL Data Service que utilizan la API de REST para la autenticación</i>, el único alcance admitido es <code>tableau:viz_data_service:read</code>.</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><code>https://tableau.com/oda</code></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Acceso bajo demanda: reclamar (habilitar capacidad)</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Solo para <i>insertar flujos de trabajo</i>.<p>El valor debe ser "<code>true</code>" y se deben especificar uno o más grupos de Tableau Cloud (consulte la siguiente fila). Para obtener más información, incluidos requisitos previos como la licencia de Insertar análisis o Bloques de Viewer basados en capacidad, consulte la <a href="https://help.tableau.com/current/api/embedding_api/es-es/docs/embedding_api_user_attributes.html#on-demand-access-for-users" target="_blank">Personalizar y controlar el acceso a los datos</a> en la ayuda de la API de inserción de Tableau versión 3.</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" rowspan="2"><code>https://tableau.com/groups</code></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Acceso bajo demanda: reclamar (especifique el nombre del grupo)</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Solo para <i>insertar flujos de trabajo</i>.<p>El valor debe coincidir con el nombre de uno o más grupos en Tableau Cloud. Para obtener más información, incluidos requisitos previos como la licencia de Insertar análisis o Bloques de Viewer basados en capacidad, consulte la <a href="https://help.tableau.com/current/api/embedding_api/es-es/docs/embedding_api_user_attributes.html#on-demand-access-for-users" target="_blank">Personalizar y controlar el acceso a los datos</a> en la ayuda de la API de inserción de Tableau versión 3.</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Pertenencia a un grupo dinámico</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Solo para <i>insertar flujos de trabajo</i>.<p>El valor debe coincidir con el nombre de uno o más grupos en Tableau Cloud. Para obtener más información, consulte&nbsp;<a href="https://help.tableau.com/current/online/es-es/to_add_users_groups.htm#assertions" class="xref">Pertenencia a grupos dinámicos mediante confirmaciones</a></p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">(Atributo de usuario)</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">(Valores de atributo de usuario)</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Solo para <i>insertar flujos de trabajo</i>.<p>puede incluir atributos de usuario en el JWT. Luego, cuando las funciones de atributos de usuario se usan en el contenido insertado, Tableau verifica el contexto del usuario autenticado y determina qué datos se pueden mostrar en el tiempo de ejecución.</p><p><b>Notas:</b></p><ul><li><p>Consulte la ayuda de la <a href="https://help.tableau.com/current/api/embedding_api/es-es/docs/embedding_api_user_attributes.html#known-issues" target="_blank">API de inserción de Tableau (versión 3)</a> para ver los <i>problemas conocidos</i> y <i>limitaciones</i> que podrían afectar a su flujo de trabajo.</p></li><li><p>Para que el atributo de usuario funcione, 1) debe habilitar la opción <span class="uicontrol">Controle el acceso de los usuarios en los flujos de trabajo de autenticación </span>y 2) el autor del contenido debe crear una <a href="https://help.tableau.com/current/pro/desktop/es-es/functions_functions_user.htm#user_attributes" target="_blank">función de atributo de usuario</a>.</p></li><li>Los atributos de usuario distinguen entre mayúsculas y minúsculas.</li></ul></td></tr></tbody></table>

#### Ejemplos de JWT

A continuación, se muestran ejemplos de JWT en lenguajes Java y Python. Los ejemplos de Java y Python utilizan la biblioteca nimbus-jose-jwt y la biblioteca PyJWT, respectivamente.

**Java**

import com.nimbusds.jose.\*;
import com.nimbusds.jose.crypto.\*;
import com.nimbusds.jwt.\*;

import java.util.\*;

...

String secret = "secretvalue";
	String kid = "connectedAppSecretId";
	String clientId = "connectedAppClientId";
	List<String> scopes = new
ArrayList<>(Arrays.asList("tableau:views:embed"));
	String username = "user@domain.com";
	JWSSigner signer = new MACSigner(secret);
	JWSHeader header = new
JWSHeader.Builder(JWSAlgorithm.HS256).keyID(kid).customParam("iss", clientId).build();
	JWTClaimsSet claimsSet = new JWTClaimsSet.Builder()
		.issuer(clientId)
		.expirationTime(new Date(new Date().getTime() + 60 \* 1000)) //expires in 1 minute
		.jwtID(UUID.randomUUID().toString())
		.audience("tableau")
		.subject("username")
		.claim("scp", scopes)
		.claim("https://tableau.com/oda", "true")
		.claim("https://tableau.com/groups", "Contractors", "Team C", "Group1", "Group2")
		.claim("Region", "East")
		.build();
	SignedJWT signedJWT = new SignedJWT(header, claimsSet);
	signedJWT.sign(signer);
	model.addAttribute("token", signedJWT.serialize());

**Python**

import jwt

token = jwt.encode(
	{
		"iss": connectedAppClientId,
		"exp": datetime.datetime.utcnow() + datetime.timedelta(minutes=5),
		"jti": str(uuid.uuid4()),
		"aud": "tableau",
		"sub": user,
		"scp": \["tableau:views:embed", "tableau:metrics:embed"\],
		        "https://tableau.com/oda":"true",
		        "https://tableau.com/groups": \["Contractors", "Team C", "Group1", "Group2"\],
		        "Region": "East"
	},
		connectedAppSecretKey,
		algorithm = "HS256",
		headers = {
		'kid': connectedAppSecretId,
		'iss': connectedAppClientId
        }
  )

Una vez que haya configurado el JWT, cuando su aplicación externa ejecute el código, generará un token.

### Paso 4: Siguientes pasos

#### Para insertar flujos de trabajo

Una vez que se haya configurado JWT, debe agregar el código de inserción a su aplicación externa. Asegúrese de incluir el JWT válido que configuró en el paso 3 anterior en el componente web al que llama su aplicación externa.

Para obtener más información sobre la inserción de contenido de Tableau y las capacidades admitidas en la inserción de flujos de trabajo, consulte lo siguiente:

- Inserte contenido usando la [API v3 de inserción de Tableau](https://help.tableau.com/current/api/embedding_api/es-es/index.html) .
- Atributos de usuario para el control de acceso basado en atributos (ABAC), el acceso bajo demanda y la pertenencia a grupos dinámicos, consulte [Personalizar y controlar el acceso a los datos](https://help.tableau.com/current/api/embedding_api/es-es/docs/embedding_api_user_attributes.html) en la API v3 de inserción de Tableau.
- Incrustar métricas, consulte el tema [Incrustar métricas en páginas web](https://help.tableau.com/current/pro/desktop/es-es/embed_metrics.htm) en la ayuda de Tableau. (En octubre de 2023 \[Tableau 2023.3\], Tableau eliminó la capacidad de insertar métricas).

**Nota:** Para que los usuarios se autentiquen correctamente cuando accedan a contenido incrustado, los navegadores deben estar configurados para permitir cookies de terceros.

#### Para flujos de trabajo de autorización de API de REST

Una vez configurado el JWT, debe agregar el JWT válido a la solicitud de inicio de sesión de la API de REST para obtener acceso autorizado. Para obtener más información, consulte [Alcances del acceso para aplicaciones conectadas](https://help.tableau.com/current/online/es-es/connected_apps_scopes.htm).

#### Para flujos de trabajo de la API de metadatos

Una vez configurado el JWT, debe agregar el JWT válido a la solicitud de inicio de sesión de la API de REST. Para obtener más información, consulte [Alcances del acceso para aplicaciones conectadas](https://help.tableau.com/current/online/es-es/connected_apps_scopes.htm).

#### Para tokens externos para flujos de trabajo SCIM

Una vez configurado el JWT, debe tener configurada la autenticación SAML y habilitar la capacidad SCIM. Para obtener más información, consulte [Configurar aplicaciones conectadas con confianza directa](#scim).

## Administrar una aplicación conectada

La página Aplicaciones conectadas es donde puede administrar todas las aplicaciones conectadas para el sitio. Puede realizar tareas como crear, eliminar y deshabilitar aplicaciones conectadas; y revocar o generar nuevos secretos si los secretos existentes ya no son seguros.

1. Como administrador de sitio, inicie sesión en Tableau Cloud.
2. En el panel izquierdo, seleccione Configuración > Aplicaciones conectadas.
3. Seleccione la casilla de verificación junto a la aplicación conectada que desea administrar y realice una o más de las siguientes acciones:
    
    - **Genere un nuevo secreto** de acuerdo con la línea de tiempo de rotación especificada por las directivas de seguridad de su organización. Para generar un secreto adicional, haga clic en el nombre de la aplicación conectada y luego haga clic en el botón Generar nuevo secreto. Una aplicación conectada puede tener un máximo de dos secretos. Ambos secretos pueden estar activos al mismo tiempo, no caducan y siguen siendo válidos hasta que se eliminen.
    - **Revise los detalles de la aplicación conectada** haciendo clic en el nombre de la aplicación conectada para ver cuándo se creó, su ID, proyectos y ámbitos de dominio, y sus secretos.
    - **Cambie el ámbito o dominio del proyecto**; en el menú Acciones, seleccione Editar. Realice los cambios y seleccione Actualizar.
        
        **Nota:** Si cambia los ámbitos del proyecto o del dominio y el contenido insertado no existe ni en el nuevo proyecto ni en el nuevo dominio, la vista o métrica insertada no se puede mostrar y los usuarios verán un error al acceder al contenido insertado.
    - **Elimine un secreto** seleccionando el nombre de la aplicación conectada. En la página de la aplicación conectada, haga clic en Acciones junto al secreto y seleccione Eliminar. En el cuadro de diálogo confirmación, vuelva a seleccionar Eliminar.
        
        **Nota:** Si el secreto de la aplicación conectada está siendo utilizado por una aplicación externa, la vista o métrica insertada no podrá mostrarse después de que se elimine el secreto. Para obtener más información, consulte [Efectos de deshabilitar o eliminar una aplicación conectada o eliminar un secreto](#effects) a continuación.
    - **Deshabilite una aplicación conectada**; en el menú Acciones, seleccione Deshabilitar. Si la aplicación conectada está siendo utilizada por una aplicación externa, la vista o métrica insertada no se puede mostrar después de deshabilitar la aplicación conectada. Para obtener más información, consulte [Efectos de deshabilitar o eliminar una aplicación conectada o eliminar un secreto](#effects) a continuación.
    
    ![Un formulario que muestra dos códigos de cliente generados aleatoriamente.](/tableau/current/es-es/online/es-es/Img/connectedapp_details.png)

### Efectos de deshabilitar o eliminar una aplicación conectada o eliminar un secreto

Para mostrar el contenido insertado a su usuario o para habilitar el acceso a la API de REST a través de una aplicación conectada, la aplicación conectada debe habilitarse y se debe generar su secreto. Si la aplicación conectada se está utilizando en su aplicación externa y está deshabilitada o eliminada, o su secreto eliminado o reemplazado, los usuarios recibirán un error 403.

Para evitar este problema, asegúrese de que la aplicación de conexión esté habilitada y que JWT esté usando el valor y el ID secreto correctos.

### Nivel de acceso (solo para insertar flujos de trabajo)

Puede seleccionar uno o dos tipos de proyectos al configurar un nivel de acceso de una aplicación conectada. El nivel de acceso controla qué contenido se puede incrustar.

- **Todos los proyectos:** Esta opción permite insertar el contenido de todos los proyectos.
- **Un solo proyecto:** Esta opción permite insertar solo el contenido del proyecto especificado. Si el proyecto especificado contiene proyectos anidados, la insertación de contenido en esos proyectos anidados no está habilitada.

**Acerca de los proyectos múltiples**

A partir de febrero de 2024 (Tableau 2024.1), puede habilitar el contenido en varios proyectos para una aplicación conectada utilizando únicamente la API de REST de Tableau. Para especificar qué proyectos, utilice los "ID de proyecto" en los métodos[Crear una aplicación conectada](https://help.tableau.com/current/api/rest_api/es-es/REST/rest_api_ref_connected_app.htm#create_connectedapp) o [Actualizar una aplicación conectada](https://help.tableau.com/current/api/rest_api/es-es/REST/rest_api_ref_connected_app.htm#update_connectedapp).

**Nota:** Cuando se configuran varios proyectos para la aplicación conectada, Tableau muestra **Múltiples proyectos** para el nivel de acceso de la aplicación conectada. Si selecciona Solo un proyecto o Todos los proyectos y actualiza la aplicación conectada, la opción "Múltiples proyectos" ya no estará visible. Si necesita volver a configurar la aplicación conectada para varios proyectos, debe utilizar la API de REST.

### Reglas de lista de dominios permitidos (solo flujos de trabajo integrados)

La lista de permisos de dominio de la aplicación conectada le permite restringir el acceso al contenido insertado de Tableau a todos los dominios o algunos dominios; o excluir algunos dominios o bloquear todos los dominios.

**Importante:** Recomendamos utilizar la lista de dominios admitidos como práctica recomendada de seguridad para garantizar que el contenido de Tableau solo se inserte en las ubicaciones que usted permita.

#### Opciones de dominio

Puede seleccionar una de las dos opciones al configurar la lista de permisos de dominio de una aplicación conectada:

- **Todos los dominios:** como opción predeterminada, esta opción permite el acceso sin restricciones al contenido insertado.
- **Solo dominios específicos:** esta opción le brinda la posibilidad de reducir el alcance del acceso al contenido insertado. Si usa esta opción, siga las reglas de formato especificadas en la siguiente sección, [Formato de dominio](#domain_formatting).

#### Formato de dominio

En el cuadro de texto de la lista de dominios permitidos, puede indicar uno o más dominios usando los ejemplos de formato siguientes.

**Nota:** Las reglas de formato de dominio también se aplican cuando se utilizan los [métodos de la aplicación conectada](https://help.tableau.com/current/api/rest_api/en-us/REST/rest_api_ref_connected_app.htm) en la API de REST de Tableau.

A continuación, se muestran algunos ejemplos de formato basados en situaciones habituales:

<table style="width: 90%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');margin-left: 0;margin-right: auto;" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">Para especificar...</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">Ejemplo</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="font-weight: bold;">Insertar acceso</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Rango de dominios</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">*.myco.com</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Se puede acceder al contenido insertado desde todos los subdominios en myco.com.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Todos los puertos</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">myco.com:*</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Se puede acceder al contenido insertado desde todos los puertos en myco.com.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Puerto específico</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">myco.com:8080</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Se puede acceder al contenido insertado desde el puerto 8080 en myco.com, exclusivamente.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Múltiples dominios discretos</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">myco.com<br>events.myco.com<br>ops.myco.com<br></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>Se puede acceder al contenido insertado desde los tres dominios.</p><p><b>Nota:</b> Al especificar varios dominios, escriba cada dominio en una nueva línea o separe los dominios con un espacio. Para la API de REST, los dominios deben estar separados por un espacio.</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Solo tráfico seguro</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">https://</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Se puede acceder de forma segura al contenido insertado independientemente del dominio.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Tráfico seguro a todos los puertos para una variedad de dominios</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Disponible en: https://*myco.com:*</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Se puede acceder de forma segura al contenido insertado desde todos los puertos de los subdominios en myco.com.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Sin dominios</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">[no domains]</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">El acceso al contenido insertado está bloqueado.</td></tr></tbody></table>

### Problemas conocidos (solo para insertar flujos de trabajo)

Hay un par de problemas conocidos al usar aplicaciones conectadas que se tratarán en una versión futura.

- **Funciones de la barra de herramientas:** cuando el contenido incrustado tenga definido el parámetro de la barra de herramientas, no todas las funciones de la barra de herramientas funcionarán. Para solucionar este problema, le recomendamos que oculte el parámetro de la barra de herramientas como en el siguiente ejemplo.
    
    <tableau-viz id='tab-viz' src='https://online.tableau.com/t/<your\_site>/...'
    	toolbar='hidden'>
    </tableau-viz>

- **Fuentes de datos publicadas:** las fuentes de datos publicadas que se hayan configurado para Preguntar al usuario las credenciales de la base de datos no se mostrarán. Para solucionar este problema, si es posible, recomendamos a los propietarios de fuentes de datos que incorporen sus credenciales de base de datos.

- **Objetos de Pregunte a los datos en dashboards insertados:** Los objetos de Pregunte a los datos en dashboards insertados no se cargarán. (En febrero de 2024 (Tableau 2024.1), Tableau retiró Pregunte a los datos.).
- **Métricas y listas de admisión de dominios:** las vistas de métricas integradas se mostrarán a pesar de las restricciones de acceso que pueden especificarse en las listas de permitidos de dominios de las aplicaciones conectadas. **Nota:** Los datos de métricas a los que se accede desde las barras de herramientas de las vistas insertadas funcionarán como se esperaba. (En octubre de 2023 \[Tableau 2023.3\], Tableau eliminó la capacidad de insertar métricas).

## Solución de problemas

Puede consultar [Solucionar problemas de aplicaciones conectadas: Confianza directa](https://help.tableau.com/current/online/es-es/connected_apps_troubleshoot.htm) para ver errores que puedan estar asociados con la aplicación conectada y pasos sugeridos para solucionar problemas.