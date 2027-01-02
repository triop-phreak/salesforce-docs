---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 967f36386ab56afff21661ef7d3598f02466d0c3e66b3339790a75fdf5a1bd34
title: Configurar SSL
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/desktopdeploy/desktop_deploy_ssl.md
canonical_url: https://help.tableau.com/current/desktopdeploy/es-es/desktop_deploy_ssl.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 14d26a565fff740573a24bc4772ebc7287b142c55c9cbaa6c5c6a63d594724f1
description: Configure SSL to connect Tableau Desktop and Prep Builder to a server using SSL.
products:
  - Tableau Desktop
  - Tableau Prep
---
[Saltar al contenido principal](#main-content)

# Configurar SSL

Opcionalmente, puede configurar el cifrado Secure Socket Layer (SSL) para conectar Tableau Desktop y Prep Builder a un servidor que use SSL. Deberá asegurarse de que esté instalado el certificado raíz necesario en el equipo en el que se instalen Tableau Desktop y Tableau Prep.

**Importante:** Tableau está actualizando de OpenSSL 3.1.0 a OpenSSL 3.4.0. Este cambio tendrá lugar en junio de 2025 para Tableau Cloud y en la versión 2025.2.0 para Tableau Desktop y Prep. Tableau Server comenzará a utilizar OpenSSL 3.4.0 en la versión 2025.3. Este cambio es importante porque OpenSSL 3.4.0 tiene como valor predeterminado la seguridad de nivel 2, que requiere claves de 2048 bits o más. Tableau lleva años recomendando claves de este tamaño, pero si decide usar la seguridad de nivel 1, deberá generar e implementar nuevos pares de claves. Si ha estado generando y usando claves de 2048 bits o más, como se recomienda, no es necesario realizar ninguna acción. Para obtener más información sobre cómo generar claves, consulte [Generar una clave SSL](https://help.tableau.com/current/server/es-es/ssl_cert_create.htm#generate-a-key) en la Ayuda de Tableau Server.

Póngase en contacto con su departamento de TI o con el administrador de sistema para seguir estos pasos.

Para obtener información sobre cómo configurar Tableau Server para usar el cifrado SSL, consulte [Configurar SSL externo](https://help.tableau.com/current/server/es-es/ssl_config.htm).

## Configurar SSL para Tableau Desktop y Tableau Prep Builder

**Windows**

1. Copie el archivo de certificado (.crt) en el equipo donde se ejecute Tableau Desktop o Tableau Prep Builder.
2. Haga doble clic en el archivo de certificado, seleccione Instalar certificado y, a continuación, haga clic en **Siguiente**.
3. Seleccione Colocar todos los certificados en el siguiente almacén.
    
    Seleccione Entidades de certificación raíz de confianza y, a continuación, haga clic en Aceptar > Siguiente > Finalizar.
4. Compruebe que el archivo de cadena de certificados SSL esté configurado en Tableau Server.
5. Espere hasta que se complete la importación del certificado y, a continuación, haga clic en Aceptar.
6. Asegúrese de que no haya certificados duplicados para la entidad de certificación de Tableau Server en el almacén de certificados de Windows.
    
    1. En el menú Inicio, escriba `certmgr` y abra Administrar certificados de equipo.
    2. Vaya a Entidades de certificación raíz de confianza > Certificados.
    3. Si hay certificados duplicados de Tableau Server, ábralos de uno en uno y compruebe el número de serie en la pestaña Detalles.
    4. Elimine todos los certificados de Tableau Server que tengan números de serie que no coincidan con el certificado correcto de Tableau Server.
    5. Siga los pasos 3 y 4 para todos los certificados duplicados de Tableau Server en Entidades de certificación intermedias > Certificados.

**Mac**

1. Compruebe que el archivo de cadena de certificados SSL esté configurado en Tableau Server.
2. Añada el certificado raíz al almacén de claves de su equipo para asegurarse de que este confíe en la entidad de certificación. Para obtener más información, consulte [Agregar certificados a una cadena de claves mediante Keychain Access en Mac](https://support.apple.com/guide/keychain-access/add-certificates-to-a-keychain-kyca2431/mac) en el sitio de asistencia técnica de Apple.
    
    **Exención de responsabilidades**: aunque hacemos todo lo posible para garantizar que estos enlaces a sitios web externos sean precisos, actuales y relevantes, Tableau no puede asumir ninguna responsabilidad con respecto a la precisión o la actualización de las páginas mantenidas por proveedores externos. Póngase en contacto con el sitio externo para obtener respuestas a preguntas relacionadas con su contenido.