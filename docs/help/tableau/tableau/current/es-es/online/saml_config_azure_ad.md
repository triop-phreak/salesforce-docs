---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d954ed5d846c336b0f72eb48193201c81829c1afa3d99e388dc197d8c19aaba8
title: Configurar SAML con Microsoft Entra ID
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/online/saml_config_azure_ad.md
canonical_url: https://help.tableau.com/current/online/es-es/saml_config_azure_ad.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7420cc014416a7f88f723dc96cc45dc1654e2007c330f55b2c38bab64690541c
description: Configure Microsoft Entra ID as a SAML identity provider for Tableau Cloud or TCM.
---
[Saltar al contenido principal](#main-content)

# Configurar SAML con Microsoft Entra ID

Si ha configurado Microsoft Entra ID, también conocido como Azure Active Directory (AD) como su proveedor de identidades (IdP) de SAML, use la información incluida en este tema junto con la documentación de Microsoft Entra para añadir Tableau Cloud o TCM a sus aplicaciones de inicio de sesión único.

**Notas:** 

- Estos pasos se refieren a una aplicación de terceros y están sujetos a cambios sin nuestro conocimiento. Si los pasos descritos aquí no coinciden con las pantallas que ve en la cuenta del IdP, puede usar los [pasos de configuración de SAML](https://help.tableau.com/current/online/es-es/saml_config_site.htm#SAML), los genéricos y la documentación del IdP.
- A partir de febrero de 2022, la autenticación multifactor (MFA) a través de su proveedor de identidad (IdP) de SSO SAML es un requisito de Tableau.
- Los pasos de configuración en el IdP pueden estar en un orden diferente al que ve en Tableau.

## Requisitos previos

Antes de configurar Tableau y SAML con Entra ID, su entorno debe cumplir estas condiciones:

- [Cumplir con los requisitos previos](https://learn.microsoft.com/es-es/entra/identity/saas-apps/tableauonline-tutorial#prerequisites) como se describe en el Tutorial: Integración del SSO de Microsoft Entra con Tableau Cloud

- [Crear un usuario de prueba de Microsoft Entra](https://learn.microsoft.com/es-es/entra/identity/saas-apps/tableauonline-tutorial#create-a-microsoft-entra-test-user) como se describe en el Tutorial: Integración del SSO de Microsoft Entra con Tableau Cloud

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

En Entra, haga lo siguiente:

**Nota:** Para TCM, utilice la "aplicación Tableau Cloud" en el IdP para configurar la autenticación de TCM.

1. Inicie sesión en el [Centro de administración de Microsoft Entra](https://entra.microsoft.com/) con el rol mínimo de administrador de aplicaciones en la nube.
2. Vaya a Aplicaciones empresariales > Nueva aplicación.
3. En la página Explorar la galería de Microsoft Entra, escriba “Tableau Cloud” en el cuadro de búsqueda.
4. Haga clic en Tableau Cloud desde los resultados de la búsqueda, y en el panel derecho, opcionalmente cambie el nombre predeterminado de la instancia de la aplicación y luego haga clic en Crear.  
    **Notas:** 
    
    - Agregar la instancia de la aplicación Tableau Cloud puede demorar unos minutos.
    - Al crear una instancia de la aplicación Tableau Cloud a través de la galería, SAML es el único tipo de configuración compatible para la integración con Tableau.
5. En el panel izquierdo, navegue hasta Inicio de sesión único.
6. En la página Seleccionar un método de inicio de sesión único, seleccione SAML.
7. En la página Configurar inicio de sesión único con SAML, junto a Configuración básica de SAML, haga clic en Editar y haga lo siguiente:
    
    1. En el cuadro de texto Identificador (ID de entidad), escriba la siguiente URL de marcador de posición que editará nuevamente en el paso 3 `https://sso.online.tableau.com/public/sp/metadata?alias=<entityid>`
    2. En el cuadro de texto URL de respuesta, escriba la siguiente URL de marcador de posición que editará nuevamente en el paso 3 `https://sso.online.tableau.com/public/sp/`
    3. Seleccione Guardar.
8. A continuación, al lado de Certificado de firma SAML, haga clic en Editar.
9. Haga clic en Descargar para descargar el CML de metadatos de federación.
10. Finalmente, junto a Atributos y afirmaciones, haga clic en Editar para prepararse para el paso 2.2, a continuación.

## Paso 2: Configurar SAML en Tableau Cloud o TCM

Complete el siguiente procedimiento después de guardar el archivo de metadatos SAML de Entra, como se describe en la sección anterior.

**Para Tableau Cloud**

1. De regreso en Tableau Cloud, en la página Nueva configuración, en 2\. Cargue metadatos en Tableau, haga clic en Seleccionar un archivo y vaya hasta el archivo de metadatos SAML que guardó desde Entra. Esto llena automáticamente los valores ID de entidad de proveedor de identidad y URL del servicio SSO.
2. En 3\. Atributos del mapa, copie los nombres de atributos correspondientes (confirmaciones) en la sección Atributos y afirmaciones de Entra:
    
    1. Para el campo Nombre de usuario, escriba el valor de confirmación correcto utilizado por su organización. Por ejemplo, su organización podría utilizar `nameID`, `mail`, `userprincipalName`, la URL `http://schemas.xmlsoap.org/ws/2005/05/identity/claims/name` u otro valor de confirmación.
    2. Para los campos opcionales restantes, copie los nombres de las reclamaciones de URL.
3. En el paso 4\. Seleccionar valores predeterminados para insertar vistas, seleccione la experiencia que desea habilitar cuando los usuarios acceden al contenido de Tableau insertado.
4. Haga clic en el botón Guardar y continuar.
5. Vaya a 5\. Obtener metadatos de Tableau Cloud para prepararse para el paso 3.1 a continuación.

**Para TCM**

1. En TCM, en la página Autenticación, en 2\. Cargue metadatos en Tableau, haga clic en Seleccionar un archivo y vaya hasta el archivo de metadatos SAML que guardó desde Entra. Esto llena automáticamente los valores ID de entidad de proveedor de identidad y URL del servicio SSO.
2. En 3\. Atributos del mapa, copie los nombres de atributos correspondientes (confirmaciones) en la sección Atributos y afirmaciones de Entra:
    
    1. Para el campo Nombre de usuario, escriba el valor de confirmación correcto utilizado por su organización. Por ejemplo, su organización podría utilizar `nameID`, `mail`, `userprincipalName`, la URL `http://schemas.xmlsoap.org/ws/2005/05/identity/claims/name` u otro valor de confirmación.
    2. Para los campos opcionales restantes, copie los nombres de las reclamaciones de URL.
3. Haga clic en el botón Guardar y continuar.
4. Vaya a 4\. Obtener metadatos de Tableau Cloud para prepararse para el paso 3.1 a continuación.

## Paso 3: Configurar la aplicación Tableau Cloud en su IdP

1. De vuelta en Entra, en la página Configurar inicio de sesión único con SAML, junto a Configuración básica de SAML, haga clic en Editary haga lo siguiente:
    
    1. Para Identificador (ID de entidad), realice una de las siguientes acciones:
        
        - En Tableau Cloud 5\. Obtener metadatos de Tableau Cloud, copie la dirección URL del ID de entidad de Tableau Cloud.
        - En TCM 4\. Obtener metadatos de Tableau Cloud, copie la dirección URL del ID de entidad de Tableau Cloud.
    2. Para URL de respuesta, realice una de las siguientes acciones:
        
        - En Tableau Cloud 5\. Obtener metadatos de Tableau Cloud, copie la dirección URL del URL de ACS de Tableau Cloud.
        - En TCM 4\. Obtener metadatos de Tableau Cloud, copie la dirección URL del URL de ACS de Tableau Cloud.
    3. Seleccione Guardar.

## Paso 4: Probar la configuración de SAML

En Entra, haga lo siguiente:

- Asigne el [Usuario de prueba de Microsoft Entra](https://learn.microsoft.com/es-es/entra/identity/saas-apps/tableauonline-tutorial#assign-the-microsoft-entra-test-user) como se describe en Tutorial: Integración del SSO de Microsoft Entra con Tableau Cloud.

En Tableau Cloud o TCM, haga lo siguiente:

1. Agregue ese usuario de Entra a Tableau Cloud o TCM para probar la configuración de SAML.
    
    - Para agregar usuarios en Tableau Cloud, consulte el tema [Añadir usuarios a un sitio](https://help.tableau.com/current/online/es-es/sites_addusers.htm).
    - Para agregar usuarios en TCM, consulte el tema [Administrar usuarios con Tableau Cloud Manager](https://help.tableau.com/current/online/es-es/cloud_manager_users.htm).
2. Aplique _una_ de las siguientes opciones:
    
    - en Tableau Cloud, en la página Nueva configuración, en 7\. Probar la configuración haciendo clic en el botón Probar configuración.
    - En TCM, en la página Autenticación, en 6\. Probar la configuración haciendo clic en el botón Probar configuración.

Le recomendamos que pruebe la configuración de SAML para evitar escenarios de bloqueo. Probar la conexión ayuda a asegurarse de haber configurado SAML correctamente antes de cambiar el tipo de autenticación de sus usuarios a SAML. Para probar la configuración correctamente, asegúrese de que haya al menos un usuario con el que pueda iniciar sesión y que ya esté aprovisionado en el IdP y agregado a su Tableau Cloud o TCM con el tipo de autenticación SAML configurado.

## Notas adicionales para la compatibilidad con SAML con Microsoft Entra ID

- Para evitar habilitar el cierre de sesión único iniciado por SP (SLO), asegúrese de que los metadatos de IdP cargados en la configuración SAML de Tableau Cloud o TCM no contengan el punto final SLO. De manera alternativa, en los metadatos de IdP que carga en la configuración SAML de Tableau Cloud o TCM, puede reemplazar el valor “SingleLogoutService” existente con “https://sso.online.tableau.com/public/idp/SSO”.
- Si usa SSO iniciado por IdP para su aplicación, no proporcione un valor de "URL de inicio de sesión" en la aplicación Tableau Cloud o TCM desde la galería en Entra. Proporcionar un valor para este campo omitirá el inicio de sesión único iniciado por el IdP.
- Si configura un [Usar un dominio personalizado con Tableau Cloud](https://help.tableau.com/current/online/es-es/custom_domain.htm) para su sitio de Tableau Cloud, debe actualizar el ID de entidad de Tableau Cloud y la URL de ACS en la configuración de la aplicación de su IdP para reflejar el dominio personalizado. Por ejemplo, si su dominio personalizado es `analytics.example.com`, actualice estas URL para usar ese dominio en lugar de las URL predeterminadas de Tableau Cloud.
    
    Por ejemplo, actualice el **identificador** (ID de entidad) y la **URL de respuesta**(URL de ACS) de Entra ID.