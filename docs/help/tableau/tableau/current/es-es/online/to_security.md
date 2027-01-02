---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3137ccf5d0b7035915c9645e5296e6db9991d30eabfdffe71466421c15045f95
title: Seguridad en la nube
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/online/to_security.md
canonical_url: https://help.tableau.com/current/online/es-es/to_security.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3f14a629f937d23447e4a58f76fab34fdfafd27b947edc9eb45f2da2032284ab
description: Overview of security features in Tableau Cloud.
---
[Saltar al contenido principal](#main-content)

# Seguridad en la nube

Tableau comprende que los datos están entre los activos más estratégicos e importantes que puede tener una empresa. Consideramos que mantener la seguridad y la privacidad de los datos de nuestros clientes es la más alta prioridad. Las características de seguridad de nivel empresarial de Tableau administran la seguridad de operaciones, la seguridad de las aplicaciones, la seguridad de red y de los datos.

Para obtener más información, consulte los recursos siguientes en la web de Tableau ([https://www.tableau.com/es-es](https://www.tableau.com/es-es/)):

- Documento técnico [Seguridad de Tableau Cloud en la nube](http://www.tableau.com/es-es/learn/whitepapers/tableau-online-security-cloud).
- [Consejos sobre Tableau Cloud: Una lista de comprobación de seguridad para publicar datos en la nube](https://www.tableau.com/es-es/about/blog/2016/3/tableau-online-tips-4-things-consider-when-publishing-data-cloud-51950)

Si inicia sesión en Tableau Cloud con las credenciales de TableauID, puede usarlas también para iniciar sesión en el sitio web de Tableau.

## Seguridad de operaciones

La infraestructura de Tableau Cloud se hospeda en un centro de datos que cumple la normativa SAS-70, que brinda numerosos controles y protecciones para los datos de los clientes.

Sus datos son suyos, incluso cuando se almacenan en Tableau Cloud. Solo sus usuarios autorizados tienen acceso a los datos o libros de trabajo almacenados en Tableau Cloud; los empleados de Tableau y otros clientes de Tableau no lo tienen.

Tableau tiene acceso y puede monitorear métricas relacionadas con la utilización del sistema, el estado de la cuenta y el rendimiento.

## Seguridad de usuario

Las únicas personas que tienen acceso a su sitio y a su contenido son los usuarios que los administradores del sitio o los administradores de la nube agregan explícitamente. Si un usuario ya no está autorizado en su sistema, simplemente elimine la cuenta de usuario de esa persona para revocar el acceso a Tableau Cloud y su contenido almacenado allí.

Tableau Cloud exige un tiempo de espera de sesión de usuario inactivo de 12 horas. Esto significa que los usuarios tendrán que volver a autenticarse si no utilizan Tableau Cloud en un período de 2 horas. El valor de tiempo de espera de sesión inactivo es una opción del sistema que no se puede modificar.

### Cuenta de Tableau

Su cuenta de Tableau proporciona una autenticación segura y unificada para el sitio web y los servicios de Tableau.

Algunas de las características de seguridad de las cuentas de Tableau son:

- Inicio de sesión de usuario asegurado por HTTPS.
- Las cuentas se bloquean por un tiempo tras repetidos intentos de inicio de sesión fallidos.
- Las cuentas se validan mediante correos electrónicos para comprobar la identidad.
- Las contraseñas se almacenan con protección criptográfica. Los empleados y proveedores de Tableau no tienen acceso a las contraseñas de texto plano.
- La autenticación de factor múltiple (MFA) se puede habilitar para las cuentas que usan la autenticación de Tableau.

Los administradores de nube y del sitio de Tableau Cloud tienen la opción de utilizar el proveedor de identidad de su organización para conseguir un mayor control y mejorar la comodidad de los usuarios. Para obtener más información, consulte [Autenticación](https://help.tableau.com/current/online/es-es/security_auth.htm) y [Autenticación de Tableau Cloud Manager](https://help.tableau.com/current/online/es-es/cloud_manager_auth.htm).

### Funciones y permisos

Una función es un conjunto de permisos que se aplican a un proyecto, libro de trabajo, vista o fuente de datos para administrar la interacción del usuario. Existe un amplio rango de permisos específicos disponibles para cada activo: ver, crear, modificar, eliminar y más.

## Seguridad de red

**Importante:** A partir de la versión 2025.2 (Tableau Desktop), 2025.3 (Tableau Server) y junio de 2025 (Tableau Cloud), Tableau utiliza OpenSSL 3.4.x y seguridad de nivel 2.La seguridad de nivel 2 requiere claves de 2048 bits o más.Las claves de seguridad de nivel 1 existentes dejarán de funcionar y deberá generar e implementar un nuevo par de claves.Si ha estado generando claves de al menos 2048 bits de longitud como se recomienda, no es necesaria ninguna acción.Para obtener más información, sobre la generación de claves, consulte [Generar una clave SSL](https://help.tableau.com/current/server/es-es/ssl_cert_create.htm#generate-a-key) en la Ayuda de Server.

Toda la comunicación entre los usuarios y Tableau Cloud está encriptada usando SSL para una transmisión de datos segura. Tableau Cloud admite TLS 1.2 y superior. Para obtener más información sobre compatibilidad con TLS consulte la [Comunidad de Tableau](https://community.tableau.com/s/question/0D54T00000C5Q4mSAF/important-as-of-january-18th-2019-tableau-online-will-only-support-encrypted-connections-over-tls-12). Mediante una variedad de técnicas de cifrado, se garantiza la seguridad del navegador al servidor, al repositorio y de regreso. Además, Tableau Cloud no admite HTTP/1.0 después de la migración a [Hyperforce](https://help.salesforce.com/s/articleView?id=000388902&type=1) de Salesforce. Los clientes deben utilizar HTTP/1.1 o superior para mejorar el rendimiento y la seguridad. Por último, Tableau tiene muchos mecanismos de seguridad incorporados para prevenir las estafas, las suplantaciones y los ataques de inyección SQL, y realiza pruebas activamente y responde a nuevas amenazas con actualizaciones mensuales.

## Seguridad de aplicaciones

El entorno de Tableau Cloud se hospeda en una configuración de inquilinos múltiples que proporciona separación de usuarios, datos y metadatos entre clientes.

### Notificaciónes de correo electrónico

Tableau emplea la autenticación de mensajes, informes y conformidad (DMARC) basada en dominios para mejorar la seguridad del correo electrónico. DMARC, un sistema de validación de correo electrónico que protege tanto a los remitentes como a los destinatarios de correo electrónico contra el spam, el phishing y la suplantación de identidad, funciona con los protocolos SPF (Sender Policy Framework) y DKIM (DomainKeys Identified Mail) para instruir a los servidores de correo electrónico sobre cómo gestionar los correos electrónicos no autenticados. Por ejemplo, DMARC ayuda a evitar que los remitentes no autorizados envíen correos electrónicos que afirman falsamente ser de Tableau, protegiendo así a los usuarios mientras las notificaciones por correo electrónico de Tableau son confiables y se entregan de manera confiable.

DMARC está habilitado de forma predeterminada para todas las notificaciones por correo electrónico de Tableau, incluidas Tableau Cloud Manager y las invitaciones al sitio, las métricas, las alertas basadas en datos, los fallos de actualización, etc.

## Seguridad de datos

Tableau Cloud elimina la necesidad de implementar VPN o túneles en su entorno corporativo. Muchas fuentes de datos se pueden capturar como extracciones y luego actualizar regularmente. Para usar las actualizaciones automáticas, es necesario incrustar credenciales en la información de conexión para la fuente de datos. En el caso de las fuentes de datos de Google y Salesforce.com, se pueden incrustar credenciales en forma de tokens de acceso de OAuth 2.0.

Puede definir seguridad adicional en sus libros de trabajo y fuentes de datos agregando filtros de usuarios y fuentes de datos. Tableau también ofrece una capacidad de filtro de usuarios que puede habilitar una función de seguridad de datos en el nivel de fila usando el nombre de usuario, el grupo o el nombre completo del usuario actual. Los filtros de usuarios le permiten definir un filtro para sus datos basado en la identidad de la persona que ve los datos. Por ejemplo, el Director de ventas de la zona oeste podría ver los resultados de ventas del oeste, pero no de otras regiones. Puede configurar filtros de usuario cuando publique libros de trabajo y fuentes de datos desde Tableau Desktop.

Para obtener información sobre las alternativas que puede utilizar para implementar la seguridad de nivel de fila en Tableau, consulte una [Descripción general de las opciones de seguridad a nivel de fila en Tableau](https://help.tableau.com/current/online/es-es/rls_options_overview.htm).

### Cumplimiento de la HIPAA

Tableau Cloud cumple con la Ley de Responsabilidad de Portabilidad e Información de Salud (HIPAA) y se puede proporcionar de manera compatible con la HIPAA para satisfacer las necesidades de los usuarios de atención médica y ciencias de la vida. Para obtener más información, consulte el informe técnico "Tableau Cloud y la regla de seguridad de la HIPAA" en el sitio [Salesforce Trust | Cumplimiento](https://compliance.salesforce.com/en/services/tableau).

### Cumplimiento de PCI-DSS

Tableau Cloud cumple con el estándar de seguridad de datos de la industria de tarjetas de pago (PCI-DSS) 4.0. El cumplimiento de PCI-DSS por parte de Tableau se basa en el modelo de responsabilidad compartida. Este modelo requiere que tanto Tableau Cloud, el proveedor de servicios, como los clientes cumplan con sus propias responsabilidades bajo este modelo para que el entorno cumpla completamente con PCI-DSS. Para obtener más información sobre el compromiso y las responsabilidades de Tableau Cloud, así como las consideraciones clave que debe tener en cuenta dentro del modelo de responsabilidad compartida para cumplir por completo, consulte la publicación de blog [Mantener seguros los datos de pagos y de titulares de tarjetas con el cumplimiento de PCI-DSS para Tableau Cloud](https://www.tableau.com/es-es/blog/tableau-cloud-pci-dss-compliant) y el “Informe técnico de Tableau Cloud PCI DSS (EN)” en el sitio [Salesforce Trust | Cumplimiento](https://compliance.salesforce.com/en/services/tableau).

## Ubicación de datos

Tableau Cloud está alojado en [Salesforce Hyperforce](https://help.salesforce.com/s/articleView?id=000388902&type=1).

Tableau Cloud está estructurado para que pueda elegir la región donde se almacenan su sitio y sus datos. Como nuevo cliente, puede seleccionar una de las siguientes regiones durante el proceso de configuración del sitio: 

<table style="width: 90%;margin-left: 0;margin-right: auto;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td style="font-weight: bold;" class="TableStyle-Basic-Border-BodyE-Column1-Body1" colspan="2">Territorio</td><td style="font-weight: bold;" class="TableStyle-Basic-Border-BodyD-Column1-Body1">Región</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" rowspan="6">Asia</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" rowspan="6">Asia-Pacífico</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Australia</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">India</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Indonesia</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Japón</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Singapur</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Corea del Sur</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" rowspan="3">Europa</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" rowspan="3">Europa</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Alemania</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Suiza</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Reino Unido</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" rowspan="3">América del Norte</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Canadá</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Quebec</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Este de EE.&nbsp;UU.</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Virginia</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Oeste de EE.&nbsp;UU.</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Oregón</td></tr></tbody></table>

Si es necesario, puede migrar su sitio actual a una región diferente mediante el proceso de migración de sitios. Contacte con su administrador de cuentas de ventas de Tableau para solicitar este cambio.

Se realizan copias de seguridad de su sitio en la región seleccionada de forma regular. Puede verificar la ubicación de su sitio iniciando sesión en Tableau Cloud, anotando el nombre de host al principio de la URL y luego comparándolo con la columna **Ubicación** de [Direcciones IP para la autorización de proveedores de datos](https://help.tableau.com/current/online/es-es/to_keep_data_fresh.htm#safelist). Por ejemplo, las URL que comienzan con **10ax**, **10ay**, **10az** o **us-west-2b** o **prod-uswest-c** corresponden a la región Oeste de los Estados Unidos: Oregón. Los datos correspondientes a un sitio en la región de EE. UU. y el oeste de Oregón se almacenan en Oregón y se realiza una copia de seguridad.

- Para solicitar un nuevo sitio, consulte la página de producto de [Tableau Cloud](https://www.tableau.com/es-es/products/cloud-bi).
- Para obtener más información sobre el programa de mantenimiento de Tableau Cloud, consulte [Mantenimiento del sistema de Tableau Cloud](https://help.tableau.com/current/online/es-es/to_maintenance_schedule.htm).

## Consulte también

[Mantener los datos actualizados](https://help.tableau.com/current/online/es-es/to_keep_data_fresh.htm#tableau-online-ip-addresses-for-data-provider-authorization)

[Conexiones OAuth](https://help.tableau.com/current/online/es-es/protected_auth.htm)

[Permisos](https://help.tableau.com/current/online/es-es/permissions.htm)

[Funcionamiento de la autenticación SAML](https://help.tableau.com/current/online/es-es/saml.htm)

[Filtrado de usuarios](https://help.tableau.com/current/pro/desktop/es-es/help.htm#publish_userfilters.htm) (ayuda de Tableau)