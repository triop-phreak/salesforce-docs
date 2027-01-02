---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: cd4d141592dc44c635ba18fe6a0a20a88da12b548408194c6acd0cb072abdac2
title: Autenticación multifactor y Tableau Cloud
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/online/to_security_mfa.md
canonical_url: https://help.tableau.com/current/online/es-es/to_security_mfa.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 42c3ce413d8414f75aa0a5e1ac9d366d5b78386f17dd82f3db359a4541e0b655
description: Configure multi-factor authentication (MFA) for Tableau Cloud.
---
[Saltar al contenido principal](#main-content)

# Autenticación multifactor y Tableau Cloud

[Como parte del ecosistema más amplio de Salesforce](https://help.salesforce.com/apex/HTViewSolution?urlname=Salesforce-Multi-Factor-Authentication-FAQ), requerimos a los propietarios del sitio que configuren los mecanismos de seguridad de la cuenta para ellos y los usuarios. La forma en que puede habilitar la seguridad de la cuenta depende de las tecnologías disponibles en su organización. La autenticación MFA se convirtió en un requisito de Tableau Cloud a partir del 1 de febrero de 2022. MFA es una herramienta eficaz para mejorar la seguridad de inicio de sesión y proteger su organización y sus datos contra amenazas de seguridad. Para obtener más información, consulte las [Preguntas frecuentes sobre la autenticación multifactor](https://help.salesforce.com/apex/HTViewSolution?urlname=Salesforce-Multi-Factor-Authentication-FAQ) de Salesforce en la Ayuda de Salesforce.

Para cumplir el requisito de MFA, puede usar su proveedor de identidades (IdP) de inicio de sesión único (SSO). Si no trabaja directamente con un IdP, puede habilitar la MFA para la autenticación de Tableau mediante la capacidad Tableau con MFA.

**Importante**: Si decide usar Tableau con MFA, consulte el tema completo, especialmente [Recupere el acceso al sitio después de haber sido bloqueado](#mfa_lockedout).

## Cuentas de usuario y autenticación multifactor

La autenticación multifactor (MFA) es un método de autenticación de cuentas seguro que requiere que los usuarios demuestren su identidad proporcionando dos o más datos, también conocidos como "factores", cuando inician sesión en Tableau Cloud. El primer factor es la información única que conocen los usuarios: sus nombres de usuario y contraseñas. Otros factores son los métodos de verificación que los usuarios tienen en su poder, como una aplicación de autenticación, clave de seguridad o autenticador integrado.

Al aplicar múltiples factores cuando los usuarios inician sesión en Tableau Cloud, la MFA dificulta que las amenazas comunes como los ataques de phishing y la apropiación de cuentas tengan éxito. La MFA es una herramienta eficaz para mejorar la seguridad de inicio de sesión y proteger su organización y sus datos contra amenazas de seguridad.

> **Método recomendado: SSO con MFA:** si actualmente utiliza el IdP de SSO de su organización con MFA para mejorar su seguridad, siga haciéndolo. De lo contrario, para cumplir el requisito de la MFA, configure su sitio para usar SSO y habilite la MFA con su IdP de SSO. Puede configurar los usuarios de su sitio para que se autentiquen con Google, Salesforce o el proveedor de SAML.
> 
> **Método alternativo: Tableau con MFA**: si no trabaja directamente con un IdP de SSO, o si usa TableauID, puede cumplir con el requisito de MFA habilitando la MFA con la autenticación de Tableau. Esta capacidad permite un paso adicional de utilizar un método de verificación antes de autenticarse exitosamente en el sitio.
> 
> Tableau con MFA admite los siguientes métodos de verificación:
> 
> - Aplicación de autenticación de Salesforce
> - Aplicaciones de terceros de autenticación de código de acceso de un solo uso (TOTP) basadas en el tiempo, incluidos Goolge Authenticator, Microsoft Authenticator y Authy.
> - Claves de seguridad compatibles con WebAuthn o U2F, como Yubico YubiKey o Google Titan Security Key
> - Autenticadores integrados, incluidos Touch ID, Face ID y Windows Hello
> - Códigos de recuperación (solo como respaldo)
> 
> **Importante:** Las claves de seguridad que admiten WebAuthn o U2F y los autenticadores integrados no se pueden usar al autenticarse en Tableau Cloud desde Tableau Desktop, Tableau Prep Builder, Tableau Bridge y Tableau Content Migration Tool. Si se ha registrado uno de estos métodos de verificación, usted (y sus usuarios) pueden registrar un método de verificación adicional desde la página Configuración de mi cuenta en Tableau Cloud.
> 
> Para comparar los métodos de verificación admitidos y revisar los requisitos de uso, consulte el tema [Métodos de verificación para autenticación multifactor](https://help.salesforce.com/articleView?id=sf.mfa_supported_verification_methods.htm) en la ayuda de Salesforce.

## Habilitar la MFA con la autenticación de Tableau

Si su organización no trabaja directamente con un IdP de SSO, puede satisfacer el requisito de MFA con la autenticación MFA de Tableau. Para obtener más información, consulte [Acerca de la autenticación multifactor y Tableau Cloud](https://help.tableau.com/current/online/es-es/security_auth.htm#mfa_requirement).

Si Tableau aún no ha actualizado su sitio para requerir Tableau con MFA, siga estos pasos para habilitar MFA. También puede ver una descripción general de este proceso en el vídeo sobre la [aplicación de la autenticación multifactor | Tableau Cloud](https://www.youtube.com/watch?v=U8909ayNKjI) en YouTube.

1. Inicie sesión en Tableau Cloud con las credenciales de administrador de su sitio y vaya a la página Usuarios.
2. Junto al primer usuario de la lista, haga lo siguiente:
    
    1. Haga clic en el menú Acciones, seleccione Autenticación y luego seleccione Tableau con MFA.
        
        ![Un cuadro de diálogo con opciones para autenticar usuarios con o sin autenticación multifactor.](/tableau/current/es-es/online/es-es/Img/mfa_option_new_sites.png)
    2. Haga clic en Actualizar para guardar los cambios.
3. Repita el paso 2 para cada usuario de la lista, incluidos los administradores del sitio.

Después de que los usuarios inicien sesión en Tableau Cloud con su nombre de usuario y contraseña de Tableau, se les solicitará que elijan un método de verificación compatible. Para obtener más información sobre el proceso de usuario para registrarse y administrar un método de verificación, consulte [Registrarse para la autenticación multifactor](https://help.tableau.com/current/online/es-es/to_signin.htm#mfa_register_user).

Para obtener una descripción general de la experiencia de inicio de sesión de MFA para Tableau Bridge, tabcmd 2.0 y la API de REST de Tableau, consulte el vídeo sobre [Autenticación multifactor: posterior a la aplicación | Tableau Cloud](https://www.youtube.com/watch?v=8qMMEQZgMLM) en YouTube.

### Prácticas recomendadas de MFA para las cuentas de administrador del sitio

Al habilitar Tableau con MFA para los usuarios, recomendamos los siguientes procedimientos para las cuentas de administrador del sitio:

- **Registre un mínimo de dos métodos de verificación:** para cada cuenta de administrador del sitio, registre al menos dos métodos de verificación para reducir el riesgo de ser bloqueado del sitio. Por ejemplo, después de haber registrado un método de verificación principal, le recomendamos que agregue la opción Códigos de recuperación para generar un conjunto de códigos de recuperación de ayuda.
- **Designe al menos una cuenta de administrador de sitio para administrar usuarios y la MFA:** designe al menos una cuenta de nivel de administrador del sitio (Creator del administrador de sitio o Explorer del administrador de sitio) que tenga permisos para administrar usuarios y configuraciones de MFA. Esta redundancia puede ayudar a evitar retrasos en el acceso de los administradores si otro administrador no puede acceder al sitio.

### Administrar métodos de verificación

Usted (y los usuarios) pueden administrar los métodos de verificación desde la página Configuración de mi cuenta. Después de hacer clic en el enlace Administrar métodos de verificación de MFA, puede agregar o eliminar métodos de verificación adicionales, incluido añadir códigos de recuperación.

![Una flecha curva apunta a una lista de métodos de verificación.](/tableau/current/es-es/online/es-es/Img/mfa_manage_methods.png)

### Acerca de los códigos de recuperación: solo en situaciones de emergencia

Para ayudar a reducir el riesgo de un caso de bloqueo, le recomendamos que usted (y los usuarios) agreguen la opción Códigos de recuperación como ayuda después de registrarse para la MFA. Los códigos de recuperación, solo para situaciones de emergencia, le permiten iniciar sesión en Tableau Cloud si no tiene acceso a sus métodos habituales de verificación de MFA. Si agrega la opción Códigos de recuperación, se genera una lista de diez códigos de uso único que puede usar para iniciar sesión en Tableau Cloud.

**Importante:** 

- Debido a que no se puede acceder a la lista de códigos después de haber agregado la opción Recuperar códigos, copie y almacene estos códigos inmediatamente en un lugar seguro para su uso en situaciones de emergencia.
- Los códigos de recuperación no deben usarse como método de verificación principal y solo deben usarse solo como **respaldo**. Al contrario, los códigos de recuperación deben usarse en situaciones de emergencia solo cuando no tenga acceso a sus métodos habituales de verificación de MFA.

### Recupere el acceso al sitio después de haber sido bloqueado

**Importante:** Recomendamos encarecidamente que usted (y los usuarios) registren la opción Códigos de recuperación para evitar ser bloqueado del sitio. Los códigos de recuperación deben usarse solo en situaciones de emergencia.

Si pierde todos sus métodos de verificación habituales, debe restablecer sus métodos de verificación MFA para recuperar el acceso al sitio. El proceso para restablecer los métodos de verificación de MFA depende de su función y de si pertenece a uno o más sitios. Revise la tabla a continuación para determinar los próximos pasos.

<table style="width: 100%;margin-left: 0;margin-right: auto;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td style="font-weight: bold;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">Su función</td><td style="font-weight: bold;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">Usuario objetivo</td><td style="font-weight: bold;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">Pertenencia al sitio objetivo</td><td style="font-weight: bold;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">¿Se puede restablecer la MFA?</td><td style="font-weight: bold;" class="TableStyle-Basic-Border-BodyD-Column1-Body1">Motivo o próximos pasos</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td rowspan="3" class="TableStyle-Basic-Border-BodyE-Column1-Body1">Administrador del sitio</td><td rowspan="3" class="TableStyle-Basic-Border-BodyE-Column1-Body1">Administrador del sitio o usuario del sitio</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Sitio único</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Sí</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Restablezca los métodos de verificación desde la página <span class="uicontrol">Usuarios</span>. Para obtener más información, consulte <a href="#reset_verifiers" class="xref">Restablecer los métodos de verificación</a> a continuación.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Múltiples sitios, mismo inquilino</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">No</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Los administradores del sitio no pueden restablecer los métodos de verificación de MFA para usuarios de varios sitios. Solo los administradores de la nube de TCM pueden restablecer los métodos de verificación para usuarios de múltiples sitios. Para obtener más información, consulte <a href="https://help.tableau.com/current/online/es-es/cloud_manager_auth.htm#reset_mfa" class="xref">Restablecer los métodos de verificación</a>.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Múltiples sitios, diferentes inquilinos</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">No</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Por motivos de seguridad, los administradores del sitio o los administradores de la nube de TCM no pueden restablecer los métodos de verificación para los usuarios de varios inquilinos. Para obtener más información, consulte <a href="#reset_verifiers_multi_tenant" class="xref">Acerca del restablecimiento de los métodos de verificación para los usuarios de varios inquilinos</a> a continuación.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Solo administrador de sitio en el sitio</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Usted</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Sitio único</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">No</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Póngase en contacto con su administrador de cuentas de Tableau. Para obtener más información, consulte <a href="#reset_verifiers_only_admin" class="xref">Recuperar el acceso al sitio como único administrador del sitio</a> a continuación.</td></tr></tbody></table>

#### Restablecer los métodos de verificación

Para habilitar el acceso al sitio, restablezca los métodos de verificación de MFA con Tableau desde la página Usuarios de Tableau Cloud.

**Importante:** Por motivos de seguridad, un administrador de sitio solo puede restablecer los métodos de verificación de un usuario que pertenece a un único sitio. Sin embargo, si también es administrador de la nube, puede usar Tableau Cloud Manager (TCM) [para restablecer los métodos de verificación](https://help.tableau.com/current/online/es-es/cloud_manager_auth.htm#reset_mfa) de los usuarios en varios sitios. Si no cumple con uno de estos requisitos, póngase en contacto con el soporte de Tableau para presentar un caso de soporte para restablecer los métodos de verificación de un usuario. Para obtener más información, consulte el artículo [Crear un caso en la ayuda de Salesforce](https://help.salesforce.com/s/articleView?id=000393090&type=1) en la base de conocimientos.

1. Inicie sesión en Tableau Cloud como administrador del sitio.
2. Vaya a la página Usuarios y seleccione el usuario que necesita recuperar el acceso al sitio.
3. Haga clic en el menú Acciones y seleccione Restablecer verificadores de MFA.
4. En la página del usuario, haga clic en la pestaña Configuración y luego haga clic en el botón Restablecer verificadores de MFA.  
    **Nota:** Para ver el botón Restablecer verificadores de MFA, el método de autenticación del usuario debe estar configurado en Tableau con MFA.
5. Una vez que se hayan restablecido los métodos de verificación de MFA, comuníquese con el usuario y solicítele que siga el procedimiento que se describe en [Registrarse para la autenticación multifactor](https://help.tableau.com/current/online/es-es/to_signin.htm#mfa_register_user) para registrarse nuevamente en MFA.

**Nota:** Para restablecer los métodos de verificación para usuarios en múltiples sitios o para usuarios de Tableau Cloud Manager (TCM), consulte [Restablecer los métodos de verificación](https://help.tableau.com/current/online/es-es/cloud_manager_auth.htm#reset_mfa) para administradores de nube.

#### Recuperar el acceso al sitio como único administrador del sitio

Si usted es el único administrador del sitio y pierde todos los métodos de verificación de MFA con Tableau habituales, debe contactar con el administrador de su cuenta de Tableau.

Para recuperar el acceso a Tableau Cloud, Tableau debe confirmar manualmente su identidad y luego restablecer los métodos de verificación. Para ayudar a garantizar un proceso de recuperación de cuenta sin problemas, tenga en cuenta lo siguiente:

- Tableau puede usar información de su perfil de TableauID (en [Tableau.com](http://tableau.com/)) para confirmar su identidad. Por lo tanto, es importante mantener actualizada la información de su perfil, como el número de teléfono. Para obtener más información sobre cómo editar su perfil de TableauID, consulte [Cambiar su nombre, cargo o dirección de correo electrónico en la comunidad de Tableau](https://community.tableau.com/s/changing-contact-information) en el sitio de la comunidad de Tableau.
- Si tiene soporte Premium y necesita asistencia durante un fin de semana, puede presentar un caso de soporte de Tableau. Para obtener más información, consulte el artículo [Enviar un caso desde el formulario web](https://kb.tableau.com/articles/HowTo/submitting-a-case-from-the-webform?lang=es-es) en la base de conocimientos.

Para obtener más información, consulte el artículo [Autenticador de restablecimiento de Tableau Cloud para ID de Tableau con la autenticación multifactor](https://kb.tableau.com/articles/issue/reset-authenticator-for-tableau-id-with-multifactor-authentication?lang=es-es) en la base de conocimientos.

#### Acerca del restablecimiento de los métodos de verificación para los usuarios de varios inquilinos

Como práctica recomendada de seguridad, debe ponerse en contacto con el soporte de Tableau para restablecer la MFA con los métodos de verificación de Tableau para los usuarios que pertenecen a sitios en varios inquilinos.

Para ponerse en contacto con el soporte de Tableau, siga los pasos descritos en el artículo de conocimiento [Crear un caso en la ayuda de Salesforce](https://help.salesforce.com/s/articleView?id=000393090&type=1).