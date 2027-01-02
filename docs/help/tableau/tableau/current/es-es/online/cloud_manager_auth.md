---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4c9c1f726cd0f812dd184d7952d227bf031350f815a330842c8801d800bb60dc
title: Autenticación de Tableau Cloud Manager
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/online/cloud_manager_auth.md
canonical_url: https://help.tableau.com/current/online/es-es/cloud_manager_auth.htm
source_site: help.tableau.com
content_type: documentation
content_hash: dfac3af386363e1a8568fa9f3f312c688598861a8af55cdb93bdaf3fef8e54be
description: Configure authentication types and MFA for cloud administrators signing in to Tableau Cloud Manager.
---
[Saltar al contenido principal](#main-content)

# Autenticación de Tableau Cloud Manager

La autenticación hace referencia a las opciones sobre cómo los administradores de nube de TCM pueden iniciar sesión en Tableau Cloud Manager y cómo pueden acceder a él tras el inicio de sesión por primera vez. La autenticación comprueba la identidad de un usuario.

TCM admite varios tipos de autenticación, que puede configurar en la página **Configuración**. Los pasos de configuración que se analizan en este tema se limitan a TCM y los administradores del sitio configuran la autenticación del sitio por separado.

## Tipos de autenticación compatibles

Tableau Cloud Manager (TCM) admite los siguientes tipos de autenticación:

- **SSO:** Si habilita la autenticación externa en TCM, puede seleccionar qué usuarios quiere que inicien sesión con credenciales externas y cuáles deben usar las credenciales de Tableau. Puede permitir Tableau con MFA y un proveedor externo en TCM, pero cada usuario debe estar configurado para usar uno de estos dos tipos. Puede configurar las opciones de autenticación de usuarios en la página Usuarios. Para obtener más información, consulte [Administrar usuarios con Tableau Cloud Manager](https://help.tableau.com/current/online/es-es/cloud_manager_users.htm).
    
    - **Google:** Si su organización utiliza aplicaciones de Google, puede habilitar TCM de modo que pueda usar cuentas de Google para el inicio de sesión único (SSO) con MFA usando OpenID Connect (OIDC). Cuando habilita la autenticación de Google, se dirige a los usuarios a la página de inicio de sesión de Google para que introduzcan sus credenciales, almacenadas con Google.
    - **OpenID Connect (OIDC):** Puede habilitar el SSO a través de OIDC genérico. Para hacerlo, use un proveedor de identidad de terceros (IdP) con MFA y configure el sitio para establecer una relación de confianza con el IdP. Al habilitar OIDC, los usuarios se redirigen a la página de inicio de sesión del IdP, donde introducen sus credenciales de inicio de sesión único, que ya tiene almacenadas el IdP. **Nota:** Habilitar la autenticación OIDC para TCM requiere una configuración e integración de aplicaciones independientes de Tableau Cloud.
    - **Salesforce:** si su organización utiliza Salesforce, puede habilitar TCM de modo que pueda usar cuentas de Salesforce para el inicio de sesión único (SSO) con MFA usando OpenID Connect (OIDC). Cuando habilita la autenticación de Salesforce, se dirige a los usuarios a la página de inicio de sesión de Salesforce para que introduzcan sus credenciales, que se almacenan y administran en Salesforce.
    - **Lenguaje de marcado de aserción de seguridad (SAML):** Por último, otra forma de utilizar el SSO es a través de SAML. Para hacerlo, use un proveedor de identidad de terceros (IdP) con MFA y configure el sitio para establecer una relación de confianza con el IdP. Al habilitar SAML, los usuarios se redirigen a la página de inicio de sesión del IdP, donde introducen sus credenciales de inicio de sesión único, que ya tiene almacenadas el IdP. **Nota:** Habilitar la autenticación SAML para TCM requiere una configuración e integración de aplicaciones independientes de Tableau Cloud.
- **Tableau con MFA:** el tipo de autenticación integrado y predeterminado. Requiere que los usuarios proporcionen su Tableau ID (nombre de usuario y contraseña) almacenados en TCM y un método de verificación de MFA, como una aplicación de autenticación o una clave de seguridad, para confirmar la identidad de un usuario. Para obtener más información sobre los métodos de MFA compatibles, consulte [Autenticación multifactor y Tableau Cloud](https://help.tableau.com/current/online/es-es/to_security_mfa.htm).

> [!IMPORTANT]
> 
> **Importante:** Además de estos requisitos de autenticación, le recomendamos que tenga una cuenta de administrador de nube dedicada que esté siempre configurada para la autenticación **Tableau con MFA**. Si se produce un problema, una cuenta dedicada de **Tableau con MFA** garantiza que siempre tenga acceso al sitio.

## Requisitos de autenticación

Independientemente del tipo de autenticación que configure, la autenticación multifactor (MFA) es el método de autenticación predeterminado y obligatorio al acceder a TCM. La MFA garantiza que los usuarios proporcionen un método de verificación adicional más allá de sus credenciales principales, lo que mejora significativamente la seguridad del inicio de sesión y protege los datos de su organización.

### Implementación de MFA

La autenticación multifactor (MFA) es un proceso de inicio de sesión de varios pasos que requiere que los usuarios proporcionen algo más que una contraseña para acceder a sus cuentas. MFA se puede implementar de una de estas dos formas:

- **Inicio de sesión único (SSO) y MFA (método recomendado):** para cumplir el requisito de la MFA, recomendamos que habilite MFA con su proveedor de identidad (IdP) de Salesforce, Google, OIDC o SAML.
- **Tableau con MFA (método alternativo):** si no trabaja directamente con un IdP de SSO, puede habilitar una combinación de 1) credenciales Tableau con MFA, que se almacenan con Tableau, y 2) un método de verificación adicional antes de que usted y sus administradores de nube puedan acceder a TCM. También recomendamos que los usuarios configuren códigos de recuperación como método de verificación de respaldo solo para casos de emergencia. Para obtener más información, consulte [Autenticación multifactor y Tableau Cloud](https://help.tableau.com/current/online/es-es/to_security_mfa.htm).

### Paso 1: configurar la autenticación para Tableau Cloud Manager

Para configurar la autenticación en Tableau Cloud Manager (TCM), siga estos pasos:

1. Inicie sesión en Tableau Cloud Manager como administrador de nube.
2. Navegue hasta la página Configuración.
3. En Tipos de autenticación, seleccione Habilitar un método de autenticación adicional.
4. En el menú desplegable, seleccione su tipo de autenticación preferido.
    
    ![](/tableau/current/es-es/online/es-es/Img/tcm_auth_type.png)
5. Haga clic en Guardar cambios.

### Paso 2: asignar autenticación a los administradores de la nube

Después de configurar la autenticación de TCM, puede asignar el método de autenticación a los administradores de la nube en la página Usuarios. Para obtener más información sobre cómo cambiar otros detalles de usuario, consulte [Administrar usuarios con Tableau Cloud Manager](https://help.tableau.com/current/online/es-es/cloud_manager_users.htm).

Para asignar la autenticación, siga estos pasos:

1. Inicie sesión en Tableau Cloud Manager como administrador de nube.
2. Vaya a la página Usuarios y seleccione los que quiera modificar.
    
    **Nota:** Puede seleccionar hasta 50 usuarios a la vez. Para modificar más de 50 usuarios, importe un archivo CSV que contenga los cambios deseados. Para obtener más información sobre la modificación masiva de usuarios, consulte [Importación masiva de usuarios](https://help.tableau.com/current/online/es-es/cloud_manager_users.htm#bulk-import-users).
3. Seleccione Acciones > Pertenencia al sitio.
4. Seleccione un método de autenticación en el menú desplegable Autenticación para Tableau Cloud Manager.
    
    ![](/tableau/current/es-es/online/es-es/Img/tcm_auth_admin.png)
    
    **Nota:** Si se ha configurado un tipo de autenticación distinto de Tableau con MFA para la autenticación TCM, TCM usará de forma predeterminada el tipo de autenticación no predeterminado al agregar un nuevo administrador de Tableau Cloud. Esto se puede cambiar en cualquier momento desde el menú desplegable Autenticación para Tableau Cloud Manager en el cuadro de diálogo Pertenencia al sitio que se muestra arriba.
5. Haga clic en Guardar.

## Administrar Tableau con MFA

Como administrador de la nube, puede administrar Tableau con métodos de verificación MFA en TCM y restablecer Tableau con métodos de verificación MFA para otros administradores de la nube y usuarios de varios sitios del inquilino.

### Administrar métodos de verificación

Puede administrar los métodos de verificación de Tableau con MFA desde la página Configuración de mi cuenta. Después de hacer clic en el enlace Administrar métodos de verificación de MFA, puede agregar o eliminar métodos de verificación adicionales, incluido añadir códigos de recuperación.

**Importante:** Recomendamos que registre la opción Códigos de recuperación para ayudar a evitar el bloqueo del inquilino. Los códigos de recuperación deben usarse solo en situaciones de emergencia.

1. Inicie sesión en Tableau Cloud Manager como administrador de nube.
2. En la esquina superior derecha de la página, haga clic en su perfil y seleccione Configuración de mi cuenta.
3. En Cuenta, haga clic en Administrar métodos de verificación de MFA.

![Una flecha curva apunta a una lista de métodos de verificación.](/tableau/current/es-es/online/es-es/Img/mfa_manage_methods_tcm.png)

### Restablecer los métodos de verificación

Como administrador de la nube, es responsable de los usuarios de los sitios del inquilino. Como parte de sus capacidades de administración, puede restablecer los métodos de verificación de MFA para otros administradores de la nube, administradores del sitio y usuarios del sitio en el inquilino.

Si un usuario no puede acceder al inquilino o al sitio, restablezca su Tableau con métodos de verificación MFA para permitir el acceso de nuevo al sitio o al inquilino. Revise la tabla a continuación para determinar los próximos pasos.

<table style="width: 100%;margin-left: 0;margin-right: auto;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td style="font-weight: bold;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">Su función</td><td style="font-weight: bold;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">Usuario objetivo</td><td style="font-weight: bold;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">Pertenencia objetivo</td><td style="font-weight: bold;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">¿Se puede restablecer la MFA?</td><td style="font-weight: bold;" class="TableStyle-Basic-Border-BodyD-Column1-Body1">Motivo o próximos pasos</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" rowspan="4">Administrador de nube de TCM</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" rowspan="2">Administrador de nube de TCM</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Mismo inquilino</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Sí</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Restablezca los métodos de verificación desde la página <span class="uicontrol">Usuarios</span> de TCM. Para obtener más información, consulte <a href="#reset-mfa-users" class="xref">Restablecer los métodos de verificación para los usuarios de su inquilino</a> a continuación.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Diferentes inquilinos</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">No</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Por motivos de seguridad, los administradores de la nube no pueden restablecer los métodos de verificación para usuarios multiinquilino. Para obtener más información, consulte <a href="#reset-mfa-multi-tenant-users" class="xref">Acerca del restablecimiento de los métodos de verificación para los usuarios de varios inquilinos</a>.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" rowspan="2">Administrador del sitio o usuario del sitio</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Sitios únicos o múltiples, mismo inquilino</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Sí</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>Restablezca los métodos de verificación desde la página <span class="uicontrol">Usuarios</span> de TCM. Para obtener más información, consulte <a href="#reset-mfa-users" class="xref">Restablecer los métodos de verificación para los usuarios de su inquilino</a> a continuación.</p><p><b>Nota:</b> Si restablece el método de verificación para un usuario a nivel de sitio que también es administrador de la nube, este proceso restablece Tableau con métodos de verificación MFA para los sitios a los que pertenecen y TCM.</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Múltiples sitios, diferentes inquilinos</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">No</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Por motivos de seguridad, los administradores de la nube no pueden restablecer los métodos de verificación para usuarios multiinquilino. Para obtener más información, consulte <a href="#reset-mfa-multi-tenant-users" class="xref">Acerca del restablecimiento de los métodos de verificación para los usuarios de varios inquilinos</a>.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Solo administrador de nube de TCM en el inquilino</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Usted</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Inquilino único</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">No</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Contacte con el servicio de Soporte de Tableau. Para ponerse en contacto con el soporte de Tableau, siga los pasos descritos en el artículo de conocimiento <a href="https://help.salesforce.com/s/articleView?id=000393090&amp;type=1" target="_blank">Crear un caso en la ayuda de Salesforce</a>.</td></tr></tbody></table>

#### Restablecer los métodos de verificación para los usuarios de su inquilino

Puede restablecer Tableau con métodos de verificación de MFA desde la página Usuarios de TCM para permitir que los administradores de la nube, del sitio o los usuarios del sitio recuperen el acceso a TCM y a los sitios de su inquilino.

1. Inicie sesión en Tableau Cloud Manager como administrador de nube.
2. Vaya a la página Usuarios y al usuario que necesite recuperar el acceso a TCM o al sitio.
3. En el menú Acciones, seleccione Restablecer verificadores de MFA.
4. En el cuadro de diálogo Restablecer verificadores de MFA, haga clic en el botón Restablecer verificadores de MFA.
    
    **Notas:**
    
    - Recuerde: La opción para restablecer los métodos de verificación solo está disponible cuando se cumple _alguna_ de las siguientes condiciones:
        
        - El usuario pertenece a uno o más sitios bajo el mismo inquilino de TCM.
        - El administrador de la nube pertenece a un solo inquilino de TCM.
    - Si restablece el método de verificación para un usuario a nivel de sitio que también es administrador de la nube, este proceso restablece Tableau con métodos de verificación MFA para los sitios a los que pertenecen y TCM.

#### Acerca del restablecimiento de los métodos de verificación para los usuarios de varios inquilinos

Como práctica recomendada de seguridad, debe ponerse en contacto con el soporte de Tableau para restablecer la MFA con los métodos de verificación de Tableau para administradores de la nube que pertenecen a varios inquilinos o para usuarios que pertenecen a sitios en varios inquilinos.

Para ponerse en contacto con el soporte de Tableau, siga los pasos descritos en el artículo de conocimiento [Crear un caso en la ayuda de Salesforce](https://help.salesforce.com/s/articleView?id=000393090&type=1).

## Configurar la autenticación para sitios de Tableau Cloud

La autenticación del sitio solo la pueden configurar los administradores del sitio directamente en el nivel del sitio. Si es administrador de la nube, también debe tener privilegios de administrador del sitio para cambiar la configuración de autenticación.

Para modificar la autenticación del sitio, siga estos pasos:

1. Inicie sesión en Tableau Cloud Manager como administrador de nube.
2. Vaya a la página Sitios.
3. Haga clic en los puntos suspensivos (**...**) junto al sitio que desee modificar.
4. Desde el menú Acciones, seleccione Tipo de autenticación para acceder a la configuración de autenticación del sitio. Para obtener más información sobre cómo configurar la autenticación del sitio como administrador del sitio, consulte [Autenticación](https://help.tableau.com/current/online/es-es/security_auth.htm).

Si no es administrador del sitio, se muestra un cuadro de diálogo con instrucciones sobre cómo asignar el rol necesario. Debe ser administrador del sitio con el rol Explorer del administrador de sitio o Creator del administrador de sitio para continuar con la configuración de la autenticación del sitio.

![](/tableau/current/es-es/online/es-es/Img/tcm_auth_site_permission.png)

### Asignar autenticación para los usuarios del sitio

Como administrador de la nube, no puede configurar directamente los ajustes de autenticación del sitio. Sin embargo, si se configuran varios métodos de autenticación en el sitio, puede modificar la autenticación de un usuario en un sitio en la página Usuarios de Tableau Cloud Manager. Para obtener más información, consulte [Administrar la pertenencia de los usuarios a un sitio](https://help.tableau.com/current/online/es-es/cloud_manager_users.htm#manage-site-membership).