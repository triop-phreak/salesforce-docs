---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e331d645c2770cc8a2949ff4de87219f6fc088e54f1915a24c3d374fd40d6113
title: Activar IA en Tableau para su sitio
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/online/setup_tabAI_site_setting.md
canonical_url: https://help.tableau.com/current/online/es-es/setup_tabAI_site_setting.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c79876cb7c7a0f05adb733aa35fe07573f1b296b4528c2acdb5c89032a9a51e7
description: Turn on AI in Tableau for your Tableau Cloud site.
products:
  - Tableau Cloud
---
[Saltar al contenido principal](#main-content)

# Activar la IA en su sitio de Tableau Cloud

> [!WARNING]
> 
> A partir del 14 de octubre de 2025, Data Cloud pasará a llamarse Data 360. Durante esta transición, es posible que vea referencias a Data Cloud en nuestra aplicación y documentación. Si bien el nombre es nuevo, la funcionalidad y el contenido permanecen sin cambios.

IA en Tableau lleva la IA generativa de confianza a toda la plataforma de Tableau.IA en Tableau puede mejorar su análisis de datos sugiriendo pasos para ayudarle a limpiar los datos en flujos de Tableau Prep, crear cálculos para los flujos de Tableau Prep o para crear una visualización, recomendar preguntas interesantes para explorar sus datos, resumir métricas clave, crear visualizaciones atractivas directamente desde sus conjuntos de datos y ayudarle a explorar y obtener información en dashboards.

IA en Tableau funciona con IA generativa y hereda la [Capa de confianza de Einstein](https://help.tableau.com/current/tableau/es-es/tableau_gai_einstein_trust_layer.htm) y controles de seguridad.Para obtener más información sobre IA en Tableau, consulte [IA en Tableau](https://help.tableau.com/current/tableau/es-es/about_tableau_gai.htm).Para obtener información general sobre la IA generativa de Einstein, consulte [Acerca de la IA generativa de Einstein](https://help.salesforce.com/s/articleView?id=ai.generative_ai_about.htm&type=5) en la ayuda de Salesforce.

Este tema incluye procedimientos para cuatro escenarios diferentes y lo guía a través de los pasos necesarios para configurar la inteligencia artificial para su uso en Tableau Cloud en cada uno de esos escenarios.Los pasos que se deben seguir dependen de lo que esté intentando hacer:

- **Probar la IA gratis**: Si ya es cliente de Tableau Cloud, pero no tiene Tableau+, puede iniciar una prueba de 60 días de determinadas funcionalidades de Tableau Agent.Para obtener más información, consulte [Probar Tableau Agent en un sitio existente](#Try-AI-Discover).
- **Clientes de prueba:** Si está usando IA en Tableau con una versión de prueba, consulte las instrucciones que aparecen más adelante en este tema: [Activar la IA en Tableau con una prueba del sitio nuevo de Tableau Cloud](#GenAI_trial).
- **Clientes de Tableau Pulse:** Los administradores de Tableau Cloud pueden activar resúmenes de información y una mejor coincidencia semántica para Ask Q&A en Tableau Pulse.Para obtener más información, consulte [IA en Tableau para Tableau Pulse](https://help.tableau.com/current/online/es-es/pulse_set_up.htm#tableau-ai-in-tableau-pulse).
- **Clientes de Tableau Cloud+ y Tableau+:** Los clientes de Tableau Cloud+ y Tableau+ pueden configurar Tableau Agent en Pulse, así como otras funcionalidades de IA generativa y Tableau Agent.Estas funcionalidades requieren pasos de configuración adicionales en Salesforce y se describen en [Configurar sitios de Tableau Cloud para IA](#GenAI_config_SF_Tab).

**Acceder a Tableau Agent en otras aplicaciones**

- **Tableau Desktop** (versión 2025.1 y posteriores): los usuarios que hayan iniciado sesión en un sitio de Tableau Cloud con Tableau Cloud+ o Tableau+ con IA habilitada podrán acceder a Tableau Agent y configurar los ajustes de Tableau Agent para dashboards (versión 2026.2.4 y posteriores).Para obtener más información, consulte[Crear vistas y explorar datos con Tableau Agent](https://help.tableau.com/current/pro/desktop/es-es/desktop_einstein.htm) en la Ayuda de Tableau Desktop y Creación web.
- **Tableau Prep** (a partir de la versión 2025.2): Los usuarios de Tableau Prep que hayan iniciado sesión en un sitio de Tableau Cloud con Tableau Cloud+ o Tableau+ con IA habilitada podrán acceder a Tableau Agent en Tableau Prep Builder y en Tableau Cloud para la creación web de Tableau Prep para ayudar a limpiar y transformar sus datos.Para obtener más información sobre esta funcionalidad, consulte [Crear flujos de Tableau Prep con Tableau Agent](https://help.tableau.com/current/prep/es-es/prep_einstein.htm) en la ayuda de Tableau Prep.
- **Tableau Server** (versión 2025.3 y posteriores): use Tableau Agent cuando se conecte a Tableau Server con IA habilitada.Para obtener información sobre cómo usar Tableau Agent con Tableau Server, consulte [Activar IA en su sitio de Tableau Server](https://help.tableau.com/current/server/es-es/sites_gai_server.htm).

## Requisitos previos para habilitar la IA en Tableau Cloud

**Nota**: IA en Tableau no está disponible para usuarios de Government Cloud.

Los clientes de Tableau Cloud tienen algunas opciones para configurar la IA generativa en sus sitios.Los pasos necesarios dependen de las funcionalidades a las que tenga acceso y desee utilizar.

- Las funciones de Tableau Pulse, como los resúmenes de información y una mejor coincidencia semántica para Ask Q&A, deben activarse en la configuración del sitio de Tableau Cloud, pero no requieren que inicie sesión en una organización de Salesforce.
- Tableau Agent en Pulse debe estar activado en la configuración del sitio de Tableau Cloud y también requiere una conexión a una organización de Salesforce.Para obtener más información, consulte [Configurar sitios de Tableau Cloud para IA](#GenAI_config_SF_Tab) e [IA en Tableau para Tableau Pulse](https://help.tableau.com/current/online/es-es/pulse_set_up.htm#tableau-ai).
- Para utilizar la IA generativa con otras funcionalidades como la creación web de Tableau Cloud, Tableau Prep y Tableau Catalog, debe tener Tableau Cloud+ o Tableau+ y es necesaria la configuración tanto en Tableau como en Salesforce.Para obtener instrucciones, consulte [Configurar sitios de Tableau Cloud para IA](#GenAI_config_SF_Tab).Para activar IA en Tableau para estas funcionalidades, necesitará lo siguiente:
    
    - Un sitio de Tableau Cloud con Tableau Cloud+ o Tableau+.Para obtener más información, consulte [Acerca de Tableau Cloud+ Edition](https://help.tableau.com/current/online/es-es/to_tab_cloud_plus_features.htm) o [Acerca de Tableau+](https://help.tableau.com/current/online/es-es/to_tab_plus_features.htm)
    - Una organización de Salesforce que tiene configurada la IA generativa de Einstein.Cuando adquiera Tableau Cloud+ o Tableau+, se le proporciona una organización de Salesforce si no tiene una, pero deberá configurarla para la IA generativa de Einstein.Las instrucciones a continuación le guiarán a través de este proceso.
    - Una instancia de Data Cloud.Cuando compra Tableau Cloud+ o Tableau+, se proporciona una instancia de Data Cloud si aún no tiene una.
    - Los permisos y credenciales adecuados para Tableau y Salesforce.Estas se explican a continuación.
    
    Para obtener instrucciones completas, visite [Configurar sitios de Tableau Cloud para IA](#GenAI_config_SF_Tab).

### Los permisos y credenciales para conectar Tableau y Salesforce

Para conectar su organización de Salesforce a su sitio de Tableau, necesitará credenciales de usuario con los siguientes roles y permisos:

- **Tableau**: _Administrador del sitio de Tableau Cloud (Explorer o Creator)._Para obtener más información sobre como establecer los roles en el sitio y sus permisos, consulte [Establecer los roles en el sitio de los usuarios](https://help.tableau.com/current/online/es-es/users_site_roles.htm).
- **Salesforce**: permiso _Personalizar perfil de la aplicación._Para obtener más información sobre este permiso, consulte [Capacidades del usuario con permiso de perfil "Personalizar aplicación"](https://help.salesforce.com/s/articleView?id=000386451&type=1) en la ayuda de Salesforce.
    
    Si recibe el error “API\_CURRENTLY\_DISABLED: la API está deshabilitada para este usuario” cuando intenta conectarse a su organización de Salesforce, verifique el perfil de usuario en Sistema > Permisos del sistema y asegúrese de que está marcada la vasilla API habilitada.

**Nota**: Cuando la organización de Salesforce está aprovisionada para clientes de Tableau Cloud+ o Tableau+, el usuario administrador que se crea ya debe tener asignado el permiso Personalizar aplicación.Para obtener más información sobre este permiso, consulte [Permisos personalizados](https://help.salesforce.com/s/articleView?id=sf.custom_perms_overview.htm&type=5), y [Otorgar permisos en configuraciones personalizadas](https://help.salesforce.com/s/articleView?id=sf.cs_grant_permission.htm&type=5) en la ayuda de Salesforce.

## Configurar sitios de Tableau Cloud para IA

Para aprovechar al máximo la IA generativa en Tableau, debe realizar cambios de configuración tanto en Salesforce como en su sitio de Tableau Cloud.Este es un proceso de varios pasos y los siguientes procedimientos describen cómo hacerlo.Estas opciones están disponibles para los clientes de Tableau.

En pocas palabras, la configuración incluye dos partes principales: configurar la IA generativa de Einstein en Salesforce y luego configurarla en su sitio de Tableau Cloud.

**Nota**: Si ya tiene una instancia de Salesforce con Tableau+, deberá trabajar con su administrador de Salesforce para garantizar una configuración adecuada de la organización de Salesforce.Una vez que el administrador de Salesforce haya completado la configuración de la organización de Salesforce, puede proporcionar un conjunto de credenciales para un usuario de Salesforce con los permisos necesarios al administrador de Tableau.El administrador de Tableau puede usar esas credenciales para habilitar la conexión de IA en Tableau y esa organización de Salesforce.

A continuación se presenta un resumen de estos pasos, seguido de instrucciones detalladas:

- Configurar la IA generativa de Einstein en Salesforce:
    
    [Paso 1: Activar su organización de Salesforce](#GenAI_activate_SForg).
    
    [Paso 2: Configurar un usuario arquitecto de Data Cloud](#setup_dc_permissions).
    
    [Paso 3: Habilitar Data Cloud](#GenAI_enable_DC).
    
    [Paso 4: Configurar su organización de Salesforce](#configure_SF_org).

- [Configurar IA en Tableau](#GenAI_config_Tab)

### Configurar la IA generativa de Einstein en Salesforce

Para configurar la IA generativa de Einstein para su organización de Salesforce, complete los siguientes pasos.

#### Paso 1: Activar su organización de Salesforce

Una vez completada su compra, Salesforce le enviará por correo electrónico una invitación para activar su nueva organización de Salesforce si no tiene una.Su activación aprovisionará su organización de Salesforce y finalizará la creación de su usuario de organización de Salesforce.

**Nota**: Si proporcionó una organización de Salesforce existente, hable con su administrador de Salesforce para activar Data Cloud y la IA generativa de Einstein.Si su organización está configurada como Data Cloud One Companion, deberá realizar los pasos de Configuración de IA generativa en la organización doméstica a la que está conectada.Para obtener más información, consulte [Data Cloud One](https://help.salesforce.com/s/articleView?id=data.c360_a_data_cloud_one.htm&type=5) en la ayuda de Salesforce.

#### Paso 2: Configurar un usuario arquitecto de Data Cloud

Para activar Data Cloud, debe tener el conjunto de permisos Arquitecto de Data Cloud.Si no encuentra Configuración de Data Cloud en el menú de configuración, complete los pasos de esta sección.De lo contrario, continúe con la siguiente sección para activar Data Cloud.

Para obtener más información sobre los conjuntos de permisos de Data Cloud, consulte [Conjuntos de permisos estándar de Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_userpermissions.htm&type=5) en la ayuda de Salesforce.

![El menú de configuración de Salesforce.](/tableau/current/es-es/online/es-es/Img/tab_gai_data_cloud_setup2.png)

##### Agregar el conjunto de permisos de arquitecto de Data Cloud a un usuario

1. En la esquina superior derecha, seleccione el icono Configuración![Icono de engranaje de configuración de Salesforce](/tableau/current/es-es/online/es-es/Img/tab_gai_sf_setup_icon_19x20.png).
2. Seleccione Configuración en el menú desplegable.
    
    ![La opción del menú de configuración de Salesforce.](/tableau/current/es-es/online/es-es/Img/tab_gai_data_cloud_setup3.png)
3. En el cuadro Búsqueda rápida, escriba Usuarios, luego seleccione **Usuarios** en los resultados.
    
    ![El menú de configuración de usuarios](/tableau/current/es-es/online/es-es/Img/tab_gai_sf_setup_users.png)
4. Enla página Usuarios, seleccione el usuario que debe tener permisos de Data Cloud.Haga clic en el Nombre de usuario, Alias, o Nombre de usuario para abrir y editar el perfil de usuario.
    
    ![Página de lista de usuarios administradores en Salesforce.](/tableau/current/es-es/online/es-es/Img/tab_gai_sf_setup_user_list.png)
5. Para ver los conjuntos de permisos asignados al usuario, en la página de perfil de usuario, pase el cursor sobre Asignaciones de conjuntos de permisos y seleccione Editar asignaciones.Si el usuario ya tiene asignado el conjunto de permisos Arquitecto de Data Cloud o Administrador de marketing de Data Cloud, se mostrará en los primeros 5 conjuntos de permisos.
    
    ![](/tableau/current/es-es/online/es-es/Img/tab_gai_sf_setup_user_permissions.png)
6. En la página Conjuntos de permisos, seleccione el permiso Arquitecto de Data Cloud en Conjuntos de permisos disponibles y, después seleccione la flecha Agregar para agregarlo a los Conjuntos de permisos habilitados.Luego seleccione Guardar.
    
    ![La página Conjuntos de permisos en Salesforce.](/tableau/current/es-es/online/es-es/Img/tab_gai_sf_setup_add_permissions.png)

Ahora debería ver Configuración de Data Cloud en el menú Configuración.

![Menú Configuración de Salesforce con la opción de menú Configuración de Data Cloud resaltada](/tableau/current/es-es/online/es-es/Img/tab_gai_data_cloud_setup.png)

#### Paso 3: Habilitar Data Cloud

Habilite Data Cloud en su organización de Salesforce aprovisionada.Los usuarios deben tener el conjunto de permisos Arquitecto de Data Cloud asignado para habilitar Data Cloud.Para obtener más información sobre cómo configurar Data 360 en Salesforce, consulte [Configuración y activación de Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_setup_provision.htm&type=5) en la ayuda de Salesforce.

1. Inicie sesión en su organización de Salesforce en Salesforce.
2. En la esquina superior derecha, seleccione el icono Configuración![Icono de engranaje de configuración de Salesforce](/tableau/current/es-es/online/es-es/Img/tab_gai_sf_setup_icon.png).
3. Seleccione Configuración de Data Cloud en el menú desplegable.Si no ve esta opción, es posible que sus usuarios no tengan configurados los permisos de Data Cloud.Si este es el caso, siga los pasos que se indican en [Paso 2: Configurar un usuario arquitecto de Data Cloud](#setup_dc_permissions).
    
    ![Menú Configuración de Salesforce con la opción de menú Configuración de Data Cloud resaltada](/tableau/current/es-es/online/es-es/Img/tab_gai_data_cloud_setup.png)
4. En la página Configuración de Data Cloud, en la esquina inferior izquierda, seleccione Empezar para comenzar a aprovisionar Data Cloud en su organización.Esto puede tardar unos minutos.
    
    ![Página de configuración de Data Cloud en la organización de Salesforce.](/tableau/current/es-es/online/es-es/Img/tab_gai_sf_setup_datacloud.png)

El proceso se ejecuta automáticamente.Una vez completada, su página se tendrá un aspecto similar al de la página siguiente.

![La pantalla de bienvenida a Data Cloud una vez completada la configuración inicial.](/tableau/current/es-es/online/es-es/Img/tab_gai_sf_setup_datacloud2.png)

#### Paso 4: Configurar su organización de Salesforce

Configure su organización de Salesforce para activar la IA generativa de Einstein.La configuración de Data Cloud debe estar completa antes de poder activar Capa de confianza de Einstein, configurar el enmascaramiento de datos y activar la recopilación y el almacenamiento de datos de IA generativa de Einstein.

Deberá hacer lo siguiente:

- Active IA generativa de Einstein para sincronizar Einstein y Data Cloud y utilizar las funciones de IA generativa.
- Configure Einstein Trust y el enmascaramiento de datos para la información de identificación personal (PII).
- (opcional) Active la recopilación y el almacenamiento de datos de Einstein para almacenar sus datos de auditoría y comentarios de IA generativa de Einstein en Data Cloud.

Para obtener más información, consulte [Configurar la IA generativa de Einstein](https://help.salesforce.com/s/articleView?id=ai.generative_ai_enable.htm&type=5) en la ayuda de Salersforce.

##### Habilitar Einstein

1. En su organización de Salesforce, si aún no está en la página Configuración, seleccione el icono Configuración![Icono de engranaje de configuración de Salesforce](/tableau/current/es-es/online/es-es/Img/tab_gai_sf_setup_icon.png) en la esquina superior derecha de la página.Después, seleccione Configuración en el menú desplegable.
2. En el cuadro de búsqueda rápida de configuración, escriba Configuración de Einstein y seleccione Configuración de Einstein en los resultados.
    
    ![](/tableau/current/es-es/online/es-es/Img/tab_gai_sf_setup_einstein.png)
3. Active la opción Habilitar Einstein.

![Cuadro de diálogo Configuración de Einstein con opciones para habilitar la IA generativa, la confianza y la auditoría de Einstein](/tableau/current/es-es/online/es-es/Img/tab_gai_sf_einstein_setup.png)

##### Configurar la Capa de confianza de Einstein

La Capa de confianza de Einstein identifica y enmascara información confidencial en los mensajes antes de enviarlos al modelo de lenguaje grande (LLM).La Capa de confianza de Einstein utiliza el enmascaramiento de datos para proteger los datos confidenciales, como la información de identificación personal (PII), para que no se expongan a LLM externos.Complete este paso para generar confianza en su IA generativa y personalizar los controles de privacidad de datos que están integrados en la experiencia del usuario final.

**Nota**: La configuración de Data Cloud debe estar completa antes de poder activar Capa de confianza de Einstein y configurar el enmascaramiento de datos.

1. En la página Configuración de Einstein, en la sección Configurar los ajustes de Capa de confianza de Einstein, seleccione Ir a Capa de confianza de Einstein.
2. En la página Capa de confianza de Einstein, active Enmascaramiento de datos de modelos grandes de lenguaje y configure las opciones de enmascaramiento de PII para su organización.
    
    ![Página de configuración de enmascaramiento de PII y Capa de confianza de Einstein.](/tableau/current/es-es/online/es-es/Img/tab_gai_sf_setup_trust_pii.png)
    
    ![](/tableau/current/es-es/online/es-es/Img/tab_gai_sf_setup_trust_pii_2.png "Configuración de enmascaramiento de PII de Capa de confianza de Einstein.")

##### Activar la recopilación y el almacenamiento de datos de IA generativa de Einstein

Realice un seguimiento del uso de IA generativa en su organización de Salesforce y asegúrese de que su uso cumpla con sus directivas de seguridad, privacidad, normativas y gobernanza de IA.Esta funcionalidad puede consumir créditos de Data Cloud.Para obtener más información consulte [Uso de IA en Tableau](https://help.tableau.com/current/tableau/es-es/tableau_gai_usage.htm).

**Nota**: La configuración de Data Cloud debe estar completa antes de poder activar la recopilación y el almacenamiento de datos de IA generativa de Einstein.

1. En el cuadro de búsqueda rápida de configuración, escriba Auditoría de Einstein y seleccione Configuración de auditoría, análisis y supervisión de Einstein en los resultados.
    
    ![Cuadro de búsqueda rápida de configuración de organización de Salesforce que busca la página de comentarios de Einstein.](/tableau/current/es-es/online/es-es/Img/tab_gai_sf_setup_feedback.png)
2. En la página Configuración de auditoría, análisis y supervisión de Einstein, active Auditoría y comentarios.Pueden pasar algunas horas antes de que los datos de auditoría de IA generativa de Einstein estén disponibles en Data Cloud.
    
    ![Página de comentarios de Einstein en la organización de Salesforce.](/tableau/current/es-es/online/es-es/Img/tab_gai_sf_setup_feedback2.png)

### Configurar IA en Tableau

Active la funcionalidad de IA generativa para funcionalidades específicas en Tableau Cloud siguiendo los procedimientos que aparecen a continuación.Para algunas funcionalidades, puede optar por activarlo para un único grupo de usuarios o para todos los usuarios de su sitio.Para obtener más información, consulte [Activar IA en Tableau para usuarios de un grupo](#AI_user_groups).

**Nota:** Esta funcionalidad utiliza IA generativa, que se basa en Einstein Trust Layer. Sus datos se mantienen seguros y protegidos a través de controles de datos y privacidad que se integran perfectamente en la experiencia del usuario. Para obtener más información, consulte [Einstein Trust Layer](https://help.tableau.com/current/tableau/es-es/tableau_gai_einstein_trust_layer.htm).

1. Inicie sesión en Tableau Cloud como administrador de sitio.
2. En el sitio donde desea habilitar las funcionalidades de IA generativa, haga clic en Configuración.
3. (Opcional) En el menú Configuración de IA por funcionalidad, seleccione la sección Acciones![Menú Acciones.](/tableau/current/es-es/online/es-es/Img/tab_gai_site_setting_actions_menu_24x13.png)y seleccione Activar junto a Tableau Pulse: resume información clave sobre métricas y Tableau Pulse: obtiene mejores coincidencias semánticas en información en cualquier idioma al hacer preguntas.Estas capacidades no requieren una organización de Salesforce.
4. Inicie sesión en su organización de Salesforce.
    
    - Seleccione Conectar a Salesforce.
    - En la página Iniciar sesión|Salesforce, escriba las credenciales de usuario de Salesforce para la organización de Salesforce.
        
        - A su ID de usuario se le debe asignar el permiso Personalizar perfil de aplicación.Para obtener más información, consulte [Capacidades del usuario con permiso de perfil "Personalizar aplicación"](https://help.salesforce.com/s/articleView?id=000386451&type=1) en la ayuda de Salesforce.
        - Su organización de Salesforce debe tener activada la IA generativa de Einstein.
        
        ![Página de inicio de sesión de Salesforce con campos para nombre de usuario y contraseña y un botón azul Iniciar sesión.](/tableau/current/es-es/online/es-es/Img/tab_gai_site_login_sf.png)
    - En la página Permitir acceso, haga clic en Permitir.
    - Después de conectarse a su organización de Salesforce, también puede editar, probar o eliminar su conexión según sea necesario.
        
        ![Configuración del sitio de IA en Tableau que muestra la sección Conectar.](/tableau/current/es-es/online/es-es/Img/tab_gai_site_setting_agent_cloud_connect.png)
5. Para cada funcionalidad de IA en Tableau que desee activar, seleccione el menú Acciones ![Menú Acciones](/tableau/current/es-es/online/es-es/Img/tab_gai_site_setting_actions_menu.png)y, a continuación, seleccione Activar.Seleccione una de las funcionalidades siguientes:
    
    - Tableau Agent en Pulse: Descubrir información más detallada con análisis conversacional: Permita a los usuarios explorar grupos de métricas mediante Tableau Agent en Pulse.Tableau Agent en Pulse utiliza algoritmos estadísticos para examinar métricas agrupadas y descubrir información que sea relevante, interesante y que valga la pena investigar.Para obtener más información sobre esta funcionalidad, consulte [Activar Tableau Agent en Pulse](https://help.tableau.com/current/online/es-es/pulse_set_up.htm#turn-on-enhanced-qa-discover-in-tableau).
        
        **Nota:** Enhanced Q&A (Descubrir) ha cambiado de nombre a Tableau Agent en Pulse.La funcionalidad sigue siendo la misma.Solo ha cambiado el nombre.
    - Tableau Agent en la creación: crear visualizaciones o completar tareas mediante una interfaz de usuario conversacional: para permitir a los usuarios crear visualizaciones y crear y comprender cálculos con la ayuda de Tableau Agent en la creación web de Tableau Cloud y en Tableau Desktop (versión 2025.1 y posteriores).Para obtener más información sobre Tableau Agent, consulte [Explorar los datos con Tableau Agent](https://help.tableau.com/current/online/es-es/web_author_einstein.htm).
    - Tableau Agent para dashboards: ofrece resúmenes e información de dashboards y permite a los usuarios hacer preguntas sobre sus datos utilizando lenguaje natural. Permita que los consumidores de dashboards obtengan rápidamente una descripción general o información sobre sus dashboards, así como consultar la fuente de datos subyacente para hacer preguntas sobre sus datos.Los autores de dashboards pueden controlar el acceso a estas capacidades, así como configurar qué hojas de trabajo e información incluir.Para obtener más información, consulte [Tableau Agent para dashboards](https://help.tableau.com/current/pro/desktop/es-es/dashboard_narratives_overview.htm).
        
        **Nota**: Tableau Agent para dashboards requiere que los usuarios tengan la capacidad de permisos Acceso de IA y Consulta de datos completos en todos los libros de trabajo en los que quieran usar Tableau Agent.El permiso Consulta de datos completos garantiza que el agente tenga acceso a los datos subyacentes necesarios para funcionar.Como administrador, también puede configurar una opción para permitir que los usuarios soliciten permisos de acceso directamente en Tableau Agent.Para obtener más información, consulte [Permitir que los usuarios soliciten permisos para acceder a Tableau Agent para dashboards](#request_permissions) y [Permisos](https://help.tableau.com/current/online/es-es/permissions.htm#DashboardAgent).
    - Tableau Agent en Tableau Prep puede recomendar pasos para limpiar y transformar sus datos: permita a los usuarios limpiar sus datos, crear campos calculados y crear flujos con la ayuda de Tableau Agent.Esta funcionalidad está disponible en la creación web de Tableau Prep en Tableau Cloud y en Tableau Prep Builder (versión 2025.2 y posteriores).Para obtener más información sobre Tableau Agent en Tableau Prep, consulte [Crear flujos de Tableau Prep con Tableau Agent](https://help.tableau.com/current/prep/es-es/prep_einstein.htm).
    - Tableau Agent en Tableau Catalog: borradores de descripciones de recursos para permitir a los usuarios generar automáticamente descripciones para fuentes de datos, libros de trabajo y tablas.Para obtener más información sobre la IA generativa en Tableau Catalog, consulte [Administrar contenido web](https://help.tableau.com/current/pro/desktop/es-es/qs_content_page.htm).
    - Tableau Knowledge: Gestionar y optimizar el conocimiento empresarial para mejorar la precisión del agente de inteligencia artificial: utilice Tableau Knowledge para crear gráficos de información conectados que combinen contenido de confianza de Tableau Cloud (libros de trabajo, fuentes de datos, hojas) con el contexto organizativo y las preferencias empresariales.Para obtener más información, consulte Acerca de Tableau Knowledge.
        
        ![Sección de configuración del sitio IA en Tableau que muestra la lista de funcionalidades de inteligencia artificial disponibles.](/tableau/current/es-es/online/es-es/Img/tab_gai_site_setting_agent_264.1.png)

#### Activar IA en Tableau para usuarios de un grupo

Puede activar las funcionalidades de IA en Tableau para un único grupo de usuarios o para todos los usuarios de su sitio.Actualmente, esta opción está disponible para Tableau Agent en Pulse (funcionalidades seleccionadas), Tableau Agent en Creación y las funcionalidades de Tableau Agent en Tableau Prep.Para aprender a crear un grupo de usuarios para estas funcionalidades de IA en Tableau, consulte [Crear un grupo y añadirle usuarios](https://help.tableau.com/current/online/es-es/to_add_users_groups.htm).

1. En IA en Tableau, seleccione el menú Acciones![Menú Acciones.](/tableau/current/es-es/online/es-es/Img/tab_gai_site_setting_actions_menu_24x13.png)para la funcionalidad en la que desea establecer el acceso grupal.
2. Si la funcionalidad no está activada, seleccione Activar.
3. Seleccione el menú Acciones![Menú Acciones.](/tableau/current/es-es/online/es-es/Img/tab_gai_site_setting_actions_menu_24x13.png)de nuevo y, a continuación, seleccione Seleccionar grupo de usuarios.
    
    ![Seleccione el menú Acciones de grupo de usuarios.](/tableau/current/es-es/online/es-es/Img/tab_gai_site_setting_actions_group_menu.png)
4. En el cuadro de diálogo Seleccionar grupo de usuarios, seleccione un solo grupo de usuarios y, a continuación, haga clic en Aplicar.Solo los usuarios de este grupo de usuarios podrán acceder a Tableau Agent para el área de funcionalidades seleccionada.Los demás usuarios pueden hacer clic en el icono de Tableau Agent, pero recibirán un error de permisos.
    
    ![Cuadro de diálogo Seleccionar grupo de usuarios.](/tableau/current/es-es/online/es-es/Img/tab_gai_site_setting_select_user_groups.png)
5. Haga clic en Guardar en la parte superior de la página para guardar la configuración del sitio.

#### Permitir que los usuarios soliciten permisos para acceder a Tableau Agent para dashboards

Para usar Tableau Agent para dashboards, los usuarios deben tener concedidos ambos permisos, Acceso de IA y Consulta de datos completos, en el libro de trabajo.Puede permitir que los usuarios que abran Tableau Agent sin estos permisos los soliciten directamente desde la vista de dashboard.Cuando está habilitado, el usuario verá una opción para Solicitar acceso al abrir Tableau Agent en un dashboard.Se envía un correo electrónico de solicitud de acceso al propietario del contenido o al propietario del proyecto, quien luego puede otorgarle los permisos necesarios.

1. Inicie sesión en su sitio de Tableau Cloud como administrador de sitio.
2. En el panel de navegación, haga clic en Configuración.
3. En la pestaña General, desplácese hasta la sección Solicitar acceso a las funcionalidades de inteligencia artificial.
4. Seleccione la casilla de verificación Permitir que los usuarios soliciten permisos de acceso a inteligencia artificial y consulta de datos completos.
    
    ![Cuadro de diálogo Configuración del sitio para habilitar la opción Solicitar acceso para funcionalidades de inteligencia artificial.](/tableau/current/es-es/online/es-es/Img/tab_gai_dashboard_site_settings_request_access.png)
5. En la parte superior o inferior de la página Configuración, haga clic en Guardar.

## Activar la IA en Tableau con una prueba del sitio nuevo de Tableau Cloud

Puede probar IA en Tableau en un nuevo sitio de Tableau registrándose para obtener una prueba gratuita de Tableau Cloud.Para iniciar su prueba, [complete este formulario de registro](https://www.tableau.com/es-es/products/trial) o póngase en contacto con su ejecutivo de cuentas.Una vez que se registre, recibirá acceso a un nuevo sitio de Tableau Cloud.

Como usuario de prueba, la mayor parte de la configuración recae sobre nosotros.Si bien las solicitudes son gratuitas con la prueba, pueden aplicarse límites a la cantidad de solicitudes que puede realizar por hora.

La nueva versión de prueba de Tableau Cloud incluye las siguientes funcionalidades de IA en Tableau.

- Tableau Agent en Pulse.Los resúmenes de información de Tableau Pulse y la coincidencia semántica de Tableau Pulse al hacer preguntas no requieren Tableau+, por lo que no necesita un sitio de prueba para activar esas funcionalidades.
- Funcionalidades de Tableau Agent en creación web, Tableau Desktop (versión 2025.1 y posteriores) y Tableau Prep Builder (versión 2025.2 y posteriores).
- Tableau Agent para dashboards.

Las siguientes funcionalidades y opciones no están disponibles al utilizar la experiencia de prueba:

- Tableau Agent en Tableau Catalog
- Tableau Knowledge
- Enmascaramiento de datos personalizado
- Registro de auditoría en Data Cloud

> [!TIP]
> 
> **Consejo:** No se puede agregar una versión de prueba de Tableau Agent a un sitio existente.Sin embargo, puede probar Tableau Agent en Pulse en un sitio existente.Para obtener más información, consulte [Probar Tableau Agent en un sitio existente](#Try-AI-Discover).

Para comenzar a utilizar IA en Tableau, complete los siguientes pasos:

1. Inicie sesión en el sitio de prueba de Tableau Cloud como administrador de sitio.
2. Seleccione Configuración.
3. En la sección IA en Tableau, Configuración de AI por funcionalidad, seleccione el menú Acciones![Menú Acciones](/tableau/current/es-es/online/es-es/Img/tab_gai_site_setting_actions_menu.png) y luego seleccione Activar.
    
    **Nota**: Para algunas funcionalidades, puede optar por activarlo para un único grupo de usuarios o para todos los usuarios de su sitio.Para obtener más información, consulte [Activar IA en Tableau para usuarios de un grupo](#AI_user_groups).
    
    ![La página de configuración del sitio de IA en Tableau donde puede activar las funcionalidades de IA para su sitio de prueba.](/tableau/current/es-es/online/es-es/Img/tab_gai_admin_trials_264.1.png)
4. Seleccione una de las funcionalidades siguientes:
    
    - Resúmenes de información de Tableau Pulse: resume información clave para las métricas que siguen los usuarios. Permita que sus usuarios puedan ver sus resúmenes de información personalizados y obtener una descripción general rápida de los cambios importantes en sus métricas.Para obtener más información sobre la IA generativa en Tableau Pulse, consulte [IA en Tableau para Tableau Pulse](https://help.tableau.com/current/online/es-es/pulse_set_up.htm#tableau-ai-in-tableau-pulse).
    - Coincidencia semántica de Tableau Pulse: consigue mejores coincidencias de informaciones en cualquier idioma para Ask Q&A. Permita que los usuarios obtengan los mejores resultados semánticos al utilizar Ask Q&A para explorar una sola métrica, en cualquier idioma.Para obtener más información sobre esta funcionalidad, consulte [Activar mejores coincidencias semánticas para Ask Q&A en Tableau](https://help.tableau.com/current/online/es-es/pulse_set_up.htm#turn-on-better-semantic-matches-for-ask-qa-in-tableau).
    - Tableau Agent en Pulse: Descubrir información más detallada con análisis conversacional. Permita a los usuarios explorar grupos de métricas mediante Tableau Agent en Pulse y descubrir información que sea relevante, interesante y que valga la pena investigar.Para obtener más información sobre esta funcionalidad, consulte [Activar Tableau Agent en Pulse](https://help.tableau.com/current/online/es-es/pulse_set_up.htm#turn-on-enhanced-qa-discover-in-tableau).
    - Tableau Agent en la creación: crear visualizaciones o completar tareas mediante una interfaz de usuario conversacional. Permita a los usuarios crear visualizaciones y crear y comprender cálculos con la ayuda de Tableau Agent.Para obtener más información sobre Tableau Agent en la creación de sitios web de Tableau Cloud, consulte [Explorar los datos con Tableau Agent](https://help.tableau.com/current/online/es-es/web_author_einstein.htm).
    - Tableau Agent para dashboards: ofrece resúmenes e información de dashboards y permite a los usuarios hacer preguntas sobre sus datos utilizando lenguaje natural. Permita que los consumidores de dashboards obtengan rápidamente una descripción general o información sobre sus dashboards, así como consultar la fuente de datos subyacente para hacer preguntas sobre sus datos.Los autores de dashboards pueden controlar el acceso a estas capacidades, así como configurar qué hojas de trabajo e información incluir.Para obtener más información, consulte [Tableau Agent para dashboards](https://help.tableau.com/current/pro/desktop/es-es/dashboard_narratives_overview.htm).Primero debe habilitar esta funcionalidad.
        
        **Nota**: Tableau Agent para dashboards requiere que los usuarios tengan la capacidad de permisos Acceso de IA y Consulta de datos completos en todos los libros de trabajo en los que quieran usar Tableau Agent.El permiso Consulta de datos completos garantiza que el agente tenga acceso a los datos subyacentes necesarios para funcionar.Para obtener más información, consulte [Permisos](https://help.tableau.com/current/online/es-es/permissions.htm#DashboardAgent).
    - Tableau Agent en Tableau Prep sugiere pasos para limpiar y transformar sus datos: permite a los usuarios usar Tableau Agent para ayudarles a limpiar sus datos, crear campos calculados y crear flujos.Esta funcionalidad está disponible en la creación web de Tableau Prep en Tableau Cloud y en Tableau Prep Builder (versión 2025.2 y posteriores).Para obtener más información sobre Tableau Agent en Tableau Prep, consulte [Crear flujos de Tableau Prep con Tableau Agent](https://help.tableau.com/current/prep/es-es/prep_einstein.htm).
5. Navegue hasta un libro de trabajo de Tableau, dashboard o flujo de Tableau Prep y seleccione el icono de Tableau Agent ![Icono de Tableau Agent.](/tableau/current/es-es/online/es-es/Img/tab_gai_desktop_agent_icon.png) para abrir el panel Tableau Agent y escribir una solicitud.En Tableau Prep Builder, los usuarios deben iniciar sesión en el sitio de Cloud con IA en Tableau activado para ver el icono.

**Importante**: Para usar IA en Tableau en su sitio de producción después de que expire su prueba, deberá comprar Tableau Cloud+ o Tableau+, conectarse a una organización de Salesforce que tenga configurada la IA generativa de Einstein y completar los pasos de configuración que se describen anteriormente en este tema.

## Probar Tableau Agent en un sitio existente

Puede probar Tableau Agent en Pulse en su sitio de Tableau existente con la configuración Probar sitio de IA.Esta prueba gratuita dura 60 días y está limitada a Tableau Agent en Pulse.Para obtener más información, consulte [Probar Tableau Agent en Pulse](https://help.tableau.com/current/online/es-es/tableau_gai_trial.htm).Tableau Agent en Pulse se conocía anteriormente como Enhanced Q&A (Descubrir).

> [!TIP]
> 
> **Consejo:** Probar IA para sitios de Tableau existentes no proporciona acceso a Tableau Agent para la creación web o dashboards.Para probar otras funciones de IA en Tableau, debe registrarse para una prueba en un sitio nuevo de Tableau Cloud.Para obtener más información, consulte [Activar la IA en Tableau con una prueba del sitio nuevo de Tableau Cloud](#GenAI_trial).

Si no tiene Tableau+, pero tiene un sitio de Tableau Cloud existente, puede probar Tableau Agent con la configuración del sitio Probar IA.

Puede probar las siguientes funcionalidades de IA en Tableau:

- Tableau Agent en Pulse
- Tableau Agent en Tableau Prep (versión 2026.3.1 y posterior)

Esta prueba gratuita dura 60 días y está limitada solo a estas funcionalidades de Tableau Agent.Tableau Agent en Pulse se conocía anteriormente como Enhanced Q&A (Descubrir).Para obtener más información, consulte [Probar Tableau Agent en Pulse](https://help.tableau.com/current/online/es-es/tableau_gai_trial.htm).Para obtener más información sobre Tableau Agent en Tableau Prep, consulte [Probar Tableau Agent en Prep gratis](https://help.tableau.com/current/prep/es-es/prep_einstein.htm#try-tableau-agent-in-prep-for-free).

### Iniciar la prueba

**Nota**: Antes de comenzar la prueba de Tableau Pulse, asegúrese de que ya esté configurado en su sitio.Para saber cómo activar Tableau Pulse, consulte [Configurar su sitio para Tableau Pulse](https://help.tableau.com/current/online/es-es/pulse_set_up.htm).

No hay forma de pausar la prueba una vez que comienza.Iniciar la prueba activa automáticamente Tableau Agent en Pulse y Tableau Agent en Tableau Prep para su sitio.Puede desactivar funcionalidades individuales una vez que comience la prueba.Pero la prueba continuará durante los 60 días completos.

1. En el panel de navegación de Tableau Cloud, seleccione Configuración.
2. En IA en Tableau > Probar IA, seleccione Iniciar prueba gratuita.
3. En la parte superior de la página de configuración, seleccione Guardar.
    
    ![Configuración del sitio de IA en Tableau para probar la IA gratis.](/tableau/current/es-es/online/es-es/Img/tab_gai_admin_try_AI.png "tab_gai_admin")

No se requiere ninguna configuración adicional para la versión de prueba.IA en Tableau cuenta con la tecnología de la IA generativa de Einstein en Salesforce, pero no necesita conectar su sitio de Tableau a Salesforce durante la duración de la prueba.La versión de prueba se conecta automáticamente a una organización de Salesforce compartida.

### Limitar la prueba a usuarios específicos

De forma predeterminada, Tableau Agent en Tableau Pulse y Tableau Prep está disponible para todos los usuarios de su sitio.Si desea que solo un subconjunto de los usuarios pueda probar Tableau Agent en Tableau Prep, puede limitar el acceso a grupos de usuarios específicos.

1. En el panel de navegación de Tableau Cloud, seleccione Configuración.
2. En IA en Tableau > Configuración de IA por funcionalidad, seleccione el menú Acciones (...) para su funcionalidad.
3. Seleccione acceso de usuarios.
4. Seleccione los grupos de usuarios a los que desea limitar el acceso y, a continuación, seleccione Aplicar.
    
    ![Cuadro de diálogo Seleccionar grupo de usuarios.](/tableau/current/es-es/online/es-es/Img/tab_gai_site_setting_select_user_groups.png)
5. En la parte superior de la página de configuración, seleccione **Guardar**.