---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 57dd669f2d595c41b351f396b72549a06c5d1831d359ca9956e3f8d8c3f6e9e4
title: Prácticas recomendadas para instalar Tableau Server en Google Cloud Platform
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server-linux/ts_gcp_best_practices.md
canonical_url: https://help.tableau.com/current/server-linux/es-es/ts_gcp_best_practices.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1adc9dcb1b6b6977aaf64459858436a7394f61e31e0ef273331c5b5a393d91d1
description: Se siguen admitiendo implementaciones en nubes públicas, pero el contenido para implementaciones de nubes públicas de terceros ya no se actualiza
---
[Saltar al contenido principal](#main-content)

# Prácticas recomendadas para instalar Tableau Server en Google Cloud Platform

## Este es contenido archivado

Se siguen admitiendo implementaciones en nubes públicas, pero el contenido para implementaciones de nubes públicas de terceros ya no se actualiza.

Para obtener el contenido de implementación más reciente de Tableau Server, consulte la sección [Implementación](https://help.tableau.com/current/server-linux/es-es/install.htm) de la ayuda de Tableau Server.

Para aquellos clientes que tengan acceso, recomendamos Tableau Cloud. Para obtener más detalles, consulte:

- [Guía de migración manual de Tableau Cloud](https://help.tableau.com/current/guides/migration/es-es/emg_intro.htm)
- [Prueba de Tableau Cloud para administradores](https://help.tableau.com/current/server-linux/es-es/install.htm)
- [Tableau Cloud: Primeros pasos para administradores](https://www.tableau.com/es-es/learn/get-started/online-admin)

## Introducción

Con las siguientes prácticas recomendadas, disfrutará de una mejor experiencia de instalación de Tableau Server en la nube.

- Lea la sección [Planificar la implementación](https://help.tableau.com/current/server-linux/es-es/plan.htm) de Tableau Server.
- Lea los [requisitos previos de Tableau Server en Google Cloud Platform](https://help.tableau.com/current/server-linux/es-es/ts_gcp_prerequisites.htm).
- Lea la [Lista de comprobación de mejora de la seguridad](https://help.tableau.com/current/server-linux/es-es/security_harden.htm) de Tableau Server.
- Si no es experto en cuestiones de la nube, use el [nivel gratuito de Google Cloud Platform](https://cloud.google.com/free/) para familiarizarse con los procedimientos para trabajar en la nube antes de implementar Tableau Server en Google Cloud Platform.
- Lea las [prácticas recomendadas para organizaciones empresariales](https://cloud.google.com/docs/enterprise/best-practices-for-enterprise-organizations) de Google Cloud Platform.
- Lea más información sobre y entienda en qué consiste la [topología de red](https://cloud.google.com/vpc/docs/vpc) en Google Cloud Platform y cómo crearla.

## Reducir los costes al mínimo

Google Cloud Platform presta servicios basados en la nube de pago por uso. Es decir, los costes se derivan de los servicios que se empleen y de la cantidad de tiempo que se utilicen. Distintas combinaciones de tipos y tamaños de instancia tendrán un coste diferente. Para obtener más información sobre los precios de los servicios, consulte la [página de precios de Google Cloud Platform](https://cloud.google.com/pricing/). Puede hacer una estimación de cuál será su coste mensual total con la [calculadora de precios de Google Cloud Platform](https://cloud.google.com/products/calculator/). También puede realizar una comparación entre una instalación local y una en la nube con las [calculadoras de coste total de la propiedad (TCO) de Google Cloud Platform](https://cloud.google.com/pricing/?authuser=0&hl=es#calculators).

Para ayudarle a llevar un control constante de los costes de uso, puede establecer alertas de facturación de Google Cloud Platform para que le avisen cuando el coste mensual de Google Cloud Platform llegue al umbral de gastos predefinido. Para obtener más información, consulte [Definir presupuestos y alertas](https://support.google.com/cloud/answer/6293540?visit_id=0-636416330629139015-862362861&rd=1) en el sitio web de Google.