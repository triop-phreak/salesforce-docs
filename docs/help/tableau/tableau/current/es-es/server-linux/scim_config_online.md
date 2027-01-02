---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: af1987a9e49157956efac809290342bbfd139ba472698af929cf9548839d7f1c
title: SCIM
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server-linux/scim_config_online.md
canonical_url: https://help.tableau.com/current/server-linux/es-es/scim_config_online.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4b5cbe6a54341646e6433a6c1ae16ff0ddac19f29e5b772dc4ffb4b4ae2da79a
description: Configure SCIM provisioning of users and groups for Tableau Cloud.
---
[Saltar al contenido principal](#main-content)

# SCIM

System for Cross-domain Identity Management (SCIM) es un protocolo que estandariza la automatización del aprovisionamiento de usuarios y grupos para integraciones con proveedores de identidad (IdP) basados en la NUBE, como Microsoft Entra ID y Okta.

A partir de la versión 2025.3, Tableau Server es compatible con SCIM, lo que permite a los proveedores de identidad (IdP) administrar de forma centralizada las identidades de usuario y, al mismo tiempo, simplificar el proceso de administración de usuarios y pertenencia a grupos en Tableau Server. El IdP usa SCIM para gestionar todo el ciclo de vida de un usuario en Tableau y Tableau Server se sincroniza con las asignaciones de aprovisionamiento del IdP. Este tipo de integración mejora la seguridad y reduce el trabajo manual de los administradores del servidor en Tableau Server.

La capacidad SCIM de Tableau Server está diseñada para funcionar en el nivel de sitio y admitir la siguiente autenticación:

- Autenticación SAML específica del sitio (a partir de Tableau Server 2025.3.0)
- Autenticación configurada en TSM durante la instalación de Tableau Server (TSM configurado) y autenticación configurada a través de grupos de identidades (a partir de Tableau Server 2025.3.1)

## Configurar la integración de SCIM con Tableau Server

### Paso 1: Cumplir con los requisitos previos

Antes de habilitar la integración de SCIM con Tableau Server, debe cumplir estos requisitos:

- Tener acceso de administrador de servidor a Tableau Server.
- Poder modificar la configuración de SCIM del IdP para Tableau Server.
- Opcionalmente, si usa la generación y administración de tokens externos, tiene lo siguiente:
    1. Se ha creado y habilitado una aplicación conectada a Tableau. Si no lo ha hecho, consulte [Usar aplicaciones conectadas de Tableau para la integración de aplicaciones](https://help.tableau.com/current/server-linux/es-es/connected_apps.htm).
    2. Un JWT válido que contiene los siguientes alcances: `tableau:users:*` y `tableau:groups:*`

**Nota:** Debido al firewall de Tableau Server, es posible que deba configurar un conector local en su IdP para que la capacidad SCIM funcione. Por ejemplo, en Okta, deberá configurar el [aprovisionamiento local (OPP)](https://help.okta.com/en-us/content/topics/provisioning/opp/opp-architecture.htm). En Microsoft Entra ID, deberá configurar un [agente de aprovisionamiento](https://learn.microsoft.com/es-es/entra/identity/hybrid/cloud-sync/what-is-provisioning-agent).

### Paso 2: Configurar SCIM a nivel de sitio

Los pasos descritos en esta sección se realizan en el sitio.

Puede usar un token SCIM generado por Tableau. De forma alternativa, puede omitir el token SCIM que genera Tableau y en su lugar usar un JWT generado externamente (mediante una aplicación conectada a Tableau) para admitir solicitudes SCIM.

#### Habilitar SCIM: usando un token generado por Tableau

1. Inicie sesión en Tableau Server como administrador del servidor.
2. Vaya al sitio y haga clic en Ajustes.
3. En System for Cross-domain Identity Management (SCIM), marque la casilla Habilitar SCIM. Se rellenarán la URL base, el botón Nuevo secreto y el menú desplegable Autenticación.
4. Haga lo siguiente:
    
    1. Copie la URL base que utilizará en la configuración SCIM de su IdP.
    2. Haga clic en el botón Nuevo secreto.
    3. Copie el secreto y guárdelo en una ubicación segura para que pueda añadirlo en la configuración SCIM de su IdP.
        
        **Importante:** El secreto se muestra solo inmediatamente después de haberlo generado. Si lo pierde antes de poder aplicarlo a su IdP, puede volver a hacer clic en Nuevo secreto.
    4. En el menú desplegable Autenticación, seleccione el tipo de autenticación para asociarlo con SCIM.
    5. Haga clic en el botón Guardar en la parte superior o inferior de la página Ajustes.
        
        ![](/tableau/current/es-es/server-linux/es-es/Img/scim_server.png)

#### Habilitar SCIM: mediante un token externo

Para usar un token externo, 1) habilite la capacidad de token externo para SCIM y después 2) habilite SCIM.

**Paso 1: Activar el token externo**

Antes de habilitar SCIM, habilite la capacidad de token externo mediante TSM.

1. Abra un símbolo del sistema como administrador de servidor en el nodo inicial (nodo en el que esté instalado TSM).
2. Ejecute los comandos siguientes:
    
    1. `tsm configuration set -k features.JWTSupportForSCIM -v true`
    2. `tsm pending-changes apply`
        
        Para obtener más información, consulte [features.JWTSupportForSCIM](https://help.tableau.com/current/server-linux/es-es/cli_configuration-set_tsm.htm#scim).

**Paso 2: Habilitar SCIM**

Al habilitar el SCIM, asocie un tipo de autenticación que los usuarios aprovisionados usarán para iniciar sesión en Tableau Server. Los tipos de autenticación disponibles dependen de la autenticación configurada en Tableau Server o en el sitio.

1. Inicie sesión en Tableau Server como administrador del servidor.
2. Navegue hasta el sitio y haga clic en Ajustes.
3. En System for Cross-domain Identity Management (SCIM), marque la casilla Habilitar SCIM. Se rellenarán la URL base, el botón Nuevo secreto y el menú desplegable Autenticación.
4. Haga lo siguiente:
    
    1. Copie la URL base que utilizará en la configuración SCIM de su IdP.
    2. Ignore el botón Nuevo secreto.
    3. En el menú desplegable **Autenticación**, seleccione el tipo de autenticación para asociarlo con SCIM.
    4. Haga clic en el botón Guardar en la parte superior o inferior de la página Ajustes.

### Paso 3: Habilitar SCIM con el IdP

Después de habilitar SCIM en Tableau Server, siga los pasos de la documentación de su IdP para habilitar la compatibilidad de SCIM con su proveedor de identidad (IdP).

### Paso 4: Aprovisionar usuarios y grupos

Siga la documentación de su IdP para aprovisionar usuarios y grupos después de habilitar la compatibilidad con SCIM en el sitio.

Una vez que los usuarios y grupos se aprovisionan a través de SCIM, no debe actualizar directamente los detalles de un usuario, como la autenticación o el rol en el sitio, a través de Tableau Server (o la API de REST de Tableau), con las excepciones establecidas en el paso 5, a continuación.

#### Atributos de usuario admitidos

Al aprovisionar usuarios y grupos a través de SCIM, Tableau Server respeta un conjunto de atributos enviados por el IdP.Otros atributos enviados por el IdP se ignoran y no se almacenan ni actualizan en Tableau.

| Acción de SCIM | Atributos admitidos por Tableau |
| --- | --- |
| Crear usuario | `userName`, `siteRoles` |
| Actualizar usuario | `siteRoles`, `active` (true o false) |
| Crear grupo | `displayName` |
| Actualizar grupo | `displayName`, `members`, `minimumSiteRole` |

**Nota:** Si no se incluye `siteRoles`, el usuario se creará con el rol en el sitio _Viewer_ en Tableau.

### Paso 5: Actualizar usuarios para SSL local o mutuo

Si asoció SCIM con la autenticación que se configuró en TSM durante la instalación de Tableau Server, también denominada “Valor predeterminado del servidor (TSM configurado)” en el menú desplegable Autenticación de la configuración de SCIM, realice los pasos adicionales que se describen a continuación para asegurarse de que los usuarios puedan iniciar sesión correctamente en Tableau Server.

- **Para autenticación local:** Debe actualizar las contraseñas de los usuarios aprovisionados en Tableau Server antes de que puedan iniciar sesión correctamente. Para actualizar un usuario, consulte [Cambiar las contraseñas de los usuarios de un sitio único](https://help.tableau.com/current/server-linux/es-es/users_view.htm#ChangePasswords).

- **Para SSL mutuo:** Asegúrese de que Tableau Server asigna correctamente el certificado de cliente a los usuarios. Para obtener más información, consulte [Mapeo del certificado de un cliente a un usuario durante la autenticación mutua](https://help.tableau.com/current/server-linux/es-es/ssl_mutual_mapping_username.htm).

## Acerca del cambio de la autenticación asociada con SCIM

Si se cambia el tipo de autenticación asociado con SCIM, Tableau Server revoca y elimina inmediatamente el secreto. Como resultado, el aprovisionamiento fallará y los usuarios y grupos en Tableau Server pueden no estar sincronizados con el proveedor de identidad (IdP).

Para evitar problemas de sincronización, asegúrese de que los siguientes pasos se realizan en el orden exacto: 1) seleccione el nuevo tipo de autenticación, 2) genere un nuevo secreto y luego 3) agregue el nuevo secreto a la configuración SCIM del IdP.

**Importante:** Cuando se cambia el tipo de autenticación de SCIM, solo los nuevos usuarios aprovisionados después del cambio usarán el tipo de autenticación actualizado. Los usuarios existentes seguirán pudiendo autenticarse con el método de autenticación anterior. Los usuarios que ya no existan en el IdP después del cambio de autenticación en SCIM ya no podrán iniciar sesión.

## Consideraciones adicionales

Hay ciertas implicaciones que debe tener en cuenta después de habilitar SCIM según el tipo de autenticación con el que SCIM esté asociado.

### Autenticación SAML específico del sitio

El SAML específico de un sitio no se puede deshabilitar si tiene asociada una configuración de SCIM. Si necesita deshabilitar el SAML específico de un sitio, debe asociar un tipo de autenticación diferente con SCIM o deshabilitar SCIM.

### Autenticación configurada a través de grupos de identidades

Sin consideraciones adicionales.

**Nota:** Si se deshabilita o elimina un grupo de identidades, se debe asociar un tipo de autenticación diferente con SCIM. El secreto generado anteriormente ya no será válido y provocará un error en el aprovisionamiento de usuarios y grupos.

### Autenticación configurada en TSM

Si SCIM está configurado para usar la autenticación configurada en TSM durante la instalación de Tableau Server, cambiar la autenticación configurada en TSM puede causar problemas de sincronización y errores de inicio de sesión para los usuarios.

Por ejemplo, si cambia la autenticación de TSM de local a SAML, los usuarios existentes deberán agregarse al IdP y habilitarse para el inicio de sesión único (SSO) de Tableau Server. Si cambia la autenticación de TSM de SAML a local, los usuarios deberán actualizarse para incluir sus contraseñas.