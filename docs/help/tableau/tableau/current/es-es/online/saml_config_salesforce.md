---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 023019ec6e904f49e97ab9fb2a0a02721ae38c25a5cb42b8fbce0094f9d7d1b8
title: Configurar SAML con Salesforce
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/online/saml_config_salesforce.md
canonical_url: https://help.tableau.com/current/online/es-es/saml_config_salesforce.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4b0f94a0777b3db53d575487f8ee1ec1a2b36d5fa237f4ff3b8805b5f4b3256d
description: Configure Salesforce as a SAML identity provider for Tableau Cloud or TCM.
---
[Saltar al contenido principal](#main-content)

# Configurar SAML con Salesforce

Si ha configurado Salesforce como su proveedor de identidades (IdP) de SAML, use la información incluida en este tema junto con la documentación de Salesforce para añadir Tableau Cloud o Tableau Cloud Manager (TCM) a sus aplicaciones de inicio de sesión único.

**Notas:** 

- Estos pasos reflejan la aplicación de Salesforce y pueden cambiar sin nuestro conocimiento. Si los pasos descritos aquí no coinciden con las pantallas que ve en Salesforce, puede usar los [pasos de configuración de SAML](https://help.tableau.com/current/online/es-es/saml_config_site.htm#SAML), los genéricos y la documentación de Salesforce.
- A partir de febrero de 2022, la autenticación multifactor (MFA) con Salesfoce es un requisito de Tableau Cloud y Salesforce.
- Los pasos de configuración en el IdP pueden estar en un orden diferente al que ve en Tableau Cloud o TCM.

## Paso 1: Configurar SAML en Tableau Cloud o TCM

Para configurar la aplicación de Salesforce, tiene que usar información de la configuración de SAML para Tableau Cloud o TCM.

1. Inicie sesión en Tableau Cloud como administrador de sitio y seleccione Configuración > Autenticación.
2. En la pestaña Autenticación, haga clic en el botón Nueva configuración, seleccione SAML desde el menú desplegable Autenticación y luego escriba un nombre para la configuración.
    
    ![Captura de la configuración de autenticación del sitio de Tableau Cloud (nueva página de configuración)](/tableau/current/es-es/online/es-es/Img/saml_config_site3.png)
    
    **Nota:** Las configuraciones creadas antes de enero de 2025 (Tableau 2024.3) no se pueden cambiar de nombre.

Como alternativa, en TCM haga lo siguiente:

1. Inicie sesión en TCM como administrador de nube y seleccione Configuración > Autenticación.
2. Seleccione el Habilitar un método de autenticación adicional y seleccione SAML desde el menú desplegable Autenticación.
3. Haga clic en la flecha desplegable Configuración (requerida).

## Paso 2: Configurar la aplicación Tableau Cloud en su IdP

Para integrar un proveedor de servicios con su organización de Salesforce, utilice una aplicación cliente externa que implemente SAML 2.0. Para obtener más información, consulte [Configurar los ajustes y las políticas de SAML 2.0 de la aplicación de cliente externo](https://help.salesforce.com/s/articleView?id=xcloud.configure_external_client_app_saml.htm&type=5) en la ayuda de Salesforce.

Como alternativa, puede seguir los pasos descritos en [Configurar el SSO de Salesforce a Tableau Cloud](https://help.salesforce.com/articleView?id=identity_provider_examples_tableau_online.htm&type=5) (obsoleto) si las aplicaciones conectadas de Salesforce siguen estando disponibles.

## Paso 3: agregar usuarios al sitio de Tableau Cloud o TCM habilitado para SAML Cloud Manager

1. Cuando termine de realizar los pasos para configurar Salesforce, vuelva a su sitio de Tableau Cloud o TCM.
2. Complete la configuración de SAML agregando los usuarios que asignó en la página Asignación de perfil de aplicación de Salesforce a Tableau Cloud o TCM seleccionando los usuarios existentes de Tableau Cloud o TCM o agregue nuevos usuarios que desee aprobar para SAML.
    
    Al agregar o importar usuarios, también se especifica el tipo de autenticación. En la página Usuarios, puede cambiar el tipo de autenticación de los usuarios en cualquier momento tras agregarlos. Para obtener más información, consulte uno de los siguientes artículos:
    
    - [Añadir usuarios a un sitio](https://help.tableau.com/current/online/es-es/sites_addusers.htm) o [Importar usuarios](https://help.tableau.com/current/online/es-es/users_import.htm) para Tableau Cloud
    - [Administrar usuarios con Tableau Cloud Manager](https://help.tableau.com/current/online/es-es/cloud_manager_users.htm) para TCM