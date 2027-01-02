---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a4274cb72a8f12abde4a2dd17988f3f9c87a8e4db6bb6d6519070599af4caa5e
title: Configurar SAML con el IdP de Salesforce en Tableau Server
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server-linux/saml_config_salesforce_server.md
canonical_url: https://help.tableau.com/current/server-linux/es-es/saml_config_salesforce_server.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4b2664801ec5f918533a02bc99fae8a9ddabcdbc9772ad420b2bb368e8ef289e
description: Configure Salesforce as a SAML identity provider on Tableau Server.
---
[Saltar al contenido principal](#main-content)

# Configurar SAML con el IdP de Salesforce en Tableau Server

Este tema proporciona los pasos de la hoja de ruta que describen cómo configurar SAML en Tableau Server con el IdP de Salesforce.

Este tema también explica cómo habilitar el componente web Lightning (LWC). El LWC permite a los administradores de Salesforce incrustar una visualización de Tableau dentro de una página Lightning. Cuando se configura el SSO en el LWC de la visualización de Tableau Server, la experiencia de usuario es fluida: después de que el usuario inicie sesión en Salesforce, las vistas de Tableau insertadas funcionarán sin tener que volver a autentificarse en Tableau Server.

## Activar Salesforce como proveedor de identidad SAML

Si aún no ha configurado Salesforce como IdP, siga el procedimiento [Habilitar Salesforce como proveedor de identidad de SAML](https://help.salesforce.com/articleView?id=sf.identity_provider_enable.htm&type=5) en el sitio de ayuda de Salesforce.

Durante el proceso para habilitar Salesforce como IdP SAML, deberá especificar un certificado o Salesforce generará un certificado autofirmado para usar con SAML. Descargue este certificado (archivo .crt) y el archivo de metadatos del proveedor asociado (.xml). Necesitará estos activos en el siguiente paso.

## Configurar SAML en Tableau Server

Con el certificado y los archivos de metadatos que descargó en el paso anterior, siga el procedimiento en [Configurar SAML en todo el servidor](https://help.tableau.com/current/server-linux/es-es/config_saml.htm).

Como parte del proceso de configuración, generará un ID de entidad SAML y una URL de inicio de sesión para Tableau Server. Necesitará estos activos para el siguiente paso.

(Opcional) Una vez que haya configurado SAML en todo el servidor, puede configurar SAML específico del sitio en Tableau Server. Consulte [Configurar SAML específico de un sitio](https://help.tableau.com/current/server-linux/es-es/saml_site_specific.htm).

## Agregar Tableau Server como una aplicación cliente externa o conectada en Salesforce

Para habilitar la integración de Tableau con Salesforce, debe configurar la integración de aplicaciones en Salesforce. Recomendamos usar aplicaciones cliente externo. Si está disponible, puede utilizar las aplicaciones conectadas de Salesforce.

### Aplicación cliente externa (recomendado)

Siga el procedimiento descrito en el tema [Integrar un proveedor de servicios de SSO de SAML como una aplicación de cliente externo](https://help.salesforce.com/s/articleView?id=xcloud.meta_external_client_app_saml.htm&type=5) en la Ayuda de Salesforce.

### Aplicación conectada (obsoleto)

> [!WARNING]
> 
> **Importante:** A partir de la versión de primavera de 2026 de Salesforce, la creación de aplicaciones conectadas está restringida. Puede seguir utilizando las aplicaciones conectadas existentes durante y después de la primavera de 2026, pero se recomienda encarecidamente utilizar aplicaciones cliente externas. Para obtener más información, consulte lo siguiente en la ayuda de Salesforce: [En la primavera del 2026 ya no se podrán crear nuevas aplicaciones conectadas](https://help.salesforce.com/s/articleView?id=005228017), [Crear una aplicación de cliente externo](https://help.salesforce.com/s/articleView?id=xcloud.create_a_local_external_client_app.htm&type=5) y [Migración de aplicación conectada a aplicación de cliente externo.](https://help.salesforce.com/s/articleView?id=xcloud.connected_app_to_external_client_app_migration.htm&type=5)

Siga el procedimiento descrito en el tema [Integrar proveedores de servicio como aplicaciones conectadas con SAML 2.0](https://help.salesforce.com/articleView?id=sf.connected_app_create_saml_sso.htm&type=5) en la ayuda de Salesforce.

En este proceso, creará una nueva aplicación conectada (Tableau Server). A continuación se presentan algunos detalles importantes:

- Seleccione "Habilitar SAML"
- Escriba el ID de entidad y la URL de inicio de sesión que generó al configurar Tableau en la sección anterior. De forma predeterminada, la URL de inicio de sesión es `https://<tableauserver>/wg/saml/SSO/index.html`.
- Para el certificado de IdP, asegúrese de seleccionar el mismo certificado que especificó o generó cuando habilitó Salesforce como proveedor de SAML.
- Para permitir que los usuarios inicien sesión en Tableau Server desde su organización, administre el acceso a su aplicación conectada asignando los perfiles o conjuntos de permisos adecuados.

## Habilitar el componente web Lightning

Para habilitar LWC para el SSO SAML en Tableau Server, debe habilitar la autenticación en el marco. Antes de habilitar LWC, actualice a la última versión de mantenimiento de Tableau Server. Dos detalles adicionales de la versión son importantes:

- Si no está ejecutando la última versión de mantenimiento y sus usuarios ejecutan navegadores Chrome para acceder a Salesforce Lightning, consulte el artículo de la base de conocimientos de Tableau, [Las vistas insertadas no se cargan después de actualizar a Chrome 80](https://kb.tableau.com/articles/issue/embedded-views-fail-to-load-after-updating-to-chrome-80?lang=es-es).
- Si usa LWC con SAML específico del sitio en Tableau Server, debe ejecutar Tableau Server 2020.4 o posterior.

Una vez que haya configurado SAML en Tableau Server, ejecute los siguientes comandos de TSM para habilitar la autenticación en el marco:

`tsm configuration set -k wgserver.saml.iframed_idp.enabled -v true`

`tsm pending-changes apply`

## Insertar vistas de Tableau en Salesforce

Una vez que haya configurado Tableau Server para SSO, puede instalar LWC en su organización de Salesforce e incrustar vistas de Tableau. Consulte [Insertar vistas de Tableau en Salesforce](https://help.tableau.com/current/pro/desktop/es-es/embed_ex_lwc.htm).