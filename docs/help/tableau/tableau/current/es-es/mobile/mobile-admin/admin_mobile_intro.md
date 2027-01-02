---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e7bd3320764da7f45a060c2617a366f382d981a16a1d332a0cf4b062a5710283
title: Guía de implementación de Tableau Mobile
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/mobile/mobile-admin/admin_mobile_intro.md
canonical_url: https://help.tableau.com/current/mobile/mobile-admin/es-es/admin_mobile_intro.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a426f969b2aed7b2f54cb65c7098e11a3b0c1e69ca1f2feb1721ebc12d5a689c
description: Si es administrador de Tableau, utilice esta guía para implementar la aplicación Tableau Mobile en toda la organización
---
[Saltar al contenido principal](#main-content)

# Guía de implementación de Tableau Mobile

Si es administrador de Tableau, utilice esta guía para implementar la aplicación Tableau Mobile en toda la organización.

> [!TIP]
> 
> **Sugerencia:** para ver las características nuevas de la aplicación para los usuarios, consulte la [Descripción general de Tableau Mobile](https://help.tableau.com/current/mobile/mobile-user/es-es/tableau_mobile_overview.htm).

## Antes de implementar

Consulte las [especificaciones técnicas de Tableau Mobile](https://www.tableau.com/es-es/products/techspecs#mobile) para ver los requisitos del sistema operativo y dela versión de Tableau.

Revise los [Problemas conocidos de Tableau Mobile](https://www.tableau.com/es-es/support/known-issues) para obtener información sobre los problemas abiertos y corregidos recientemente.

## Implementar la aplicación sin administrar dispositivos móviles

Si su organización no administra dispositivos o aplicaciones móviles, pida a sus usuarios que descarguen Tableau Mobile directamente en sus dispositivos móviles desde el App Store o Google Play:

- [Tableau Mobile para iOS](https://itunes.apple.com/es/app/tableau-mobile/id434633927) en el App Store
- [Tableau Mobile para Android](https://play.google.com/store/apps/details?id=com.Tableau.TableauApp) en Google Play

Cuando hay disponibles actualizaciones de Tableau Mobile, las gestiona el servicio de actualizaciones de cada dispositivo.Si desea que los usuarios cuenten siempre con la última versión, indíqueles que activen las actualizaciones automáticas de aplicaciones en la configuración de su sistema.

**Nota:** Tableau Mobile no está disponible en la App Store de Apple en China continental.

## Implementar la aplicación con administración de dispositivos móviles

Los sistemas de administración de datos maestros (MDM) controlan todos los aspectos de los dispositivos móviles, de modo que los administradores pueden supervisar, actualizar y eliminar aplicaciones y datos de forma remota.

Para que Tableau Mobile esté disponible para usuarios de su catálogo de aplicaciones internas, añádalo a su sistema de MDM según la información siguiente:

- [Ayuda de VMWare Workspace ONE](https://docs.vmware.com/en/VMware-Workspace-ONE-UEM/services/Application_Management/GUID-DeployPublicApps.html)
- [Ayuda de MobileIron](http://mi.extendedhelp.mobileiron.com/53/all/en/desktop/App_Catalog.htm#To_add_an_app_from_a_public_store)
- [Ayuda de Citrix Endpoint Management](https://docs.citrix.com/es-es/citrix-endpoint-management/apps.html#add-a-public-app-store-app) (antes XenMobile)
- [Ayuda de Microsoft Intune](https://docs.microsoft.com/es-es/mem/intune/apps/apps-add)

**Nota:** aunque otros proveedores de MDM pueden funcionar con Tableau Mobile, Tableau no los ha probado y no les ofrece soporte.

## Implementar la aplicación con administración de aplicaciones móviles

En los sistemas de administración de aplicaciones móviles (MAM), los administradores controlan aplicaciones específicas y dejan las aplicaciones y los datos personales sin modificar.

Para que Tableau Mobile esté disponible para usuarios de su catálogo de aplicaciones internas, siga las instrucciones de su sistema MAM y añada las aplicaciones específicas de cada proveedor que se muestran más abajo.

**La aplicación Tableau Mobile para Workspace ONE se va a retirar.**

Para que sus usuarios puedan seguir accediendo a Tableau Mobile, pídales que descarguen la aplicación Tableau Mobile predeterminada o implemente la aplicación Tableau Mobile para Microsoft Intune.Cuando se retire la aplicación Tableau Mobile para Workspace ONE, se eliminará de la App Store.Los usuarios que ya hayan instalado la aplicación Tableau Mobile para Workspace ONE seguirán teniendo acceso a la aplicación, pero no se garantiza la funcionalidad de la aplicación retirada.

| Sistema | Documentación | Aplicaciones |
| --- | --- | --- |
| BlackBerry UEM | [Ayuda de BlackBerry UEM](https://docs.blackberry.com/en/endpoint-management/blackberry-uem/12_16/administration/managing-apps/adr1370355657809/adr1403620751156) | [Aplicación de Android para BlackBerry](https://play.google.com/store/apps/details?id=com.Tableau.TableauApp.blackberry)  
[Aplicación de iOS para BlackBerry](https://apps.apple.com/us/app/tableau-mobile-for-blackberry/id1280214135) |
| Microsoft Intune | [Ayuda de Microsoft Intune](https://docs.microsoft.com/es-es/mem/intune/apps/apps-add) | [Aplicación de Android para Intune](https://play.google.com/store/apps/details?id=com.Tableau.TableauApp.Intune)  
[Aplicación de iOS para Intune](https://apps.apple.com/us/app/tableau-mobile-for-intune/id1500089067) |
| VMware Workspace ONE | [Ayuda de VMWare Workspace ONE](https://docs.vmware.com/en/VMware-Workspace-ONE-UEM/services/Application_Management/GUID-DeployPublicApps.html) | [Aplicación de iOS para Workspace ONE](https://apps.apple.com/us/app/tableau-mobile-workspace-one/id1367669730) |

Si utiliza Tableau Mobile para BlackBerry o Tableau Mobile para Workspace ONE, invite a los usuarios a descargar la versión más reciente de la aplicación.La versión heredada (versiones 19.225.1731 y anteriores) ya no es compatible.

**Aviso:** ofrecer instrucciones detalladas sobre MDM y MAM queda fuera del alcance de la documentación y el soporte de Tableau.Para obtener ayuda, póngase en contacto con su proveedor de MDM o MAM.

## Configurar Tableau Mobile para Intune con Microsoft Entra ID

Como anunció Microsoft Intune, [Las aplicaciones iOS encapsuladas y las aplicaciones de iOS que usan el SDK de aplicaciones de Intune requerirán el registro de aplicaciones de Azure AD](https://learn.microsoft.com/en-us/mem/intune/fundamentals/whats-new#wrapped-ios-apps-and-ios-apps-using-the-intune-app-sdk-will-require-azure-ad-app-registration).Tableau Mobile para Intune debe registrarse en su entorno de Microsoft Entra ID (anteriormente Azure Active Directory) antes del 31 de marzo de 2024.Para ello, su administrador de Microsoft Entra debe dar su consentimiento en nombre de su organización para que Tableau Mobile para Intune acceda a las API que se comunican con los puntos de conexión de Intune.Estas API permiten a Tableau Mobile Intune recuperar las políticas MAM.Si no otorga su consentimiento, los usuarios no podrán acceder a la aplicación Tableau Mobile para Intune después del 31 de marzo de 2024.

Tanto las implementaciones nuevas de Tableau Mobile para Intune como las ya existentes deben completar el siguiente procedimiento para otorgar el consentimiento.

1. Complete la Opción A o la Opción B para otorgar el consentimiento.
    1. 1. Como administrador de Microsoft Entra, introduzca la siguiente URL, reemplazando `{tenent_id}` por el ID de su organización.Este ID se puede encontrar en la configuración del inquilino de su entorno de Microsoft Entra.
            
            `https://login.microsoftonline.com/{tenant_id}/adminconsent?client_id=898f300f-eef0-4d51-82df-f8e51b1c82a3`
            
            El ID `{client_id}` de la URL es el ID global de la aplicación de Tableau Mobile para Intune: `898f300f-eef0-4d51-82df-f8e51b1c82a3`.
        2. ![El cuadro de diálogo con los permisos solicitados por Microsoft](/tableau/current/es-es/mobile/mobile-admin/es-es/Img/intune_ad_consent.png)
            
            En la pantalla Permissions Requested (Permisos solicitados), seleccione Accept (Aceptar).
    2. 1. Descargue la aplicación [Tableau Mobile para Intune](https://apps.apple.com/us/app/tableau-mobile-for-intune/id1500089067) de la tienda de aplicaciones de iOS como administrador de Microsoft Entra.
        2. Inicie sesión en la aplicación Tableau Mobile para Intune.
        3. ![El cuadro de diálogo con los permisos solicitados por Microsoft](/tableau/current/es-es/mobile/mobile-admin/es-es/Img/intune_app_consent.png)
            
            En la pantalla Permissions Requested (Permisos solicitados), seleccione Consent on behalf of your organization (Consentimiento en nombre de su organización) y luego seleccione Accept (Aceptar).
2. En el Centro de administración de Microsoft Entra, seleccione Enterprise Applications (Aplicaciones empresariales) > Tableau Mobile for Intune (Tableau Mobile para Intune) > Permissions (Permisos).Asegúrese de otorgar su consentimiento tanto a Microsoft Graph como a Microsoft Mobile Application Management.
    
    ![Permisos de Tableau Mobile para Intune](/tableau/current/es-es/mobile/mobile-admin/es-es/Img/intune_permissions.png)
    
    Para obtener más información sobre cómo otorgar su consentimiento, consulte los siguientes artículos de ayuda de Microsoft Entra:
    
    - [Concesión del consentimiento del administrador para todo el inquilino a una aplicación (en inglés)](https://learn.microsoft.com/en-us/entra/identity/enterprise-apps/grant-admin-consent?pivots=portal)
    - [Consentimiento de usuario y administrador en Microsoft Entra ID (en inglés)](https://learn.microsoft.com/en-us/entra/identity/enterprise-apps/user-admin-consent-overview)
3. Asigne usuarios y grupos a la aplicación Tableau Mobile para Intune y asegúrese de que los usuarios que agrega disponen de una licencia de Intune válida.Siga las instrucciones del artículo de ayuda de Microsoft Entra: [Administrar la asignación de usuarios y grupos a una aplicación (en inglés)](https://learn.microsoft.com/en-us/entra/identity/enterprise-apps/assign-user-or-group-access-portal?pivots=portal).
4. Para validar el registro de Microsoft Entra ID, establezca la clave de configuración de la aplicación `com.microsoft.intune.mam.IntuneMAMOnly.RequireAADRegistration` en `true`.Para obtener más información sobre el uso de claves de configuración de aplicaciones, consulte [Personalizar Tableau Mobile con AppConfig](https://help.tableau.com/current/mobile/mobile-admin/es-es/admin_mobile_ace.htm).
5. Asigne una directiva de protección de aplicaciones a la aplicación Tableau Mobile para Intune.Cuando asigne la directiva, seleccione Tableau Mobile for Intune (Tableau Mobile para Intune) en Public apps (Aplicaciones públicas) para seleccionar la aplicación específica.Para obtener más instrucciones sobre cómo asignar directivas de protección de aplicaciones, consulte el artículo de ayuda de Microsoft Entra: [Creación y asignación de directivas de protección de aplicaciones (en inglés)](https://learn.microsoft.com/en-us/mem/intune/apps/app-protection-policies).