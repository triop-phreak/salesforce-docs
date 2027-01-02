---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: cfd919fb356c9e5faa954475d0b5b9decf2cb1c20a3f83ecb36b25794bda5785
title: Conexión privada saliente para Databricks
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/online/private_connect_setup_aws_databricks.md
canonical_url: https://help.tableau.com/current/online/es-es/private_connect_setup_aws_databricks.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8b33fc363b7ad08b38b3da2bc6e90abdcd1faf191effab20df535c45d26c4f2e
description: Este tema cubre información de configuración específica del proveedor de datos
products:
  - Tableau Cloud
---
[Saltar al contenido principal](#main-content)

# Conexión privada saliente para Databricks

Este tema cubre información de configuración específica del proveedor de datos. La información general sobre cómo configurar una conexión privada se encuentra en [Conexión privada saliente](https://help.tableau.com/current/online/es-es/private_connect_setup_overview.htm), y la información sobre cómo configurar el extremo de Tableau Cloud se encuentra en [Configuración de la conexión privada saliente: Tableau Cloud](https://help.tableau.com/current/online/es-es/private_connect_setup_tableau_cloud.htm).

## Requisitos previos

- Su espacio de trabajo de Databricks está en un plan que admite PrivateLink front-end (por ejemplo, el nivel Enterprise en AWS). Confirme que su área de trabajo cumple con los requisitos previos de Databricks descritos en el tema Databricks [Configurar PrivateLink entrante](https://docs.databricks.com/aws/en/security/network/front-end/front-end-private-connect).
- Su espacio de trabajo de Databricks está configurado para PrivateLink front-end, con un objeto Configuración de acceso privado adjunto al área de trabajo. Para obtener más información, consulte [Configurar PrivateLink entrante](https://docs.databricks.com/aws/en/security/network/front-end/front-end-private-connect) en la documentación de Databricks.

Nota: Las conexiones de Tableau Cloud a Databricks a través de Conexión privada admiten los siguientes métodos de autenticación: entidad de servicio (OAuth M2M) y token de acceso personal (PAT). No se admiten otros métodos de autenticación (por ejemplo, OAuth a través de un proveedor de identidad externo).

## Información de Tableau Cloud para el proveedor de datos

El front-end PrivateLink de Databricks no requiere la configuración del servicio de extremo en el lado de Databricks para permitir una conexión desde Tableau Cloud. Esto significa que no es necesario obtener el nombre de recurso de Amazon (ARN) de Identity and Access Management (IAM) de Tableau Cloud y agregarlo al servicio de extremo.

## Información sobre los proveedores de datos de Tableau Cloud

Desde la consola de cuentas de Databricks, obtenga:

- Nombre del servicio de extremo: el nombre del servicio de extremo de la VPC regional de front-end para la región de AWS de su sitio de Tableau Cloud (por ejemplo, `com.amazonaws.vpce.us-east-1.vpce-svc-1234567890abcdef1`). Esto lo publica Databricks por región. Consulte el tema de Databricks [Configurar PrivateLink entrante](https://docs.databricks.com/aws/en/security/network/front-end/front-end-private-connect) para el nombre del servicio de su región.  
    
    Nota: Si su espacio de trabajo de Databricks y su sitio de Tableau Cloud se encuentran en regiones de AWS diferentes, use el nombre del servicio de extremo para la región de su sitio de Tableau Cloud, no la región de su espacio de trabajo.
- URL del espacio de trabajo: la URL predeterminada del espacio de trabajo al que desea que Tableau Cloud se conecte (por ejemplo, `dbc-12345678-abcd.cloud.databricks.com`).

Cuando tenga los valores, escríbalos en el cuadro de diálogo Crear conexión privada de Tableau Cloud:

- Introduzca el nombre del servicio de extremo en el campo Nombre del servicio de extremo.
- Introduzca la URL del espacio de trabajo en el campo Dirección personalizada.

Para obtener instrucciones sobre el cuadro de diálogo Crear conexión privada, consulte el tema de Databricks [Configurar PrivateLink entrante](https://docs.databricks.com/aws/en/security/network/front-end/front-end-private-connect).

## Registrar el punto de enlace de la VPC en Databricks

Después de crear la conexión privada en TCM, Tableau aprovisiona un extremo de la VPC y le asigna un ID de extremo de la VPC. Registre este ID de extremo de la VPC con su cuenta de Databricks para completar la configuración de la conexión privada.

1. En TCM, busque la conexión privada y registre la ID de extremo de la VPC (por ejemplo, `vpce-1234567890abcdef1`).
2. En la consola de la cuenta de Databricks, vaya a Recursos en la nube > Puntos de enlace de la VPCy seleccione Añadir un extremo de la VPC.
3. Asigne un nombre al extremo y, a continuación, escriba el ID de extremo de la VPC de TCM que registró en el paso 1. Seleccione la región de AWS que coincida con la región de su sitio de Tableau Cloud.
4. Adjunte el extremo de la VPC registrado al espacio de trabajo de Configuración de acceso privado (lista de puntos de enlace de la VPC de front-end).

Para obtener instrucciones completas, consulte Configuración de AWS PrivateLink para conexiones front-end.

Después de que Databricks acepte la conexión, vuelva a Tableau Cloud Manager. En el menú Acciones (...) de la conexión privada, seleccione Sincronizar y espere a que el estado se convierta en Listo.

Nota: Si necesita acceso público y privado al mismo espacio de trabajo de Databricks (por ejemplo, acceso privado desde Tableau Cloud y acceso público desde los navegadores de los usuarios), debe configurar un [URL del espacio de trabajo personalizado](https://www.databricks.com/blog/anounce-public-preview-custom-urls) en Databricks antes de configurar Conexión privada. Una vez configurada la URL personalizada, use la URL del espacio de trabajo predeterminado en el Dirección personalizada en Tableau Cloud Manager y asegúrese de que el acceso público esté habilitado en el área de trabajo Configuración de acceso privado en la consola de la cuenta de Databricks.