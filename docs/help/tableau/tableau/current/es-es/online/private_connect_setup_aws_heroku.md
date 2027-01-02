---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ed7ae1f48cedaea3304fcabbeb15b32e24258a4f6ecc40ed4c8e779fed61a221
title: Conexión privada saliente para Heroku Postgres
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/online/private_connect_setup_aws_heroku.md
canonical_url: https://help.tableau.com/current/online/es-es/private_connect_setup_aws_heroku.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3d715bae72ff017b801a16e8a05e6783320f5f8e16cc1bcb9dc2d2648cf5dd48
description: Set up a private connection for Heroku Postgres in Tableau Cloud.
products:
  - Tableau Cloud
---
[Saltar al contenido principal](#main-content)

# Conexión privada saliente para Heroku Postgres

Este tema cubre información de configuración específica del proveedor de datos. La información general sobre cómo configurar una conexión privada se encuentra en [Conexión privada saliente](https://help.tableau.com/current/online/es-es/private_connect_setup_overview.htm), y la información sobre cómo configurar el extremo de Tableau Cloud se encuentra en [Configuración de la conexión privada saliente: Tableau Cloud](https://help.tableau.com/current/online/es-es/private_connect_setup_tableau_cloud.htm).

Nota: No hay un conector de creación web dedicado para Heroku Postgres. Para conectarse a Heroku Postgres, los usuarios finales utilizan la dirección de conexión de la conexión privada con el conector estándar de Postgres.

## Requisitos previos

1. Una aplicación de Heroku que se ejecuta en un espacio privado o un espacio privado de escudo con una base de datos de Heroku Postgres adjunta.
2. Su sitio de Tableau Cloud y su base de datos de Heroku Postgres deben estar en la misma región de AWS. Para obtener una tabla que incluya los pods de Tableau Cloud y las regiones asociadas, consulte [Direcciones IP de Tableau Cloud](https://help.tableau.com/current/online/es-es/to_keep_data_fresh.htm#ip-addresses-for-tableau-cloud).
3. Se ha aprovisionado el extremo de Heroku Postgres. Consulte los pasos del 1 al 3 de [Aprovisionar el extremo de Heroku Postgres](https://devcenter.heroku.com/articles/heroku-postgres-via-privatelink#provisioning-the-heroku-endpoint).

## Información de Tableau Cloud para el proveedor de datos

Para obtener el número de cuenta necesario para aprovisionar el extremo de Heroku Postgres:

1. Inicie sesión en Tableau Cloud Manager (TCM).
2. Vaya a Configuración.
3. Seleccione la pestaña Conexión privada.
4. Expanda Regiones y ARN de IAM.
5. Busque la región de su sitio de Tableau Cloud.
6. En la columna ARN de IAM, copie _solo_ el número de cuenta y la información de los recursos en el ARN. Por ejemplo, si el ARN completo es `arn:aws:iam::012345678910:role/tab-private-connect`, copie `012345678910:role/tab-private-connect`.

## Información sobre los proveedores de datos de Tableau Cloud

Consulte el [Paso 4: Obtener el nombre del servicio del extremo](https://devcenter.heroku.com/articles/heroku-postgres-via-privatelink#step-4-obtain-your-endpoint-s-service-name) (en el tema de ayuda “Conexión a Heroku Postgres en un espacio privado o de escudo a través de PrivateLink” de Heroku) para obtener el nombre del servicio del extremo necesario para el cuadro de diálogo Crear conexión privada de Tableau Cloud.