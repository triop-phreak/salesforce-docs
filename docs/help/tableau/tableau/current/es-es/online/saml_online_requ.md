---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e2b8b3e42a425c64d6ac4b8eea70b9a3e7d19ff9217e2cb1d413187b9e75c6a7
title: Requisitos de SAML para Tableau Cloud
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/online/saml_online_requ.md
canonical_url: https://help.tableau.com/current/online/es-es/saml_online_requ.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9c6d25780d4a0d60e6cbfd0740620060e396243fc87f426af1ee6f6526b105d3
description: Review the SAML requirements for Tableau Cloud and TCM.
---
[Saltar al contenido principal](#main-content)

# Requisitos de SAML para Tableau Cloud

Antes de configurar SAML para Tableau Cloud o Tableau Cloud Manager (TCM), asegúrese de cumplir los requisitos.

- [Requisitos de proveedor de identidades (IdP) para la configuración de Tableau](#idp-reqs)
- [Requisitos y notas de compatibilidad con SAML](#compatibility-notes)
- [Usar SSO de SAML en las aplicaciones de cliente de Tableau](#saml-sso-tableau-client)
- [Efectos de cambiar el tipo de autenticación en Tableau Bridge](#bridge-consequences)
- [Requisitos de datos XML](#xml-data-reqs)

**Nota:** Se requiere una configuración e integración de aplicaciones por separado para habilitar la autenticación SAML para Tableau Cloud y TCM.

## Requisitos de proveedor de identidades (IdP) para la configuración de Tableau

Para configurar Tableau Cloud o TCM para usar SAML, siga este procedimiento:

- **SSO con MFA está habilitado.** A partir de febrero del 2022, la autenticación multifactor (MFA) a través de su proveedor de identidad (IdP) de SSO SAML es un requisito de Tableau.
    
    > [!WARNING]
    > 
    > **Importante:** Además de estos requisitos, le recomendamos que tenga una cuenta de administrador de sitio dedicada que esté siempre configurada para la [TableauID con MFA](https://help.tableau.com/current/online/es-es/to_security_mfa.htm). Si se produce un problema con SAML o el IdP, una cuenta dedicada de Tableau con MFA garantiza que siempre tenga acceso al sitio.
- Acceso de administrador al sitio o inquilino de Tableau Cloud. Debe tener acceso de administrador al sitio o inquilino de Tableau Cloud donde desee habilitar SAML.
- Lista de usuarios que usarán SSO para obtener acceso a Tableau Cloud o TCM. Debe recopilar los nombres de usuario (en formato de correo electrónico) a los que desea permitir el acceso de inicio de sesión único a Tableau.
- Cuenta de IdP que admite SAML 2.0. Necesita una cuenta con un proveedor de identidades externo. Algunos ejemplos incluyen PingFederate, SiteMinder y OpenAM. El IdP debe ser compatible con SAML 2.0. Debe tener acceso de administrador a esa cuenta.
- SHA256 se utiliza como algoritmo de firma. A partir de mayo de 2020, Tableau bloquea las aserciones de IdP y los certificados firmados con el algoritmo SHA-1.
- El proveedor de IdP que admite la importación y exportación de metadatos XML. Aunque un archivo de metadatos creado manualmente podría funcionar, el soporte técnico de Tableau no puede ayudarle a generar el archivo ni en la solución de problemas de este.
- Proveedor de IdP que hace cumplir una edad máxima de 24 días o menos (2073600 segundos) para el token. Si el IdP permite una edad máxima de los tokens que es superior a la edad máxima establecida en Tableau (2 073 600 segundos), entonces Tableau no reconocerá el token como válido. En este escenario, los usuarios recibirán mensajes de error _(No se pudo iniciar sesión. Inténtelo de nuevo._) cuando intente acceder a Tableau Cloud o TCM.

## Requisitos y notas de compatibilidad con SAML

- Inicio en el SP o en el IdP: Tableau admite la autenticación SAML que empieza en el proveedor de identidades (IdP) o en el proveedor de servicios (SP).
- **Cierre de sesión único (SLO)**: Tableau admite SLO iniciado por el proveedor de servicios (SP) y SLO iniciado por el proveedor de identidades (IdP).
    
    **Nota:** Para obtener la URL de SLO de su sitio o inquilino, descargue y consulte el archivo XML de metadatos que genera su sitio o inquilino de Tableau Cloud. Para encontrarlo, vaya a _uno_ de estos lugares:
    
    - En Tableau Cloud, Configuración > Autenticación > Nueva configuración o Editar configuración.
    - En TCM, Configuración > Autenticación.
- tabcmd y API de REST: para utilizar [tabcmd](https://help.tableau.com/current/online/es-es/tabcmd.htm) o la [API de REST de Tableau](https://help.tableau.com/current/api/rest_api/es-es/help.htm "Abre la ayuda de la API de REST en una nueva pestaña."), los usuarios deben iniciar sesión en Tableau Cloud mediante un token de acceso personal (PAT). Para utilizar la [API de REST de Tableau Cloud Manager](https://help.tableau.com/current/api/cloud-manager/es-es/reference/index.html "Abre la ayuda de la API de REST de TCM en una nueva pestaña."), los usuarios deben iniciar sesión en TCM utilizando un token de acceso personal (PAT).
- Confirmaciones cifradas: Tableau admite confirmaciones en texto simple o cifradas.
- **Se requiere la reconfiguración de Tableau Bridge:** Tableau Bridge es compatible con la autenticación SAML, pero un cambio en la autenticación requiere la reconfiguración del cliente de Bridge. Para obtener más información, consulte [Efectos de cambiar el tipo de autenticación en Tableau Bridge](#bridge-consequences).
- **Algoritmo de firma requerido**: para todos los certificados SAML nuevos, Tableau Cloud o TCM requiere el algoritmo de firma SHA256 (o superior).
- **Tamaños de clave RSA y curva ECDSA**: El certificado IdP debe tener una fuerza de clave RSA de 2048 o un tamaño de curva ECDSA de 256.
- **Atributo NameID**: Tableau requiere el atributo NameID en la respuesta SAML.
- **Dominios personalizados:** Si configura un [Usar un dominio personalizado con Tableau Cloud](https://help.tableau.com/current/online/es-es/custom_domain.htm) para su sitio de Tableau Cloud, debe actualizar el ID de entidad de Tableau Cloud y la URL de ACS en la configuración de la aplicación de su IdP para reflejar el dominio personalizado. Por ejemplo, si su dominio personalizado es `analytics.example.com`, actualice estas URL para usar ese dominio en lugar de las URL predeterminadas de Tableau Cloud.

## Usar SSO de SAML en las aplicaciones de cliente de Tableau

**Nota:** Solo se aplica a Tableau Cloud.

Tableau Cloud Los usuarios de que dispongan de credenciales SAML también pueden iniciar sesión en su sitio desde Tableau Desktop o desde la aplicación de Tableau Mobile. Para garantizar una compatibilidad óptima, le recomendamos que la versión de la aplicación cliente de Tableau coincida con la versión de Tableau Cloud.

Si se conecta a Tableau Cloud desde Tableau Desktop o Tableau Mobile, se utiliza una conexión iniciada por el proveedor de servicios.

### Volver a redirigir los usuarios autenticados a los clientes de Tableau

Cuando un usuario inicia sesión en Tableau Cloud (usando un flujo de trabajo iniciado mediante SP), Tableau Cloud envía una solicitud SAML (`AuthnRequest`) al IdP, que incluye el valor **RelayState** de la aplicación de Tableau. Si el usuario ha iniciado sesión en Tableau Cloud desde un cliente de Tableau como Tableau Desktop o Tableau Mobile, es importante que el valor RelayState se devuelva a Tableau dentro de la respuesta SAML del IdP para redirigir a los usuarios a un recurso concreto de Tableau.

Cuando el usuario inicia el proceso de inicio de sesión de Tableau Cloud directamente desde el IdP (mediante un flujo de trabajo iniciado por el IdP), el IdP puede incluir un valor **RelayState** en la respuesta de SAML para dirigir a los usuarios a un recurso de Tableau específico. Por ejemplo, el valor RelayState podría establecerse en `/#/site/[site-url]/views/[view-name]/[workbook-tab-name]`.

Si el valor RelayState no se indica correctamente en estas situaciones, el usuario es redirigido a su página de inicio de Tableau Cloud en el navegador web en lugar de regresar a la aplicación en la que ha iniciado sesión.

Póngase en contacto con su proveedor de identidad y con su equipo interno de TI para confirmar que este valor se incluirá en la respuesta SAML del IdP.

### Efectos de cambiar el tipo de autenticación en Tableau Bridge

Cuando cambia el tipo de autenticación del sitio o modifica el IdP, los publicadores que utilizan Tableau Bridge para la actualización de extracciones programada deberán desvincular su cliente Bridge, vuelva a vincularlo y vuelva a autenticarlo siguiendo la nueva metodología o la configuración del IdP.

Para los programas heredados, al desvincular el cliente de Bridge se eliminan todas las fuentes de datos, por lo que debe volver a configurar los programas de actualización. Para programas en línea, después de volver a vincular el cliente, debe volver a configurar el grupo de clientes de Bridge.

El cambio en el tipo de autenticación no afecta a las consultas activas o actualizaciones que se ejecutan directamente desde el sitio de Tableau Cloud (como en los datos subyacentes en la nube).

Le recomendamos que alerte a los usuarios de Bridge acerca de los cambios en la autenticación del sitio antes de realizarlos. De otra forma, se darán cuenta a través de los errores de autenticación que obtendrán del cliente de Bridge o cuando el cliente abra con un área de fuente de datos en blanco.

## Requisitos de datos XML

Puede configurar SAML mediante documentos de metadatos XML generados por Tableau Cloud o TCM y por el IdP. Durante el proceso de autenticación, el IdP y Tableau intercambian información de autenticación utilizando dichos documentos XML. Si el XML no cumple estos requisitos, puede que se produzcan errores al configurar SAML o cuando los usuarios intenten iniciar sesión.

### HTTP POST y HTTP REDIRECT

Tableau Cloud o TCM admite solicitudes HTTP POST y REDIRECT para comunicaciones SAML. En el documento XML de metadatos de SAML exportado por el IdP, el atributo `Binding` debe establecerse en:

- HTTP-POST
- HTTP-REDIRECT
- HTTP-POST-SimpleSign

### Pertenencia a grupos dinámicos mediante confirmaciones SAML

**Nota:** Solo se aplica a Tableau Cloud.

A partir de junio de 2024 (Tableau 2024.2), si SAML está configurado y la configuración de la capacidad habilitada, puede controlar dinámicamente la pertenencia del grupo a través de notificaciones personalizadas incluidas en la respuesta XML SAML enviada por el proveedor de identidad (IdP).

Cuando se configura, durante la autenticación del usuario, el IdP envía la confirmación SAML que contiene dos declaraciones de pertenencia de grupo personalizadas: grupo (`https://tableau.com/groups`) y nombres de grupos (por ejemplo, “Grupo1” y “Grupo2”) para incluir al usuario. Tableau valida la confirmación y luego habilita el acceso a los grupos y al contenido cuyos permisos dependen de esos grupos.

Para obtener más información, consulte [Pertenencia a grupos dinámicos mediante confirmaciones](https://help.tableau.com/current/online/es-es/to_add_users_groups.htm#assertions) .

**Ejemplo de respuesta SAML XML**

<saml2p:Response
  xmlns:saml2p="urn:oasis:names:tc:SAML:2.0:protocol"
    .....
    .....
  <saml2:Assertion
    .....
    .....
    xmlns:saml2="urn:oasis:names:tc:SAML:2.0:assertion"
    <saml2:AttributeStatement
  		xmlns:saml2="urn:oasis:names:tc:SAML:2.0:assertion">
  		<saml2:Attribute
    		Name="https://tableau.com/groups"
			NameFormat="urn:oasis:names:tc:SAML:2.0:attrname-format:unspecified">
  			<saml2:AttributeValue
				xmlns:xs="http://www.w3.org/2001/XMLSchema"
				xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
				xsi:type="xs:string">Group1
			</saml2:AttributeValue>
			<saml2:AttributeValue
				xmlns:xs="http://www.w3.org/2001/XMLSchema"
				xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
				xsi:type="xs:string">Group2
			</saml2:AttributeValue>
    	<saml2:Attribute>
    </saml2:AttributeStatement>
  </saml2:Assertion>
</saml2p:Response>

### Atributos de usuario en confirmaciones SAML

**Nota:** Solo se aplica a Tableau Cloud.

A partir de octubre de 2025 (Tableau 2025.3) , cuando se configura y la configuración de la capacidad está habilitada, puede pasar confirmaciones de atributos de usuarios desde la respuesta XML de SAML enviada por el proveedor de identidad (IdP) a Tableau Cloud durante el inicio de sesión. Estos atributos de usuario se pueden usar con las funciones de atributos de usuario de Tableau (`USERATTRIBUTE()`, `USERATTRIBUTEINCLUDES()`) para controlar y personalizar el contenido de forma dinámica. Tableau valida la confirmación y luego habilita el acceso al contenido.

Para obtener más información, consulte [Personalizar y controlar el acceso a los datos usando atributos de usuario](https://help.tableau.com/current/online/es-es/saml_config_site.htm#user_attributes).

**Ejemplo de respuesta SAML XML**

<saml2p:Response
  xmlns:saml2p="urn:oasis:names:tc:SAML:2.0:protocol"
    .....
    .....
  <saml2:Assertion
    .....
    .....
    xmlns:saml2="urn:oasis:names:tc:SAML:2.0:assertion"
    <saml2:AttributeStatement
  		xmlns:saml2="urn:oasis:names:tc:SAML:2.0:assertion">
  		<saml2:Attribute
    		Name="Region"
			NameFormat="urn:oasis:names:tc:SAML:2.0:attrname-format:unspecified">
  			<saml2:AttributeValue
				xmlns:xs="http://www.w3.org/2001/XMLSchema"
				xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
				xsi:type="xs:string">South
			</saml2:AttributeValue>
			<saml2:AttributeValue
				xmlns:xs="http://www.w3.org/2001/XMLSchema"
				xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
				xsi:type="xs:string">South West
			</saml2:AttributeValue>
    	<saml2:Attribute>
    </saml2:AttributeStatement>
  </saml2:Assertion>
</saml2p:Response>