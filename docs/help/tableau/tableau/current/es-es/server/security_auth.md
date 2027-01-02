---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e0f53f838937ee3a33e7a93819076cae088b402aca3b2ad5b4ea4431f1bd9a50
title: Autenticación
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server/security_auth.md
canonical_url: https://help.tableau.com/current/server/es-es/security_auth.htm
source_site: help.tableau.com
content_type: documentation
content_hash: af61e198a39b5ef00bb89dc5ac6a2eb93c0f0bb2da4fc65c3f787edb10780cec
description: Understand authentication options for signing in to Tableau Cloud.
---
[Saltar al contenido principal](#main-content)

# Autenticación

La autenticación comprueba la identidad de un usuario. Todos los usuarios que necesiten acceso a Tableau Server (ya sea para gestionar el servidor o para publicar, explorar o administrar contenido) deben estar representados como usuarios en el repositorio de Tableau Server. El método de autenticación lo puede llevar a cabo Tableau Server ("autenticación local") o un proceso externo. En el segundo caso, debe configurar Tableau Server para las tecnologías de autenticación externa, como Kerberos, SSPI, SAML u OpenID. En cualquier caso, tanto si la autenticación es local como externa, todas las identidades de los usuarios deben estar representadas en el repositorio de Tableau Server. El repositorio administra los metadatos de autorización para las identidades de usuario.

¿Busca Tableau Server en Linux? Consulte [Autenticación](https://help.tableau.com/current/server-linux/es-es/security_auth.htm "Abre el tema en una nueva pestaña del navegador").

Aunque las identidades de usuario se representan y almacenan básicamente en el repositorio de Tableau Server, debe administrar las cuentas de usuario para Tableau Server en un almacén de identidades. Existen dos opciones de almacenes de identidades, que son mutuamente excluyentes: LDAP y locales. Tableau Server admite directorios LDAP arbitrarios, pero se ha optimizado para la implementación de LDAP en Active Directory. Como alternativa, si no ejecuta un directorio LDAP, puede usar el almacén de identidades local de Tableau Server. Para obtener más información, consulte [Almacén de identidades](https://help.tableau.com/current/server/es-es/plan_identity_store.htm).

Como se muestra en la tabla siguiente, el tipo de almacén de identidades que implemente determinará en parte sus opciones de autenticación.

<table style="width: 100%;" class="simple-table"><colgroup><col style="width: 10%;"><col style="width: 10%;"><col style="width: 10%;"><col style="width: 10%;"><col style="width: 10%;"><col style="width: 10%;"><col style="width: 10%;"><col style="width: 10%;"><col style="width: 10%;"><col style="width: 10%;"></colgroup><tbody><tr><th rowspan="2"><p rowspan="2">Almacén de&nbsp;</p><p rowspan="2">identidades</p></th><th colspan="9">Mecanismo de autenticación</th></tr><tr><td>Básico</td><td>SAML</td><td>SAML de sitio</td><td>Kerberos</td><td>(Solo Windows)<p>Automático</p><p>Iniciar sesión</p><p>(Inicio de sesión automático</p><p>SSPI)</p></td><td>OpenID<p>Conectar</p></td><td>Aplicaciones conectadas</td><td>Autenticación<p>de confianza</p></td><td>SSL<p>mutua</p></td></tr><tr><td>Local</td><td style="text-align: center;">X</td><td style="text-align: center;">X</td><td style="text-align: center;">X</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">X</td><td style="text-align: center;">X</td><td style="text-align: center;">X</td><td style="text-align: center;">X</td></tr><tr><td>Active<p>Directory</p></td><td style="text-align: center;">X</td><td style="text-align: center;">X</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">X</td><td style="text-align: center;">X</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">X</td><td style="text-align: center;">X</td><td style="text-align: center;">X</td></tr><tr><td>LDAP</td><td style="text-align: center;">X</td><td style="text-align: center;">X</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">X</td><td style="text-align: center;">X</td><td style="text-align: center;">X</td></tr></tbody></table>

Los permisos de acceso y administración se implementan a través de los roles de sitio. Los roles de sitio definen qué usuarios son administradores y cuáles consumen y publican contenido en el servidor. Para obtener más información sobre los administradores, roles de sitio, grupos, usuarios invitados y tareas administrativas relacionadas con los usuarios, consulte [Usuarios](https://help.tableau.com/current/server/es-es/users.htm) y [Roles de sitio para usuarios](https://help.tableau.com/current/server/es-es/users_site_roles.htm).

**Nota:** En el contexto de la autenticación, es importante entender que los usuarios no están autorizados a acceder a fuentes de datos externas a través de Tableau Server solo por tener una cuenta en el servidor. Es decir, en la configuración predeterminada, Tableau Server no actúa como proxy para las fuentes de datos externas. Este tipo de acceso requiere una configuración adicional de la fuente de datos en Tableau Server o la autenticación en la fuente de datos cuando el usuario se conecta desde Tableau Desktop.

## Compatibilidad de la autenticación de complementos

Algunos métodos de autenticación se pueden utilizar conjuntamente. En la siguiente tabla se muestran los métodos de autenticación que se pueden combinar. Las casillas marcadas con una "X" indican un conjunto de autenticaciones compatible. Las celdas en blanco indican conjuntos de autenticaciones incompatibles.

<table style="width: 100%;" class="simple-table"><colgroup><col style="width: 11%;"><col style="width: 11%;"><col style="width: 11%;"><col style="width: 11%;"><col style="width: 11%;"><col style="width: 11%;"><col style="width: 11%;"><col style="width: 11%;"><col style="width: 11%;"></colgroup><tbody><tr><th>&nbsp;</th><td>Aplicaciones conectadas</td><td>Autenticación de confianza</td><td>SAML en todo el servidor</td><td>SAML de sitio</td><td>Kerberos</td><td>(Solo Windows)<p>de Microsoft (Inicio de sesión automático</p><p>SSPI)</p></td><td>SSL mutua</td><td>OpenID Connect</td></tr><tr><td>Aplicaciones conectadas de Tableau</td><td style="text-align: center;">N/D</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">X</td><td style="text-align: center;">X</td><td style="text-align: center;">X</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">X</td><td style="text-align: center;">X</td></tr><tr><td>Autenticación de confianza</td><td>&nbsp;</td><td style="text-align: center;">N/D</td><td style="text-align: center;">X</td><td style="text-align: center;">X</td><td style="text-align: center;">X</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">X</td><td style="text-align: center;">X</td></tr><tr><td>SAML en todo el servidor</td><td style="text-align: center;">X</td><td style="text-align: center;">X</td><td style="text-align: center;">N/D</td><td style="text-align: center;">X</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">&nbsp;</td></tr><tr><td>SAML de sitio</td><td style="text-align: center;">X</td><td style="text-align: center;">X</td><td style="text-align: center;">X</td><td style="text-align: center;">N/D</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">&nbsp;</td></tr><tr><td>Kerberos</td><td style="text-align: center;">X</td><td style="text-align: center;">X</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">N/D</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">&nbsp;</td></tr><tr><td>de Microsoft (Microsoft SSPI)</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">N/D</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">&nbsp;</td></tr><tr><td>SSL mutua</td><td style="text-align: center;">X</td><td style="text-align: center;">X</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">N/D</td><td style="text-align: center;">&nbsp;</td></tr><tr><td>OpenID Connect</td><td style="text-align: center;">X</td><td style="text-align: center;">X</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">N/D</td></tr><tr><td>Token de acceso personal (PAT)</td><td style="text-align: center;"><b>*</b></td><td style="text-align: center;"><b>*</b></td><td style="text-align: center;"><b>*</b></td><td style="text-align: center;"><b>*</b></td><td style="text-align: center;"><b>*</b></td><td style="text-align: center;"><b>*</b></td><td style="text-align: center;"><b>*</b></td><td style="text-align: center;"><b>*</b></td></tr></tbody></table>

**\*** Los PAT, por diseño, no funcionan directamente con el mecanismo de autenticación enumerado en estas columnas para autenticarse en la API de REST. En su lugar, los PAT usan las credenciales de la cuenta de usuario de Tableau Server para autenticarse en la API de REST.

## Compatibilidad de autenticación de cliente

### Autenticación manejada a través de una interfaz de usuario (IU)

<table style="width: 100%;" class="simple-table"><colgroup><col style="width: 9%;"><col style="width: 9%;"><col style="width: 9%;"><col style="width: 9%;"><col style="width: 9%;"><col style="width: 9%;"><col style="width: 9%;"><col style="width: 9%;"><col style="width: 9%;"><col style="width: 9%;"><col style="width: 9%;"></colgroup><tbody><tr><th rowspan="2"><p rowspan="2">Clientes</p></th><th colspan="9">Mecanismo de autenticación</th><td>&nbsp;</td></tr><tr><td>Básico</td><td>SAML</td><td>SAML de sitio</td><td>Kerberos</td><td>(Solo Windows)<p>Automático</p><p>Iniciar sesión</p><p>(Microsoft</p><p>SSPI)</p></td><td>OpenID<p>Conectar</p></td><td>Aplicaciones conectadas</td><td>Autenticación<p>de confianza</p></td><td>SSL<p>mutua</p></td><td>Token de acceso personal (PAT)</td></tr><tr><td><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span></td><td style="text-align: center;">X</td><td style="text-align: center;">X</td><td style="text-align: center;">X</td><td style="text-align: center;">X</td><td style="text-align: center;">X</td><td style="text-align: center;">X</td><td>&nbsp;</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">X</td><td>&nbsp;</td></tr><tr><td><p>Tableau Prep Builder</p></td><td style="text-align: center;">X</td><td style="text-align: center;">X</td><td style="text-align: center;">X</td><td style="text-align: center;">X</td><td style="text-align: center;">X</td><td style="text-align: center;">X</td><td>&nbsp;</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">X</td><td>&nbsp;</td></tr><tr><td>Tableau Mobile</td><td style="text-align: center;">X</td><td style="text-align: center;">X</td><td style="text-align: center;">X</td><td style="text-align: center;">X<p>(Solo para iOS<b>*</b>)</p></td><td style="text-align: center;">X<p><b>**</b></p></td><td style="text-align: center;">X</td><td>&nbsp;</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">X</td><td>&nbsp;</td></tr><tr><td>Navegadores web</td><td style="text-align: center;">X</td><td style="text-align: center;">X</td><td style="text-align: center;">X</td><td style="text-align: center;">X</td><td style="text-align: center;">X</td><td style="text-align: center;">X</td><td style="text-align: center;">X<p><b>***</b></p></td><td style="text-align: center;">X</td><td style="text-align: center;">X</td><td>&nbsp;</td></tr></tbody></table>

**\*** Kerberos SSO no es compatible con Android, pero es posible recurrir al nombre de usuario y la contraseña. Para obtener más información, consulte [Nota 5: Plataforma Android](https://help.tableau.com/current/server/es-es/kerberos_browser.htm#note5).

**\*\*** SSPI no es compatible con la versión de Workspace ONE de la aplicación Tableau Mobile.

**\*\*\*** Solo en flujos de trabajo de inserción.

### Autenticación manejada programáticamente

<table style="width: 100%;" class="simple-table"><colgroup><col style="width: 9%;"><col style="width: 9%;"><col style="width: 9%;"><col style="width: 9%;"><col style="width: 9%;"><col style="width: 9%;"><col style="width: 9%;"><col style="width: 9%;"><col style="width: 9%;"><col style="width: 9%;"><col style="width: 9%;"></colgroup><tbody><tr><th rowspan="2"><p rowspan="2">Clientes</p></th><th colspan="9">Mecanismo de autenticación</th><td>&nbsp;</td></tr><tr><td>Básico</td><td>SAML</td><td>SAML de sitio</td><td>Kerberos</td><td>(Solo Windows)<p>Automático</p><p>Iniciar sesión</p><p>(Microsoft</p><p>SSPI)</p></td><td>OpenID<p>Conectar</p></td><td>Aplicaciones conectadas</td><td>Autenticación<p>de confianza</p></td><td>SSL<p>mutua</p></td><td>Token de acceso personal (PAT)</td></tr><tr><td>API de REST</td><td style="text-align: center;">X</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">X</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">X</td></tr><tr><td>tabcmd 2.0</td><td style="text-align: center;">X</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">X</td></tr><tr><td>tabcmd</td><td style="text-align: center;">X</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">&nbsp;</td></tr></tbody></table>

## Autenticación local

Si el servidor está configurado para usar la autenticación local, Tableau Server autenticará a los usuarios. Cuando los usuarios inicien sesión y escriban las credenciales, ya sea en Tableau Desktop, tabcmd, API o cliente web, Tableau Server comprobará las credenciales.

Para permitir que esto suceda, primero debe crear una identidad para cada usuario. Para crear una identidad, especifique un nombre de usuario y una contraseña. Para acceder al contenido del servidor o interactuar con él, los usuarios también deben tener asignado un rol de sitio. Las identidades de usuario se pueden añadir a Tableau Server en la interfaz de usuario del servidor con los [comandos tabcmd](https://help.tableau.com/current/server/es-es/tabcmd_cmd.htm) o con la [API de REST](https://help.tableau.com/current/api/rest_api/en-us/help.htm#REST/rest_api.htm).

También se pueden crear grupos en Tableau Server para ayudar a administrar y asignar funciones a grandes conjuntos de grupos de usuarios relacionados (por ej., "Marketing").

Cuando configura Tableau Server para la autenticación local, puede establecer políticas de contraseña y el bloqueo de cuentas tras varios intentos fallidos de introducir la contraseña. Consulte [Autenticación local](https://help.tableau.com/current/server/es-es/local_auth.htm).

**Nota:** Tableau con autenticación multifactor (MFA) solo está disponible para Tableau Cloud.

## Soluciones de autenticación externa

Tableau Server se puede configurar para que funcione con una serie de soluciones de autenticación externa.

### NTLM y SSPI

Si configura Tableau Server para que utilice Active Directory durante la instalación, NTLM será el método de autenticación de usuario predeterminado.

Cuando un usuario inicia sesión en Tableau Server desde Tableau Desktop o un cliente web, las credenciales se pasan a Active Directory, que luego las comprueba y envía un token de acceso a Tableau Server. Entonces, Tableau Server administra el acceso de los usuarios a los recursos de Tableau en función de los roles de sitio almacenados en el repositorio.

Si instala Tableau Server en un equipo con Windows en Active Directory, podrá habilitar el inicio de sesión automático. En este caso, Tableau Server utilizará Microsoft SSPI para iniciar la sesión de los usuarios de forma automática a partir de su nombre de usuario y contraseña de Windows. Esto crea una experiencia similar a un inicio de sesión único (SSO).

No habilite SSPI si tiene previsto configurar Tableau Server para SAML, autenticación de confianza, un equilibrador de carga o para un servidor proxy. En estos casos no se admite el uso de SSPI. Consulte [tsm authentication sspi <comandos>](https://help.tableau.com/current/server/es-es/cli_authentication_tsm.htm#TSMSspi).

### Kerberos

Puede configurar Tableau Server para que use Kerberos para Active Directory. Consulte [Kerberos](https://help.tableau.com/current/server/es-es/kerberos.htm).

### SAML

Puede configurar Tableau Server para que utilice la autenticación de SAML (lenguaje de marcado de aserción de seguridad). Con SAML, un proveedor de identidades (IdP) externo autentica las credenciales del usuario y luego envía una aserción de seguridad a Tableau Server que ofrece información sobre la identidad del usuario.

Para obtener más información, consulte [SAML](https://help.tableau.com/current/server/es-es/saml.htm).

### OpenID Connect

OpenID Connect (OIDC) es un protocolo de autenticación estándar que permite que los usuarios inicien sesión en un proveedor de identidad (IdP) como, por ejemplo, Google. Cuando ya hayan iniciado sesión correctamente en su IdP, se iniciará sesión automáticamente en Tableau Server. Para usar OIDC en Tableau Server, el servidor debe estar configurado para usar el almacén de identidades local. Los almacenes de identidades de Active Directory y LDAP no son compatibles con OIDC. Para obtener más información, consulte [OpenID Connect](https://help.tableau.com/current/server/es-es/openid_auth.htm).

### SSL mutua

Con SSL mutuo, puede brindar a los usuarios de Tableau Desktop, Tableau Mobile y otros clientes de Tableau aprobados una experiencia segura y de acceso directo a Tableau Server. Con la SSL mutua, cuando se conecta a Tableau Server un cliente con un certificado SSL válido, Tableau Server confirma que existe el certificado de cliente y autentica al usuario, basándose en el Nombre de usuario de presente en el certificado de cliente. Si el cliente no tiene un certificado SSL válido, Tableau Server puede rechazar la conexión. Para obtener más información, consulte [Configurar la autenticación SSL mutua](https://help.tableau.com/current/server/es-es/ssl_config_mutual.htm).

### Aplicaciones conectadas

#### Confianza directa

Las aplicaciones conectadas a Tableau permiten una experiencia de autenticación segura y sin problemas al facilitar una relación de confianza explícita entre el sitio de Tableau Server y las aplicaciones externas donde el contenido de Tableau está insertado. El uso de aplicaciones conectadas también permite conseguir una forma programática de autorizar el acceso a la API de REST de Tableau mediante JSON Web Tokens (JWT). Para obtener más información, consulte [Usar aplicaciones conectadas de Tableau para la integración de aplicaciones](https://help.tableau.com/current/server/es-es/connected_apps.htm).

#### Confianza EAS o OAuth 2.0

Puede registrar un servidor de autorización externo (EAS) con Tableau Server para establecer una relación de confianza entre Tableau Server y el EAS usando el protocolo estándar OAuth 2.0. La relación de confianza brinda a sus usuarios una experiencia de inicio de sesión único, a través de su IdP, al contenido de Tableau insertado. Además, el registro de un EAS permite conseguir una forma programática de autorizar el acceso a la API de REST de Tableau mediante JSON Web Tokens (JWT). Para obtener más información, consulte [Configurar aplicaciones conectadas con confianza de OAuth 2.0](https://help.tableau.com/current/server/es-es/connected_apps_eas.htm).

### Autenticación de confianza

La autenticación de confianza (también denominada “vales de confianza”) le permite configurar una relación de confianza entre Tableau Server y uno o varios servidores web. Cuando Tableau Server recibe solicitudes de un servidor Web de confianza, presupone que este ya ha efectuado la autenticación necesaria. Tableau Server recibe la solicitud con un token o vale reembolsable y le presenta al usuario una vista personalizada, la cual considera la función y los permisos del usuario. Para obtener más información, consulte [Autenticación de confianza](https://help.tableau.com/current/server/es-es/trusted_auth.htm).

### LDAP

También puede configurar Tableau Server para que utilice LDAP para la autenticación de los usuarios. Los usuarios se autentican enviando sus credenciales a Tableau Server, que intentará crear un enlace con la instancia de LDAP con las credenciales de usuario. Si el enlace funciona, se validarán las credenciales y Tableau Server concederá una sesión al usuario.

Por “enlace” se entiende el paso de establecimiento de comunicación o de autenticación que tiene lugar cuando un cliente intenta acceder a un servidor LDAP. Tableau Server lo hace automáticamente cuando efectúa distintas consultas no relacionadas con la autenticación (por ejemplo, de importación de usuarios y grupos).

Puede configurar el tipo de enlace que quiere que utilice Tableau Server al comprobar las credenciales de usuario. Tableau Server es compatible con GSSAPI y con los enlaces simples. Los enlaces simples pasan las credenciales directamente a la instancia de LDAP. Le recomendamos que configure SSL para cifrar la comunicación de enlace. En este caso, la autenticación se puede proporcionar mediante la solución LDAP nativa o mediante un proceso externo, como SAML.

Para obtener más información sobre cómo planificar y configurar LDAP, consulte [Almacén de identidades](https://help.tableau.com/current/server/es-es/plan_identity_store.htm#plan) y [Referencia de configuración del almacén de identidades externo](https://help.tableau.com/current/server/es-es/ldap_config.htm).

### SCIM

El System for Cross-domain Identity Management (SCIM) en Tableau Server es un estándar para automatizar el aprovisionamiento y la administración de usuarios y grupos desde proveedores de identidad (IdP) externos basados en la nube. Aunque SCIM no es un método de autenticación, aprovisiona usuarios que luego se autentican utilizando los métodos configurados para su Tableau Server. Para obtener más información, consulte [SCIM](https://help.tableau.com/current/server/es-es/scim_config_online.htm).

## Otros escenarios de autenticación

- API de REST: [Iniciar y cerrar sesión (autenticación)](https://help.tableau.com/current/api/rest_api/en-us/help.htm#REST/rest_api_concepts_auth.htm)
    
    **Nota:** La API de REST no admite el inicio de sesión único (SSO) de SAML.
- Autenticación de dispositivos móviles: [Inicio de sesión único para Tableau Mobile](https://help.tableau.com/current/mobile/mobile-admin/es-es/admin_mobile_sso.htm)
- Confianza de certificado para clientes de TSM: [Conectar clientes de TSM](https://help.tableau.com/current/server/es-es/tsm_overview.htm#Connecti)

## Acceso a los datos y autenticación de las fuentes de datos

Puede configurar Tableau Server para que admita varios protocolos de autenticación en diversas fuentes de datos. La autenticación de las conexiones de datos puede ser independiente de la autenticación de Tableau Server.

Por ejemplo, puede configurar la autenticación de usuario en Tableau Server con la autenticación local, a la vez que configura la autenticación OAuth o SAML mediante fuentes de datos específicas. Consulte [Autenticación de conexiones de datos](https://help.tableau.com/current/server/es-es/security_data_connection_auth.htm).

## Otros artículos de esta sección