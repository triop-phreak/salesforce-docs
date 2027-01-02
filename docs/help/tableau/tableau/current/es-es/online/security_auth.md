---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: fb22d122a672806b17f7c367a7864ffbd9aa321096879a1cd58b5f3c2ebc2257
title: Autenticación
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/online/security_auth.md
canonical_url: https://help.tableau.com/current/online/es-es/security_auth.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 17229c271c5154c47a516809a171e0f394dcab6f3f4e6555bf65aeeb774650b0
description: Understand authentication options for signing in to Tableau Cloud.
---
[Saltar al contenido principal](#main-content)

# Autenticación

La autenticación hace referencia a las opciones sobre cómo los usuarios pueden iniciar sesión en su sitio de Tableau Cloud y cómo pueden acceder a él tras el inicio de sesión por primera vez. La autenticación comprueba la identidad de un usuario.

Tableau Cloud admite varios tipos de autenticación, que puede configurar en la página Autenticación:

Este tema está destinado a administradores de sitios que configuran la autenticación en un sitio. Para administradores de la nube que configuran la autenticación para Tableau Cloud Manager, consulte [Autenticación de Tableau Cloud Manager](https://help.tableau.com/current/online/es-es/cloud_manager_auth.htm).

Independientemente del tipo de autenticación que configure para su sitio, se requiere autenticación multifactor (MFA) al acceder a Tableau Cloud. Este requisito contractual entró en vigor el 1 de febrero de 2022. Para obtener más información, consulte [Acerca de la autenticación multifactor y Tableau Cloud](#mfa_requirement).

- **Tableau con MFA:** este es el tipo de autenticación integrado y predeterminado. Requiere que los usuarios proporcionen una combinación de 1) credenciales de Tableau (también llamadas TableauID), que consisten en un nombre de usuario y una contraseña que se almacenan en Tableau Cloud, y 2) un método de verificación MFA, como una aplicación de autenticación o una clave de seguridad, para confirmar la identidad de un usuario. Para obtener más información, consulte [Autenticación multifactor y Tableau Cloud](https://help.tableau.com/current/online/es-es/to_security_mfa.htm).
    
    - **Tableau:** si Tableau aún no ha actualizado su sitio para requerir Tableau con MFA, puede continuar usando este tipo de autenticación de forma temporal. Los usuarios introducen sus credenciales de TableauID directamente en la página de inicio de sesión de Tableau Cloud.
- **Google:** Si su organización utiliza aplicaciones de Google, puede habilitar Tableau Cloud de modo que pueda usar cuentas de Google para el inicio de sesión único (SSO) con MFA usando OpenID Connect (OIDC). Cuando habilita la autenticación de Google, se dirige a los usuarios a la página de inicio de sesión de Google para que introduzcan sus credenciales, almacenadas por Google.
- **OIDC:** otra forma de utilizar SSO es a través de OpenID Connect (OIDC) genérico. Para hacerlo, use un proveedor de identidad de terceros (IdP) con MFA y configure el sitio para establecer una relación de confianza con el IdP. Al habilitar OIDC, los usuarios se redirigen a la página de inicio de sesión del IdP, donde introducen sus credenciales de inicio de sesión único, que ya tiene almacenadas el IdP.
- **Salesforce:** si su organización utiliza Salesforce, puede habilitar Tableau Cloud de modo que pueda usar cuentas de Salesforce para el inicio de sesión único (SSO) con MFA usando OpenID Connect (OIDC). Cuando habilita la autenticación de Salesforce, se dirige a los usuarios a la página de inicio de sesión de Salesforce para que introduzcan sus credenciales, que se almacenan y administran en Salesforce. Es posible que se requiera una configuración mínima. Para obtener más información, consulte [Autenticación de Salesforce](https://help.tableau.com/current/online/es-es/security_auth_sfdc.htm).
- **SAML:** otra forma de utilizar SSO es a través de Security Assertion Markup Language (SAML). Para hacerlo, use un proveedor de identidad de terceros (IdP) con MFA y configure el sitio para establecer una relación de confianza con el IdP. Al habilitar SAML, los usuarios se redirigen a la página de inicio de sesión del IdP, donde introducen sus credenciales de inicio de sesión único, que ya tiene almacenadas el IdP.

**Notas:**

- Los permisos de acceso y administración se implementan a través de los roles de sitio. Los roles en el sitio definen qué usuarios son administradores y cuáles consumen y publican contenido en el sitio. Para obtener más información sobre los administradores, roles de sitio, grupos, usuarios invitados y tareas administrativas relacionadas con los usuarios, consulte [Administrar usuarios y grupos](https://help.tableau.com/current/online/es-es/users.htm) y [Establecer los roles de sitio de los usuarios](https://help.tableau.com/current/online/es-es/users_site_roles.htm).
- En el contexto de la autenticación, es importante entender que los usuarios no están autorizados a acceder a fuentes de datos externas a través de Tableau Cloud solo por tener una cuenta. Es decir, en la configuración predeterminada, Tableau Cloud no actúa como proxy para las fuentes de datos externas. Este tipo de acceso requiere una configuración adicional de la fuente de datos en Tableau Cloud o la autenticación en la fuente de datos cuando el usuario se conecta desde Tableau Desktop.

### Acerca de la autenticación multifactor y Tableau Cloud

Para adelantarse al aumento y las amenazas de seguridad en constante evolución que pueden paralizar una organización, La autenticación MFA se convirtió en un requisito de Tableau Cloud a partir del 1 de febrero de 2022. MFA es una herramienta eficaz para mejorar la seguridad de inicio de sesión y proteger su organización y sus datos contra amenazas de seguridad. Para obtener más información, consulte las [Preguntas frecuentes sobre la autenticación multifactor](https://help.salesforce.com/apex/HTViewSolution?urlname=Salesforce-Multi-Factor-Authentication-FAQ) de Salesforce en la Ayuda de Salesforce.

Para mejorar la segurida de la cuenta, la autenticación multifactor (MFA) es un método de autenticación que se debe utilizar junto con uno de los otros métodos de autenticación descritos anteriormente. MFA se puede implementar de una de estas dos formas:

- **SSO y MFA (método recomendado):** para cumplir el requisito de la MFA, recomendamos que habilite MFA con su proveedor de identidad (IdP) de SSO.
- **Tableau con MFA (método alternativo):** si no trabaja directamente con un IdP de SSO, puede habilitar una combinación de 1) credenciales de TableauID, que se almacenan con Tableau Cloud, y 2) un método de verificación adicional antes de que usted y sus usuarios puedan acceder al sitio. También recomendamos que los usuarios configuren códigos de recuperación como método de verificación de respaldo solo para casos de emergencia. Para obtener más información, consulte [Autenticación multifactor y Tableau Cloud](https://help.tableau.com/current/online/es-es/to_security_mfa.htm).

### Acerca de las configuraciones de Google, OIDC, Salesforce o SAML

Si habilita la autenticación deGoogle, OIDC, Salesforce o SAML en su sitio, puede seleccionar qué usuarios quiere que inicien sesión con credenciales externas y cuáles deben usar las credenciales de Tableau (ID de Tableau). Puede admitir Tableau y uno o varios proveedores externos en un sitio, pero cada usuario debe estar configurado para usar uno de estos dos tipos. Puede configurar las opciones de autenticación de usuarios en la página Usuarios.

**Importante:** Además de estos requisitos de autenticación, le recomendamos que tenga una cuenta de administrador de sitio dedicada que esté siempre configurada para la autenticación Tableau con MFA. Si se produce un problema con SAML o el IdP, una cuenta dedicada de Tableau con MFA garantiza que siempre tenga acceso al sitio.

#### Notas sobre la configuración de métodos de autenticación adicionales

A partir de enero de 2025 (Tableau 2024.3), podrá configurar uno o más métodos de autenticación para su sitio.

Cada configuración de autenticación requiere un nombre. Las configuraciones existentes que se crearon antes de enero de 2025 recibirán un nombre automáticamente. Por ejemplo, si SAML se configuró para su sitio antes de enero de 2025, el nombre de la configuración es “SAML inicial”. Los nombres de las configuraciones existentes no se pueden cambiar.

La cantidad máxima de configuraciones que puede tener un sitio depende de cuándo se creó el sitio y si se configuró SAML u OIDC.

- Para los sitios creados antes de la actualización de enero de 2025:
    
    - Si configuró solo SAML o solo OIDC antes de la actualización de enero de 2025, puede crear hasta 19 configuraciones.
    - Si configuró SAML y luego OIDC u OIDC y luego SAML antes de la actualización de enero de 2025, puede crear hasta 18 configuraciones.
- Para los sitios creados después de la actualización de enero de 2025, puede crear hasta 20 configuraciones.

**Nota:** Las configuraciones se pueden habilitar, deshabilitar y eliminar. Sin embargo, la configuración SAML asociada con SCIM no se puede deshabilitar ni eliminar hasta que se desactive la capacidad SCIM. Para obtener más información sobre SCIM, consulte [SCIM](https://help.tableau.com/current/online/es-es/scim_config_online.htm).

## Permitir el acceso directo desde los clientes conectados de Tableau

De forma predeterminada, después de que los usuarios indiquen sus credenciales para iniciar sesión en un sitio, pueden acceder al sitio de Tableau Cloud directamente desde un cliente _conectado_ de Tableau. Para obtener más información, consulte [Acceder a los sitios desde clientes conectados](https://help.tableau.com/current/online/es-es/to_connected_clients.htm).

**Nota:** Opcionalmente, es posible que deba agregar`*.salesforce.com` si MFA con autenticación de Tableau está habilitado para su sitio y su entorno usa servidores proxy que impiden que los clientes accedan a otros servicios necesarios.

## Otros escenarios de autenticación: insertación e integración

Puede poner análisis directamente en los flujos de trabajo de sus usuarios integrando e insertando Tableau en portales web, aplicaciones y productos orientados al cliente personalizados. Para la integración de aplicaciones externas con Tableau Cloud y la inserción de contenido de Tableau Cloud, existen mecanismos adicionales para autenticar a los usuarios que acceden a Tableau según el flujo de trabajo previsto:

- **Integración con aplicaciones conectadas de Tableau:**
    
    - **Confianza directa**: las aplicaciones conectadas a Tableau permiten una experiencia de autenticación segura y sin problemas al facilitar una relación de confianza explícita entre el sitio de Tableau Cloud y las aplicaciones externas donde el contenido de Tableau está insertado. La relación de confianza proporciona a sus usuarios una experiencia de inicio de sesión único (SSO) sin tener que integrarse con un proveedor de identidad. El uso de aplicaciones conectadas también permite conseguir una forma programática de autorizar el acceso a la API de REST de Tableau mediante JSON Web Tokens (JWT). Para obtener más información, consulte [Configurar aplicaciones conectadas con confianza directa](https://help.tableau.com/current/online/es-es/connected_apps_direct.htm).
    - **Confianza OAuth 2.0**: puede registrar un servidor de autorización externo (EAS) con Tableau Cloud para establecer una relación de confianza entre el sitio y el EAS usando el protocolo estándar OAuth 2.0. La relación de confianza brinda a sus usuarios una experiencia de inicio de sesión único (SSO), a través de su IdP, al contenido insertado de Tableau. Además, el registro de un EAS permite conseguir una forma programática de autorizar el acceso a la API de REST de Tableau mediante JSON Web Tokens (JWT). Para obtener más información, consulte [Configurar aplicaciones conectadas con confianza de OAuth 2.0](https://help.tableau.com/current/online/es-es/connected_apps_eas.htm).
- **Integración de Salesforce:** aumente su análisis de datos a través de modelos de aprendizaje automático y análisis estadístico integral utilizando Einstein Discovery. Para obtener más información, consulte [Configurar la integración de Einstein Discovery](https://help.tableau.com/current/online/es-es/config_einstein_extensions.htm).
- **Integración de Slack:** haga que las notificaciones de Tableau estén disponibles para los usuarios de Tableau con licencia en su espacio de trabajo de Slack. Para obtener más información, consulte [Integrar Tableau con un espacio de trabajo de Slack](https://help.tableau.com/current/online/es-es/slack_admin.htm).

## Otros artículos de esta sección