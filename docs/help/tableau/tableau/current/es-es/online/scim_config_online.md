---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c38b06e9347a686d47e9d9b1b1cbe72abdfb72f679f6125ba9923f54e7b16e82
title: SCIM
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/online/scim_config_online.md
canonical_url: https://help.tableau.com/current/online/es-es/scim_config_online.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c0de910be5b2ced9cfd7ef1fbfd0e04c44e17e1e882f451669b86a96aa35b48b
description: Configure SCIM provisioning of users and groups for Tableau Cloud.
---
[Saltar al contenido principal](#main-content)

# SCIM

System for Cross-domain Identity Management (SCIM) es un protocolo que estandariza la automatización del aprovisionamiento de usuarios y grupos para aplicaciones basadas en la nube, como Tableau Cloud. Tableau Cloud es compatible con SCIM, lo que permite a los proveedores de identidad (IdP) administrar de forma centralizada las identidades de usuario y, al mismo tiempo, simplificar el proceso de administración de usuarios y pertenencia a grupos en Tableau Cloud. El IdP usa SCIM para garantizar que el acceso se otorgue y revoque de manera oportuna y que Tableau Cloud se mantenga sincronizado con las asignaciones de aprovisionamiento en el IdP. Este tipo de integración mejora la seguridad y reduce el trabajo manual de los administradores del sitio en Tableau Cloud.

![Una ilustración sencilla del proveedor de identidad que se vincula a SCIM y Tableau Cloud.](/tableau/current/es-es/online/es-es/Img/scim_provisioning.jpg)

En el diagrama anterior, el IdP _envía_ actualizaciones a Tableau Cloud y controla la frecuencia con la que se llama a los extremos SCIM de Tableau Cloud para garantizar que los usuarios y grupos se correspondan adecuadamente.

## Configuración específica para cada IdP

Los pasos que aparecen a continuación proporcionan información general que puede usar con la documentación de su IdP para configurar SCIM para su sitio de Tableau Cloud. Puede obtener pasos de configuración específicos de los IdP compatibles siguientes:

- [Configurar SCIM con Microsoft Entra ID](https://help.tableau.com/current/online/es-es/scim_config_azure_ad.htm)
- [Configurar SAML con Okta](https://help.tableau.com/current/online/es-es/scim_config_okta.htm)
- [Configurar SCIM con OneLogin](https://help.tableau.com/current/online/es-es/scim_config_onelogin.htm)
- [Configurar SCIM con PingFederate](https://help.tableau.com/current/online/es-es/scim_config_pingfederate.htm)

## Resumen sobre cómo habilitar el soporte de SCIM

Consulte estos pasos para habilitar la integración de SCIM en Tableau Cloud y su IdP. Para completar este proceso también necesitará la documentación que le haya proporcionado su IdP. Busque temas relacionados con la configuración o activación de un proveedor de servicios para el aprovisionamiento de SCIM.

**Notas:**

- Después de habilitar SCIM, los usuarios y sus atributos deben administrarse a través del IdP. Los cambios realizados directamente dentro de Tableau Cloud pueden dar como resultado un comportamiento inesperado y valores sobrescritos.
- A partir de enero de 2025 (Tableau 2024.3):
    
    - Puede elegir la configuración de autenticación SAML para asociarla con SCIM. Sin embargo, solo una configuración de autenticación SAML puede admitir SCIM en un sitio.
    - La capacidad SCIM ya no está limitada al administrador del sitio. En otras palabras, todos los administradores del sitio tienen la capacidad de configurar y editar SCIM.
- A partir de junio de 2025 (Tableau 2025.2):
    
    - Puede establecer una o más configuraciones de SCIM en un sitio.
    - Puede omitir el token SCIM que genera Tableau y en su lugar usar un JWT generado externamente (mediante una aplicación conectada a Tableau) para admitir solicitudes SCIM en Tableau Cloud.
- A partir de diciembre de 2025, podrá automatizar el aprovisionamiento de usuarios y grupos mediante la [API de SCIM de Tableau](https://help.tableau.com/current/api/scim-api/es-es/index.html).
- A partir de febrero de 2026 (Tableau 2026.1), puede elegir OIDC y la autenticación de Google para asociarse con SCIM.
- A partir de junio de 2026 (Tableau 2026.2), los [dominios personalizados](https://help.tableau.com/current/online/es-es/personal_space.htm#:~:text=Under%20Project%2C%20select%20Personal%20Space,sources%20separately%20to%20Personal%20Space.) son compatibles con la integración de SCIM.

### Paso 1: Cumplir con los requisitos previos

Antes de habilitar la integración de SCIM con su sitio de Tableau Cloud, debe cumplir estos requisitos:

- Tener acceso de administrador de sitio para el sitio de Tableau Cloud.
- Poder modificar la configuración de IdP para Tableau Cloud.
- Su sitio ya está configurado para admitir el inicio de sesión único (SSO) de SAML o de OIDC (o Google). Si no lo ha hecho, consulte [Habilitar la autenticación SAML en un sitio Cloud Manager o TCM](https://help.tableau.com/current/online/es-es/saml_config_site.htm) o [Configurar Tableau Cloud o TCM para OpenID Connect](https://help.tableau.com/current/online/es-es/openid_auth_server_config.htm) y luego siga la documentación de su IdP para agregar Tableau Cloud como una aplicación.
- Opcionalmente, si usa la generación y administración de tokens externos, tiene lo siguiente:
    
    1. Se ha creado y habilitado una aplicación conectada a Tableau. Si no lo ha hecho, consulte [Usar aplicaciones conectadas de Tableau para la integración de aplicaciones](https://help.tableau.com/current/online/es-es/connected_apps.htm).
    2. Un JWT válido que contiene los siguientes alcances: `tableau:users:*` y `tableau:groups:*`

### Paso 2: Habilitar soporte de SCIM

#### En Tableau Cloud: usando un token generado por Tableau

1. Inicie sesión en Tableau Cloud como administrador de sitio y seleccione Configuración > Autenticación.
2. Haga lo siguiente:
    
    1. En la página Autenticación, en Sistema para la administración de identidades entre dominios (SCIM), haga clic en el botón **Nueva configuración**.
    2. En el cuadro de diálogo Nueva configuración de SCIM, haga lo siguiente:
        
        1. Escriba un nombre para la configuración de SCIM.
        2. Copie la URL base que utilizará en la configuración SCIM de su IdP.
        3. En el menú desplegable Autenticación, seleccione la configuración de autenticación de para asociarla con SCIM.
        4. Haga clic en **Guardar**.
            
            **Nota:** Se rellena la sección Token de SCIM.
            
            ![Una nueva configuración de SCIM](/tableau/current/es-es/online/es-es/Img/scim_config_new.png)
    3. En Token de SCIM, haga lo siguiente:
        
        1. Haga clic en el botón Nuevo secreto.
        2. En el cuadro de diálogo Nuevo secreto, haga clic de nuevo en el botón Nuevo secreto. Aparecerá un secreto recién generado.
            
            ![](/tableau/current/es-es/online/es-es/Img/scim_config_newsecret_newsecret.png)
        3. Pegue el secreto y guárdelo en un lugar seguro.
            
            **Importante:**
            
            - Si cierra la configuración de SCIM de antes de añadir el secreto a la configuración de SCIM de su IdP, puede editar la configuración de SCIM, pero se le pedirá que vuelva a hacer clic en Nuevo secreto para generar un secreto nuevo.
            - El secreto está vinculado al usuario administrador del sitio de Tableau que creó la configuración SCIM. Si el rol en el sitio de ese usuario cambia o el usuario ya no es miembro del sitio, el secreto quedará invalidado. En este caso, otro administrador de sitio puede generar un nuevo secreto para la configuración de SCIM existente y agregarlo a la configuración de SCIM del IdP, o crear una nueva configuración de SCIM asegurándose de que la URL base y el secreto se agregan a la configuración SCIM del IdP.
            
            ![](/tableau/current/es-es/online/es-es/Img/scim_config_secret.png)
        4. Haga clic en **Cerrar**.
3. Vaya a la configuración de SCIM de su IdP y pegue la URL base y el token SCIM de Tableau Cloud en los campos correspondientes.

#### En Tableau Cloud, mediante un token externo

1. Inicie sesión en Tableau Cloud como administrador de sitio y seleccione Configuración > Autenticación.
2. Haga lo siguiente:
    
    1. En Sistema para la administración de identidades entre dominios (SCIM), haga clic en el botón Nueva configuración.
    2. En el cuadro de diálogo Nueva configuración de SCIM, haga lo siguiente:
        
        1. Escriba un nombre para la configuración de SCIM.
        2. Copie la URL base que utilizará en la configuración SCIM de su IdP.
        3. En el menú desplegable Autenticación, seleccione la configuración de autenticación de para asociarla con SCIM.
        4. Haga clic en Guardar.
            
            **Nota:** Se rellenará la sección Token de SCIM, que puede omitir sin riesgos.
        5. Cuando haya terminado, haga clic en Cerrar.
3. Vaya a la configuración de SCIM de su IdP y pegue la URL base de Tableau Cloud en el campo correspondiente.

#### En el IdP

Después de cumplir los requisitos previos y habilitar SCIM en Tableau Cloud, siga los pasos de la documentación de su IdP para habilitar la compatibilidad de SCIM con su proveedor de identidad (IdP). Para obtener información general sobre IdP específicos, consulte [Configuración específica para cada IdP](#idp_specific).

### Paso 3: Aprovisionar usuarios y grupos

Siga la documentación de su IdP para aprovisionar usuarios y grupos después de habilitar la compatibilidad con SCIM. Para obtener información general sobre IdP específicos, consulte [Configuración específica para cada IdP](#idp_specific).

También puede automatizar el aprovisionamiento de usuarios y grupos mediante la [API de SCIM de Tableau](https://help.tableau.com/current/api/scim-api/es-es/index.html).

#### Atributos de usuario admitidos

Al aprovisionar usuarios y grupos a través de SCIM, Tableau Cloud respeta un conjunto de atributos enviados por el IdP.Otros atributos enviados por el IdP se ignoran y no se almacenan ni actualizan en Tableau.

| Acción de SCIM | Atributos admitidos por Tableau |
| --- | --- |
| Crear usuario | `userName`, `siteRoles` |
| Actualizar usuario | `siteRoles`, `active` (true o false) |
| Crear grupo | `displayName` |
| Actualizar grupo | `displayName`, `members`, `minimumSiteRole` |

**Notas:** 

- En Tableau Cloud, el atributo `userName` es la dirección de correo electrónico.Sin embargo, el atributo `emails` no es compatible y, por lo tanto, se ignora.
- Si no se incluye `siteRoles`, el usuario se creará con el rol en el sitio _Viewer_ en Tableau.

## Reemplazar un token de SCIM generado por Tableau

Cuando necesite reemplazar el token SCIM generado por Tableau, siga los pasos a continuación para generar un nuevo secreto para la configuración SCIM existente.

**Nota:** Para generar un nuevo token para una configuración de SCIM existente, debe ser el administrador del sitio que creó la configuración de SCIM.

1. En Tableau Cloud, vaya a Configuración > Autenticación.
2. En Sistema para la administración de identidades entre dominios (SCIM), junto a la configuración de SCIM, seleccione **Acciones** > **Editar configuración**.
3. En Token de SCIM, haga lo siguiente:
    
    1. Haga clic en el botón Nuevo secreto.
    2. En el cuadro de diálogo Nuevo secreto, haga clic de nuevo en el botón Nuevo secreto. Aparecerá un secreto recién generado.
    3. Pegue el secreto y guárdelo en un lugar seguro.
        
        **Importante:**
        
        - Si cierra la configuración de SCIM de antes de añadir el secreto a la configuración de SCIM de su IdP, puede editar la configuración de SCIM, pero se le pedirá que vuelva a hacer clic en Nuevo secreto para generar un secreto nuevo.
        - El secreto está vinculado al usuario administrador del sitio de Tableau que creó la configuración SCIM. Si el rol en el sitio de ese usuario cambia o el usuario ya no es miembro del sitio, el secreto quedará invalidado. En este caso, otro administrador de sitio puede generar un nuevo secreto para la configuración de SCIM existente y agregarlo a la configuración de SCIM del IdP, o crear una nueva configuración de SCIM asegurándose de que la URL base y el secreto se agregan a la configuración SCIM del IdP.

## Otros artículos de esta sección