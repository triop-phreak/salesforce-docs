---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9cafd850753410938ad0c74c05c7a6ffa152bb7a75bbb1442402848ebe1b02b7
title: Conexión privada saliente para Athena
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/online/private_connect_setup_aws_athena.md
canonical_url: https://help.tableau.com/current/online/es-es/private_connect_setup_aws_athena.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 76052246cab6431f4aa3d6de65337b8fed3504e997073229af8dbc7130d164be
description: Set up a private connection for Amazon Athena in Tableau Cloud.
products:
  - Tableau Cloud
---
[Saltar al contenido principal](#main-content)

# Conexión privada saliente para Athena

Este tema cubre información de configuración específica del proveedor de datos. La información general sobre cómo configurar una conexión privada se encuentra en [Conexión privada saliente](https://help.tableau.com/current/online/es-es/private_connect_setup_overview.htm), y la información sobre cómo configurar el extremo de Tableau Cloud se encuentra en [Configuración de la conexión privada saliente: Tableau Cloud](https://help.tableau.com/current/online/es-es/private_connect_setup_tableau_cloud.htm).

## Requisitos previos

- Su sitio de Tableau Cloud y su proveedor de datos alojado en AWS deben estar en la misma región de AWS. Para obtener una tabla que incluya los pods de Tableau Cloud y las regiones asociadas, consulte [Direcciones IP de Tableau Cloud](https://help.tableau.com/current/online/es-es/to_keep_data_fresh.htm#ip-addresses-for-tableau-cloud).

## Información de Tableau Cloud para el proveedor de datos

No aplicable. Amazon Athena no requiere la configuración de servicios de extremos. Esto significa que no es necesario obtener el nombre de recurso de Amazon (ARN) de Identity and Access Management (IAM) de Tableau Cloud y agregarlo al servicio de extremo.

## Información sobre los proveedores de datos de Tableau Cloud

Tableau Cloud requiere un nombre de servicio de extremo de Amazon Athena. Elija un nombre de servicio de extremo para la región de su sitio en la lista de [Extremos y cuotas de Amazon Athena](https://docs.aws.amazon.com/general/latest/gr/athena.html). (Use la columna "extremo").

Nota: Invierta los elementos del nombre de dominio para que se ajusten al formato de nombre de servicio de extremo esperado en el cuadro de diálogo Crear conexión privada de Tableau Cloud.

**Ejemplo**

- **Desde la página [Extremos y cuotas de Amazon Athena](https://docs.aws.amazon.com/general/latest/gr/athena.html):**  
    Punto de conexión: athena.us-east-2.amazonaws.com
- **En el cuadro de diálogo Crear conexión privada:**  
    Nombre del servicio de extremo: com.amazonaws.us-east-2.athena