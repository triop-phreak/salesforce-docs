---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0cd34bd2d223d1a526d048cfb6280a2ca4e8526096b0d1662f26a6f1d693cfba
title: Conexión privada saliente para Palantir
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/online/private_connect_setup_aws_palantir.md
canonical_url: https://help.tableau.com/current/online/es-es/private_connect_setup_aws_palantir.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 26ef213a97c432a80347c2a433a55fec267001b6784f02285e061cb214250269
description: Set up a private connection for Palantir in Tableau Cloud.
products:
  - Tableau Cloud
---
[Saltar al contenido principal](#main-content)

# Conexión privada saliente para Palantir

Este tema cubre información de configuración específica del proveedor de datos. La información general sobre cómo configurar una conexión privada se encuentra en [Conexión privada saliente](https://help.tableau.com/current/online/es-es/private_connect_setup_overview.htm), y la información sobre cómo configurar el extremo de Tableau Cloud se encuentra en [Configuración de la conexión privada saliente: Tableau Cloud](https://help.tableau.com/current/online/es-es/private_connect_setup_tableau_cloud.htm).

## Requisitos previos

- **Tiene acceso a un representante de Palantir** para tareas de configuración de Palantir.
- **Tiene un dominio personalizado con Palantir.** Para obtener más información, póngase en contacto con su representante de Palantir sobre la obtención de un dominio personalizado y consulte la documentación de Palantir: [Configurar dominios y certificados](https://www.palantir.com/docs/foundry/administration/configure-domains-and-certificates).
- **El enrutamiento de dominios personalizado está configurado en Tableau Cloud.** Para iniciar el enrutamiento de dominios personalizados, proporcione el dominio personalizado del requisito previo anterior a su administrador de Éxito de los clientes de Tableau. La configuración del lado de Tableau depende del cronograma de lanzamiento del producto y toma de 2 a 8 semanas, según la cantidad de tiempo hasta el siguiente lanzamiento.

## Información de Tableau Cloud para el proveedor de datos

Su representante de Palantir se encarga de la configuración de la conexión privada en el lado de Palantir. Debe conocer el ARN de IAM y el número de cuenta de Tableau AWS que Palantir debe añadir a la lista de permitidos. También necesitará el dominio personalizado que estableció en los requisitos previos.

### ARN de IAM

Para obtener el ARN de IAM:

1. Inicie sesión en Tableau Cloud Manager (TCM).
2. Vaya a Configuración.
3. Seleccione la pestaña Conexión privada.
4. Expanda Regiones y ARN de IAM.
5. Busque la región de su sitio de Tableau Cloud.
6. En el menú Acciones (...), seleccione Copiar ARN de IAM.

### Número de cuenta

Palantir necesita permitir que un número de cuenta de AWS específico se conecte. (No es el número de cuenta en el ARN de IAM). Póngase en contacto con el administrador de Éxito de los clientes de Tableau para obtener este número de cuenta.

## Información sobre los proveedores de datos de Tableau Cloud

Una vez completada la configuración por parte de Palantir, el representante de Palantir le proporcionará la dirección del extremo. Utilice la dirección del extremo como el nombre del servicio de extremo en el cuadro de diálogo Crear conexión privada de Tableau Cloud. Para obtener más información, consulte [Configuración de la conexión privada saliente: Tableau Cloud](https://help.tableau.com/current/online/es-es/private_connect_setup_tableau_cloud.htm).