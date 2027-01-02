---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1b4662f204501a3822bd0028dafb79db5138d790263233b88d5a50a8c40e4f3e
title: Usar un dominio personalizado con Tableau Cloud
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/online/custom_domain.md
canonical_url: https://help.tableau.com/current/online/es-es/custom_domain.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0fe81ca070db466ed1c456db3f48ab5119c78d6452ec95846f08c471c1791cd5
description: Use a custom domain to redirect traffic to your Tableau Cloud site, with TLS and SAML considerations.
---
[Saltar al contenido principal](#main-content)

# Usar un dominio personalizado con Tableau Cloud

Puede utilizar un dominio personalizado para redirigir el tráfico a su sitio de Tableau Cloud. Un dominio personalizado le permite configurar un subdominio, como `analytics.example.com`, para insertar contenido publicado y acceder a él sin exponer los detalles del sitio de Tableau. Con un dominio personalizado, puede dirigir a los usuarios al contenido utilizando la URL de su organización.

En este tema se describe cómo configurar un dominio personalizado en los ajustes del sitio de Tableau Cloud. Para obtener información sobre cómo configurar un dominio personalizado mediante la API de REST de Tableau, consulte [Extremos de la API de REST de Tableau OpenAPI](https://help.tableau.com/current/api/rest_api/es-es/REST/TAG/index.html#tag/Custom-Domain-Methods).

## Antes de empezar

Para añadir un dominio personalizado a Tableau Cloud, debe cumplir los siguientes requisitos de usuario y de certificado TLS.

### Requisitos de usuario

- **Acceso de administrador al sitio de Tableau Cloud.** Debe tener acceso de administrador al sitio de Tableau Cloud donde desee agregar un dominio personalizado.
- **Privilegios de administrador para la configuración de DNS del dominio principal.** Debe tener privilegios de administrador para agregar registros CNAME a la configuración DNS del dominio principal.
    
    Un dominio principal es el dominio principal en una jerarquía DNS. Contiene dominios secundarios o subdominios. Por ejemplo, `example.com` es un dominio principal, mientras que los subdominios como `abc.example.com` o `xyz.example.com` se encuentran debajo de él.

### Requisitos de los certificados TLS

Adquiera un archivo de cadena de certificado TLS válido de una autoridad de confianza (por ejemplo, Verisign, Thawte, Comodo o GoDaddy). No puede usar un certificado interno emitido por su organización.

Al adquirir un certificado TLS para el dominio personalizado, siga estas pautas y requisitos:

- **Certificado TLS que incluye toda la cadena de certificados.** El certificado TLS debe incluir toda la cadena de certificados en orden de certificado de identidad, certificado > intermedio > certificado raíz.
- **Certificados x509 válidos codificados por PEM.** Todos los archivos de certificado deben ser certificados x509 válidos codificados con PEM.
- **SHA-256 se utiliza como algoritmo de firma.** Los archivos de certificado deben usar el hash de firma SHA-2 (256 bits o 512 bits).
- **RSA se utiliza como algoritmo de cifrado.** Los archivos de certificado deben utilizar el algoritmo de cifrado RSA.
- **Nombre común que coincide con el dominio personalizado.** El nombre común (CN) del certificado debe coincidir con el dominio personalizado introducido en la página de configuración de Tableau Cloud. Tableau no admite certificados comodín, como `*.example.com` o marcar el campo Nombre alternativo del sujeto (SAN).
- **Vencimiento dentro de los 90 días a 365 días.** La fecha de vencimiento del certificado debe estar comprendida entre los 90 y los 365 días a partir de la fecha de emisión. El período de validez máximo para los certificados TLS de confianza pública es de 397 días, lo que incluye el período de gracia estándar de 30 días del proveedor.
    
    **Nota:** Cuando agrega o reemplaza un certificado, debe tener al menos 88 días de validez restante a partir de la fecha de carga.
- **Archivo de clave privada RSA válido.** Además del archivo de certificado, cargue un archivo de claves de certificado TLS. El archivo de claves debe ser una clave privada RSA válida con extensión `.key` y tener una longitud de bits de 2048 bits o superior.

### Ejemplo de archivo codificado mediante PEM

Este ejemplo muestra el formato de los archivos de clave privada y de certificado codificados mediante PEM. El contenido se ha acortado con fines ilustrativos.

> [!IMPORTANT]
> 
> **Importante:** El archivo de cadena de certificado debe comenzar con `-----BEGIN CERTIFICATE-----`. Además, no incluya comentarios entre las secciones `-----END` y `-----BEGIN` del archivo de cadena de certificados.

**Archivo de cadena de certificados**

\-----BEGIN CERTIFICATE-----
MIIGiTCCBHGgAwIBAgIIY5dpPr2gQjowDQYJKoZIhvcNAQENBQAwgYsxCzAJBgNV
...
A7jcIyoWtoPP1rZ3VjP4LIVVro8pce7MNtD9CzUYN8kQk1iftBKWjcCd20Km
-----END CERTIFICATE-----
-----BEGIN CERTIFICATE-----
MIIGqzCCBJOgAwIBAgIIYifB1rX/1pAwDQYJKoZIhvcNAQELBQAwgYUxCzAJBgNV
...
g+qyDLoAy/td0D8ha8SlWt5ee2cAF9Xu7Y9jNe21Ug==
-----END CERTIFICATE-----
-----BEGIN CERTIFICATE-----
MIIDpjCCAyugAwIBAgIQDTYMRISRziTtCzVA2HCg3TAKBggqhkjOPQQDAzBhMQsw
...
7LX35CV+ypuVTbKZkjATTvROgmL5AgTbsAg=
-----END CERTIFICATE-----

**Archivo de clave privada**

\-----BEGIN PRIVATE KEY-----
MIIEpAIBAAKCAQEAgN9TePjxsgvjZ8QERQILf3YbofaBHGks5E3k9dRP0cx7sw1O
...
xpAh+dRkr0vjsj/ZnJyYfaUQDcV4wslFcn6eKoINEQrtBj40P1iqig==
-----END PRIVATE KEY-----

## Compatibilidad con el inicio de sesión único (SSO) de SAML

Si su sitio de Tableau Cloud utiliza la autenticación SAML, debe actualizar la configuración de su proveedor de identidades (IdP) después de agregar un dominio personalizado. En concreto, actualice los siguientes valores en su IdP para reflejar el dominio personalizado de su sitio:

- ID de entidad
- URL de ACS

Para obtener más información sobre cómo configurar la authentication de SAML, consulte [SAML](https://help.tableau.com/current/online/es-es/saml.htm).

**Nota:** A partir de junio de 2026, los dominios personalizados son compatibles con la integración de [SCIM](https://help.tableau.com/current/online/es-es/scim_config_online.htm).

## Compatibilidad con conexiones OAuth personalizadas

Al configurar un nuevo cliente OAuth, utilice su dominio personalizado para la URL de redirección. Por ejemplo, si su dominio personalizado es `analytics.example.com`, la URL de redirección será `https://analytics.example.com/auth/add_oauth_token`. Los libros de trabajo existentes seguirán funcionando como se espera, independientemente de la configuración de su dominio personalizado. Para obtener más información sobre los clientes OAuth, consulte [Conexiones OAuth](https://help.tableau.com/current/online/es-es/protected_auth.htm).

## Añadir un dominio personalizado a su sitio

Para agregar un dominio personalizado a su sitio de Tableau Cloud, siga los pasos de las siguientes secciones.

### Añadir un nombre de dominio

1. Inicie sesión en un sitio de Tableau Cloud como administrador y, luego, seleccione Configuración.
2. En la pestaña General, desplácese hasta Dominio personalizado.
3. Escriba un nombre de dominio para su sitio. El valor debe ser un subdominio. Tableau no admite dominios principales, como `example.com`, para el dominio personalizado.
4. Seleccione Guardar.
    
    ![Una interfaz de configuración de dominio personalizada de tres pasos que muestra un primer paso activo para agregar un nombre de dominio.](/tableau/current/es-es/online/es-es/Img/custom_domain_add.png)

### Validar CNAME

1. Con el dominio creado por Tableau que se muestra en el paso 1, cree un registro CNAME en la configuración de su DNS. Este paso se realiza fuera de Tableau Cloud y requiere acceso de administrador de red en su organización. La validación de CNAME expira 48 horas después de agregar el dominio personalizado, momento en el que debe reiniciar el proceso.
    
    > [!TIP]
    > 
    > **Consejo:** Use un valor de tiempo de vida (TTL) de 30 a 60 minutos para el registro CNAME.
2. Seleccione la casilla de verificación para confirmar que ha creado un registro CNAME a partir del dominio personalizado elegido para el CNAME de Tableau en su configuración de DNS.
3. Seleccione Validar.
    
    ![Una interfaz de configuración de dominio personalizada que muestra un paso de nombre de dominio completado y un paso de validación CNAME activo.](/tableau/current/es-es/online/es-es/Img/custom_domain_validate.png)

### Cargar certificado TLS y clave privada

1. Cargue la cadena de certificado completa y los archivos de clave privada asociados con el dominio personalizado. La cadena de certificados debe incluir certificados raíz, intermedios y de usuario final. Para obtener más información sobre los requisitos de los certificados, consulte [Requisitos de los certificados TLS](#TLS-certificate-requirements).
2. Seleccione Guardar.
    
    ![Una interfaz de configuración de dominio personalizada que muestra los pasos de validación de CNAME y nombre de dominio completados y un paso de carga de certificado TLS activo.](/tableau/current/es-es/online/es-es/Img/custom_domain_upload_cert.png)

Una vez que los archivos se hayan cargado correctamente, el aprovisionamiento de su dominio puede demorarse hasta 60 minutos. Aparece una notificación de estado mientras el aprovisionamiento está en curso y desaparece cuando el dominio personalizado está disponible.

![Una interfaz de dominio personalizada que muestra un banner de estado de aprovisionamiento y detalles de configuración actual.](/tableau/current/es-es/online/es-es/Img/custom_domain_provision.png)

## Qué esperar al usar un dominio personalizado

Cuando utiliza un dominio personalizado, se aplican algunos cambios en la interfaz de usuario.

- La URL en la barra de direcciones muestra el dominio personalizado en lugar del pod de Tableau Cloud que aloja su sitio. Este cambio no afecta al inicio de sesión. Los usuarios pueden seguir accediendo al sitio desde [https://online.tableau.com](https://online.tableau.com/).
- El enlace del cuadro de diálogo Compartir y el código de inserción apuntan al dominio personalizado en lugar del pod de Tableau Cloud que aloja su sitio. Esto sucede porque el cuadro de diálogo completa los campos con información de la URL actual. Para el contenido que se compartió o insertó anteriormente, la URL continúa haciendo referencia al pod de Tableau Cloud. Para utilizar el dominio personalizado en su lugar, debe actualizar los enlaces anteriores utilizando los nuevos valores del cuadro de diálogo Compartir. Para obtener más información sobre cómo compartir contenido de Tableau, consulte [Compartir contenido web](https://help.tableau.com/current/pro/desktop/es-es/shareworkbooks.htm) en la ayuda de Tableau Desktop.
- Para los usuarios que son miembros de varios sitios, el selector de sitios no está disponible cuando acceden al contenido con un dominio personalizado. Para cambiar de sitio, cierre sesión y autentíquese en el sitio que quiera.

## Cambiar o actualizar el certificado TLS

Reemplace el certificado TLS y los archivos de clave a medida que estén a punto de caducar o cuando su organización lo requiera. La fecha de vencimiento del certificado se muestra en la sección Dominio personalizado de la página Configuración.

Para reemplazar los archivos de clave privada y del certificado TLS:

1. Inicie sesión en un sitio de Tableau Cloud como administrador y, luego, seleccione Configuración.
2. En la pestaña General, desplácese hasta Dominio personalizado.
3. Seleccione Reemplazar certificado y siga los pasos que se indican en [Cargar certificado TLS](#upload-certificate-and-private-key). El certificado de reemplazo debe tener al menos 88 días de validez restante. Si el certificado caduca en menos de 88 días a partir de la fecha de carga, la carga falla.
    
    ![Una interfaz de dominio personalizada que muestra un banner de estado de aprovisionamiento, detalles de configuración actuales y campos de carga de clave privada y certificado activo.](/tableau/current/es-es/online/es-es/Img/custom_domain_replace_update.png)

## Eliminar el dominio personalizado

Cuando elimina un dominio personalizado, las URL utilizadas para compartir e insertar contenido ya no estarán disponibles. Para evitar enlaces rotos, pida a los usuarios que actualicen sus marcadores y el contenido insertado antes de eliminar el dominio. Las URL actualizadas deben usar el nombre del pod de Tableau Cloud que aloja su sitio. Para ver la lista de pods Tableau Cloud, consulte [Salesforce Trust](https://status.salesforce.com/products/Tableau).

Para eliminar el dominio personalizado de su sitio:

1. Inicie sesión en un sitio de Tableau Cloud como administrador y, luego, seleccione Configuración.
2. En la pestaña General, desplácese hasta Dominio personalizado.
3. Seleccione Eliminar dominio > Eliminar.
    
    ![Una interfaz de dominio personalizada que muestra un cuadro de diálogo de confirmación de eliminación de dominio.](/tableau/current/es-es/online/es-es/Img/custom_domain_remove.png)

## Solución de problemas

### Propagación de DNS retrasada al agregar un registro CNAME

Si experimenta un retraso al agregar el registro CNAME a la configuración de DNS, asegúrese de que el CNAME refleje el mapeo esperado. Puede utilizar herramientas de línea de comando como `dig` y `nslookup` para comprobar el mapeo de CNAME.

### Errores de certificado

Para corregir errores de certificado, siga las instrucciones en pantalla y verifique que el certificado cumpla con los [requisitos del certificado TLS](#TLS-certificate-requirements).