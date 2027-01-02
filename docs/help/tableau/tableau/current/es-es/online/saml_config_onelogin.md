---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 77ac76736259d4529dd82381bd3ee0cbce5b0c6a36592cec53c1cb42edcd26f8
title: Configurar SAML con OneLogin
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/online/saml_config_onelogin.md
canonical_url: https://help.tableau.com/current/online/es-es/saml_config_onelogin.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 724ec09e953f980677a237ca67e5154d3978174c1ada8178c552bb0228847304
description: Configure OneLogin as a SAML identity provider for Tableau Cloud or TCM.
---
[Saltar al contenido principal](#main-content)

# Configurar SAML con OneLogin

Si usa OneLogin como proveedor de identidades SAML (IdP), puede usar la información de este tema para configurar autenticación SAML para Tableau Cloud o Tableau Cloud Manager (TCM).

En estos pasos se da por supuesto que tiene permisos para modificar el portal de OneLogin de su organización y que domina la lectura de XML y el enganchado de valores en atributos.

**Notas:** 

- Estos pasos se refieren a una aplicación de terceros y están sujetos a cambios sin nuestro conocimiento. Si los pasos descritos aquí no coinciden con las pantallas que ve en la cuenta del IdP, puede usar los [pasos de configuración de SAML](https://help.tableau.com/current/online/es-es/saml_config_site.htm#SAML), los genéricos y la documentación del IdP.
- A partir de febrero de 2022, la autenticación multifactor (MFA) a través de su proveedor de identidad (IdP) de SSO SAML es un requisito de Tableau.
- Los pasos de configuración en el IdP pueden estar en un orden diferente al que ve en Tableau.

## Paso 1: Comenzar

En Tableau Cloud, haga lo siguiente:

1. Inicie sesión en Tableau Cloud como administrador de sitio y seleccione Configuración > Autenticación.
2. En la pestaña Autenticación, haga clic en el botón Nueva configuración, seleccione SAML desde el menú desplegable Autenticación y luego escriba un nombre para la configuración.
    
    ![Captura de la configuración de autenticación del sitio de Tableau Cloud (nueva página de configuración)](/tableau/current/es-es/online/es-es/Img/saml_config_site3.png)
    
    **Nota:** Las configuraciones creadas antes de enero de 2025 (Tableau 2024.3) no se pueden cambiar de nombre.

Como alternativa, en TCM haga lo siguiente:

1. Inicie sesión en TCM como administrador de nube y seleccione Configuración > Autenticación.
2. Seleccione el Habilitar un método de autenticación adicional y seleccione SAML desde el menú desplegable Autenticación.
3. Haga clic en la flecha desplegable Configuración (requerida).

En OneLogin, haga lo siguiente:

1. Abra una pestaña o una ventana de navegador nuevas e inicie sesión en el portal de administrador de OneLogin y haga lo siguiente:
2. En la página Aplicaciones, seleccione Agregar aplicaciones. Busque Tableau y, en los resultados, seleccione Tableau Cloud SSO. En esta área puede configurar la conexión de SAML.
    
    **Nota:** La opción SSO de Tableau Cloud para OneLogin no funciona con Tableau Server.
3. En la página **Information** (Información), configure las preferencias del portal. Si tiene más de un sitio de Tableau Cloud, incluya el nombre del sitio en el campo Nombre de visualización para ayudar a los usuarios a saber qué sitio seleccionar.
4. En la página SSO, seleccione y copie el URI que se muestra en el campo SLO Endpoint (HTTP) (Extremo SLO \[HTTP\]).
    
    **Nota:** Aunque la etiqueta indique HTTP, el URI proporcionado es una dirección **https**, porque el extremo SLO (cierre de sesión único) usa cifrado SSL/TLS.
5. En la misma página, seleccione More Actions (Más acciones) > SAML Metadata (Metadatos de SAML) y guarde el archivo de metadatos de OneLogin en el equipo.

## Paso 2: Configurar SAML en Tableau Cloud o TCM

Complete los siguientes pasos después de descargar el archivo de metadatos SAML de OneLogin, como se describe en la sección anterior.

**Para Tableau Cloud**

1. De regreso en Tableau Cloud, en la página Nueva configuración, en 2\. Cargue metadatos en Tableau, haga clic en Seleccionar un archivo y vaya hasta el archivo de metadatos SAML que descargó de OneLogin.
    
    **Importante:** Si tiene algún problema al cargar el archivo de metadatos de OneLogin, considere la posibilidad de usar un certificado no predeterminado con OneLogin. Para crear un nuevo certificado, desde el portal de administración de OneLogin, seleccione Seguridad > Certificados. Si crea un nuevo certificado, asegúrese de que la aplicación Tableau Cloud en OneLogin use este nuevo certificado.
2. Siga al paso 3\. Mapear atributos estableciendo los valores de la siguiente manera:
    
    1. Para Nombre de usuario, escriba el correo electrónico. Esta es la dirección de correo electrónico que los usuarios usan para iniciar sesión en Tableau Cloud.
    2. Para Dirección de correo electrónico, ingrese el valor del atributo opcional de acuerdo con la documentación del IdP. Este atributo es la dirección de correo electrónico donde el usuario debe recibir notificaciones si es diferente del nombre de usuario. El atributo de dirección de correo electrónico se utiliza únicamente para fines de notificación y no para iniciar sesión.
    3. Para Nombre para mostrar, seleccione el botón de selección Nombre y apellidos.
        
        1. Para Nombre, escriba FirstName.
        2. Para Apellido, escriba LastName.
    
    ![Captura de pantalla de la página de configuración de SAML – paso 3. Mapear atributos](/tableau/current/es-es/online/es-es/Img/saml_config_site_match_assertions.png)
3. En el paso 4\. Seleccionar valores predeterminados para insertar vistas, seleccione la experiencia que desea habilitar cuando los usuarios acceden al contenido insertado. Para obtener más información, consulte la sección [Acerca de habilitar la inserción de iFrame](#enable-iframe-embedding) más abajo.
4. Haga clic en el botón Guardar y continuar.

**Para TCM**

1. En TCM, en la página Autenticación, en 2\. Cargue metadatos en Tableau, haga clic en Seleccionar un archivo y vaya hasta el archivo de metadatos SAML que descargó de OneLogin.
    
    **Importante:** Si tiene algún problema al cargar el archivo de metadatos de OneLogin, considere la posibilidad de usar un certificado no predeterminado con OneLogin. Para crear un nuevo certificado, desde el portal de administración de OneLogin, seleccione Seguridad > Certificados. Si crea un nuevo certificado, asegúrese de que la aplicación TCM en OneLogin use este nuevo certificado.
2. Siga al paso 3\. Mapear atributos estableciendo los valores de la siguiente manera:
    
    1. Para Nombre de usuario, escriba el correo electrónico. Esta es la dirección de correo electrónico que los usuarios usan para iniciar sesión en TCM.  
        
        **Nota:** El campo Dirección de correo electrónico que se muestra arriba no aparecerá para TCM.
    2. Para Dirección de correo electrónico, ingrese el valor del atributo opcional de acuerdo con la documentación del IdP. Este atributo es la dirección de correo electrónico donde el usuario debe recibir notificaciones si es diferente del nombre de usuario. El atributo de dirección de correo electrónico se utiliza únicamente para fines de notificación y no para iniciar sesión.
    3. Para Nombre para mostrar, seleccione el botón de selección Nombre y apellidos.
        
        1. Para Nombre, escriba FirstName.
        2. Para Apellido, escriba LastName.
    
    ![Captura de pantalla de la página de configuración de SAML – paso 3. Mapear atributos](/tableau/current/es-es/online/es-es/Img/saml_config_site_match_assertions.png)
3. Haga clic en el botón Guardar y continuar.

## Paso 3. Configurar la aplicación Tableau Cloud en su IdP

Para Tableau Cloud, el procedimiento de esta sección utilizará la información de 5\. Obtener metadatos de Tableau Cloud, en Método 2: Copiar metadatos y descargar certificado en la página Nueva configuración en Tableau Cloud.

Para TCM, el procedimiento de esta sección utilizará la información de 4\. Obtener metadatos de Tableau Cloud, en Método 2: Copiar metadatos y descargar certificado en la página Autenticación en TCM.

1. En el portal de OneLogin, en la página **Configuración** de la aplicación de Tableau Cloud o TCM, haga lo siguiente:
    
    1. Para URL del consumidor en el portal OneLogin, pegue el valor URL de Tableau Cloud ACS de Tableau Cloud o TCM.
    2. Para Audiencia en el portal OneLogin, pegue el valor Identificación de entidad de Tableau Cloud de Tableau Cloud o TCM.
    
    ![Captura de pantalla de la página Nueva configuración de SAML de Tableau Cloud: paso 5. Exportar metadatos de Tableau Cloud](/tableau/current/es-es/online/es-es/Img/saml_config_onelogin2.png)
2. Vaya a la página SSO, seleccione SHA-256 para el algoritmo de firma SAML.
3. En la página Parámetros y asegúrese de que estos sean los valores que se muestran:
    
    | Campo de Tableau Cloud o TCM | Valor |
    | --- | --- |
    | Nombre de usuario | Correo electrónico |
    | Nombre | Nombre |
    | Apellido | Apellido |

## Paso 4: Probar la configuración de SAML

En OneLogin, haga lo siguiente:

- Agregue un usuario de muestra a OneLogin y asígnelo a la aplicación Tableau Cloud.

En Tableau Cloud o TCM, haga lo siguiente:

1. Agregue ese usuario de OneLogin a Tableau para probar la configuración de SAML.
    
    - Para agregar usuarios en Tableau Cloud, consulte el tema [Añadir usuarios a un sitio](https://help.tableau.com/current/online/es-es/sites_addusers.htm).
    - Para agregar usuarios en TCM, consulte el tema [Administrar usuarios con Tableau Cloud Manager](https://help.tableau.com/current/online/es-es/cloud_manager_users.htm).
2. Aplique _una_ de las siguientes opciones:
    
    - en Tableau Cloud, en la página Nueva configuración, en 7\. Probar la configuración haciendo clic en el botón Probar configuración.
    - En TCM, en la página Autenticación, en 6\. Probar la configuración haciendo clic en el botón Probar configuración.

Le recomendamos que pruebe la configuración de SAML para evitar escenarios de bloqueo. Probar la conexión ayuda a asegurarse de haber configurado SAML correctamente antes de cambiar el tipo de autenticación de sus usuarios a SAML. Para probar la configuración correctamente, asegúrese de que haya al menos un usuario con el que pueda iniciar sesión y que ya esté aprovisionado en el IdP y agregado a su Tableau Cloud o TCM con el tipo de autenticación SAML configurado.

## Paso 5: agregar usuarios adicionales al sitio de Tableau Cloud o TCM habilitado para SAML

Siga estos pasos para agregar usuarios adicionales a la vista. Los pasos descritos en esta sección se realizan en la página Usuarios de Tableau Cloud o TCM.

1. Después de completar los pasos anteriores, desde el panel izquierdo, navegue hasta la página Usuarios.
2. Siga el procedimiento descrito en:
    
    - [Añadir usuarios a un sitio](https://help.tableau.com/current/online/es-es/sites_addusers.htm) para Tableau Cloud
    - [Administrar usuarios con Tableau Cloud Manager](https://help.tableau.com/current/online/es-es/cloud_manager_users.htm) para TCM

## Acerca de habilitar la inserción de iFrame

**Nota:** Solo se aplica a Tableau Cloud.

Después de habilitar SAML en el sitio, necesita especificar cómo iniciarán sesión los usuarios para obtener acceso a las vistas insertadas en páginas web. Estos pasos configuran Okta para permitir la autenticación con un marco en línea (iFrame) para visualizaciones insertadas. La inserción de marcos flotantes puede ofrecer una mejor experiencia de usuario al iniciar sesión en las visualizaciones insertadas en vistas. Por ejemplo, si un usuario ya está autenticado con su proveedor de identidad y la inserción de iFrame está habilitada, el usuario se podría autenticar sin problemas con Tableau Cloud al navegar por páginas con visualizaciones insertadas.

**Aviso**: Los marcos flotantes pueden ser vulnerables a los ataques por secuestro de clics. El _secuestro de clics_ es un tipo de ataque dirigido a páginas web en el que el atacante intenta hacer que los usuarios hagan clic o escriban contenido mostrando la página que quiere atacar en una capa transparente sobre una página no relacionada. En el contexto de Tableau Cloud, alguien puede intentar perpetrar un ataque por secuestro de clics para capturar credenciales de usuario o para lograr que un usuario autenticado cambie la configuración. Para obtener más información sobre los ataques por secuestro de clics, consulte [Secuestro de clics](https://www.owasp.org/index.php/Clickjacking) (Ataque por redireccionamiento de UI, en inglés) en el sitio web de Open Web Application Security Project.

1. Abra una pestaña o una ventana de navegador nuevas e inicie sesión en el portal de administración de OneLogin.
2. En el menú Settings (Opciones), haga clic en Account Settings (Configuración de la cuenta).
3. En la página Basic (Aspectos básicos), en **Framing Protection** (Protección de marcos), marque la casilla de verificación Disable Framing Protection (X-Frame-Options) (Deshabilitar protección de marcos \[X-Frame-Options\]).