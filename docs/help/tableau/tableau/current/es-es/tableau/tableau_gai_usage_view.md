---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9f90bc6e1975c3dd9e3e6996d3a12a008ed2ca16cd4b340705dc1af9d4eb300a
title: Ver consumo de créditos
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/tableau/tableau_gai_usage_view.md
canonical_url: https://help.tableau.com/current/tableau/es-es/tableau_gai_usage_view.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8155bd5daaf0d6b07f44d1d7075eb811bd32bba618b5a1ec48c5f36905dba3a8
description: How to view Einstein AI credit consumption in Tableau Cloud using Digital Wallet and Data 360.
products:
  - Tableau Cloud
---
[Saltar al contenido principal](#main-content)

# Ver consumo de créditos

> [!WARNING]
> 
> A partir del 14 de octubre de 2025, Data Cloud pasará a llamarse Data 360. Durante esta transición, es posible que vea referencias a Data Cloud en nuestra aplicación y documentación. Si bien el nombre es nuevo, la funcionalidad y el contenido permanecen sin cambios.

**Nota**: A partir de octubre de 2025, IA en Tableau ya no consume créditos de Einstein Request por el uso de la IA. Otros servicios, como los servicios de Data 360, aún pueden consumir otros tipos de créditos. Para obtener más información, consulte [Preguntas frecuentes sobre actualizaciones de tarjetas de tasas de créditos de Einstein Request y Flex](https://help.salesforce.com/s/articleView?id=005197697&type=1).

Si utiliza las funcionalidades de IA generativa en Tableau, puede consumir créditos de Data 360 si utiliza la funcionalidad de recopilación y almacenamiento de datos de Einstein (también conocida como Pista de auditoría). Para obtener más información sobre esta funcionalidad, consulte [Auditoría de IA generativa y datos de comentarios](https://help.salesforce.com/s/articleView?id=ai.generative_ai_feedback_about.htm&type=5) en la ayuda de Salesforce.

Para ayudarle a realizar un seguimiento de su uso, puede utilizar las siguientes opciones:

**En Salesforce Data 360**:

- Utilice Digital Wallet para ver el número total de créditos de Data 360 consumidos y cuántas solicitudes quedan.
    
    **Nota**: Es posible que vea un saldo de solicitudes de Einstein en su Digital Wallet. Sin embargo, las solicitudes de Einstein ya no serán consumidas por las funcionalidades de IA en Tableau a partir del 6 de octubre de 2025.
- Consulte los dashboards prediseñados para ver la cantidad de usuarios, la cantidad de solicitudes, el uso semanal de tokens y los comentarios de los usuarios por área de funcionalidades.

**En Tableau**:

- Conéctese a Data 360 y cree visualizaciones utilizando los datos de las tablas de Digital Wallet. Para obtener más información sobre cómo conectarse a las tablas de datos de Digital Wallet en Tableau, consulte [Consultar datos de Digital Wallet en Tableau](https://help.salesforce.com/s/articleView?id=sf.wallet_query_tableau_data.htm&type=5) en la ayuda de Salesforce.

## Consultar el consumo de créditos con Digital Wallet

Digital Wallet es una herramienta gratuita de administración de cuentas que se ofrece en Data 360 para su organización de Salesforce. Proporciona datos y herramientas casi en tiempo real para ayudarle a administrar el uso de consumo. En la página de inicio de Digital Wallet, puede ver un resumen de la cantidad de créditos consumidos y cuántos quedan. También puede explorar los detalles para ver un desglose del uso por tipo, día y hora. Para obtener más información sobre Digital Wallet, consulte [Acerca de Digital Wallet](https://help.salesforce.com/s/articleView?id=sf.wallet_about.htm&type=5) en la ayuda de Salesforce.

![La página de resumen de la billetera digital en Salesforce Data Cloud.](/tableau/current/es-es/tableau/es-es/Img/tab_gai_sf_digital_wallet_summary.png)

### Permisos

Para acceder a Digital Wallet en su organización de Salesforce, debe tener asignado el permiso Ver consumo. Si su perfil de usuario es Administrador del sistema, este permiso está habilitado de forma predeterminada y puede acceder a las tarjetas de consumo de Digital Wallet para ver su uso de consumo de créditos.

Como administrador del sistema, puede agregar el permiso Ver consumo para un conjunto de permisos personalizado. Luego, ese conjunto de permisos se puede aplicar a varios perfiles y usuarios individuales. Para obtener más información sobre permisos personalizados, consulte [Permisos personalizados](https://help.salesforce.com/s/articleView?id=platform.custom_perms_overview.htm&type=5) en la ayuda de Salesforce.

También puede agregar el permiso Ver consumo a un Perfil de usuario para dar acceso a todos los usuarios con ese tipo de perfil. Para obtener más información sobre los permisos de Digital Wallet, consulte [Permisos de Digital Wallet](https://help.salesforce.com/s/articleView?id=sf.wallet_permissions.htm&type=5) en la ayuda de Salesforce.

Para habilitar este permiso para un perfil de usuario, haga lo siguiente:

1. En su organización de Salesforce, en la esquina superior derecha, seleccione el icono Configuración ![Icono de engranaje de configuración de Salesforce](/tableau/current/es-es/tableau/es-es/Img/tab_gai_sf_setup_icon_19x20.png).
2. Seleccione Configuración en el menú desplegable.
    
    ![La opción del menú de configuración de Salesforce.](/tableau/current/es-es/tableau/es-es/Img/tab_gai_data_cloud_setup3.png)
3. En el cuadro Búsqueda rápida, escriba Usuarios y luego seleccione **Perfiles** en los resultados.
    
    ![Menú de configuración de usuarios de Salesforce que muestra la opción Perfiles.](/tableau/current/es-es/tableau/es-es/Img/tab_gai_sf_setup_user_profile_menu.png)
4. En la página Perfiles, seleccione el Nombre del perfil del tipo de usuario que debería tener los permisos Ver consumo. Haga clic en el Nombre del perfil para abrir y editar los permisos para todos los usuarios con ese perfil.
    
    ![Página de perfiles de usuario de Salesforce.](/tableau/current/es-es/tableau/es-es/Img/tab_gai_sf_setup_profiles.png)
5. En la página Perfiles de usuario, desplácese hacia abajo hasta la sección Sistema y seleccione Permisos del sistema.
    
    ![Página de configuración de perfiles de usuario de Salesforce.](/tableau/current/es-es/tableau/es-es/Img/tab_gai_sf_setup_sys_permissions.png)
6. En la página Permisos del sistema, haga clic en Editar.
    
    ![Opción Editar permisos del sistema de Salesforce.](/tableau/current/es-es/tableau/es-es/Img/tab_gai_sf_setup_user_profiles_edit_permissions.png)
7. Desplácese hacia abajo hasta el permiso Ver consumo y seleccione la casilla de verificación Activado. A continuación, haga clic en Guardar.
    
    ![Página de perfiles de usuario de Salesforce que muestra el permiso del sistema "Ver consumo" habilitado.](/tableau/current/es-es/tableau/es-es/Img/tab_gai_sf_set_user_permission_dw.png)

### Ver Digital Wallet

Puede ir a Digital Wallet en su organización de Salesforce a través de Tarjetas de consumo en el iniciador de aplicaciones. Para obtener más información sobre cómo acceder a la Digital Wallet, consulte [Acceder a Digital Wallet](https://help.salesforce.com/s/articleView?id=sf.wallet_access.htm&type=5) en la ayuda de Salesforce.

1. En su organización de Salesforce, en la esquina superior derecha, haga clic en el Iniciador de aplicaciones.
2. Escriba Tarjetas de consumo en el cuadro de búsqueda y luego selecciónelo de los resultados.
    
    ![El Iniciador de aplicaciones de Salesforce que muestra tarjetas de consumo en el cuadro de búsqueda.](/tableau/current/es-es/tableau/es-es/Img/tab_gai_sf_view_dw.png)

## Supervisar el uso de consumo con dashboards prediseñados

Utilice el dashboard Auditoría y comentarios de IA generativa de Einstein para supervisar el uso de las funcionalidades de IA generativa de Tableau. Puede ver y analizar los recuentos de solicitudes semanales, la participación de los usuarios, los comentarios de los usuarios y el consumo de tokens.

Para acceder y utilizar este dashboard, primero debe activarlo en Recopilación y almacenamiento de datos de IA generativa de Einstein en su organización de Salesforce. Para obtener más información sobre cómo activar la recopilación y el almacenamiento de datos de IA generativa de Einstein en su organización de Salesforce, consulte [Configurar su organización de Salesforce](https://help.tableau.com/current/online/es-es/setup_tabAI_site_setting.htm#configure-your-salesforce-org) y [Activar la recopilación y el almacenamiento de datos de IA generativa de Einstein](https://help.salesforce.com/s/articleView?id=sf.generative_ai_feedback_enable.htm&type=5) en la ayuda de Salesforce.

**Nota**: Si no ve ningún resultado en su dashboard, verifique la configuración de IA en Tableau del sitio y asegúrese de haber iniciado sesión en su organización de Salesforce y activado IA en Tableau para la creación web de Tableau Cloud, Tableau Prep o Tableau Catalog. Consulte [Configurar IA en Tableau](https://help.tableau.com/current/online/es-es/setup_tabAI_site_setting.htm#configure-tableau-ai). Los resultados deberían aparecer en un plazo de 24 horas.

![Dashboard de auditoría y comentarios de IA generativa de Einstein.](/tableau/current/es-es/tableau/es-es/Img/tab_gai_sf_einstein_feedback_dashboard2.png)

Para ver el dashboard de auditoría y comentarios en Data 360, haga lo siguiente:

1. En su organización de Salesforce, haga clic en Iniciador de aplicaciones, y en el campo de búsqueda, escriba Data Cloud.
    
    ![El menú del iniciador de aplicaciones en Salesforce que muestra la lista de aplicaciones.](/tableau/current/es-es/tableau/es-es/Img/tab_gai_sf_data_cloud.png)
2. En Data 360, en la parte superior derecha, seleccione el menú desplegable y seleccione Dashboards de la lista.
    
    ![Menú Más de Salesforce Data Cloud.](/tableau/current/es-es/tableau/es-es/Img/tab_gai_sf_data_cloud_more_menu.png)
3. En Dashboards, en el panel izquierdo, en CARPETAS, haga clic Todas las carpetas.
    
    - En el cuadro de búsqueda, escriba Einstein.
    - Haga clic en Auditoría y comentarios de IA generativa de Einstein
        
        ![Carpeta Todos los dashboards de organización de Salesforce que muestra las carpetas del dashboard de IA generativa de Einstein.](/tableau/current/es-es/tableau/es-es/Img/tab_gai_sf_dashboards_all_folders.png)
4. En la carpeta Auditoría y comentarios de IA generativa de Einstein, haga clic en Datos de auditoría y comentarios de IA generativa de Einstein
    
    ![Enlace al panel de control de auditoría y comentarios de IA generativa de Einstein.](/tableau/current/es-es/tableau/es-es/Img/tab_gai_sf_dashboards_Einstein_AI_dashboard.png)

El dashboard se abrirá y se agregará a su lista Reciente.