---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ec0bc9ce0708e0e0983d5ddbdba4aa955d1d3e8173d36b8eaa30c4547129f0aa
title: Prácticas recomendadas para instalar Tableau Server en Microsoft Azure
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server/ts_azure_best_practices.md
canonical_url: https://help.tableau.com/current/server/es-es/ts_azure_best_practices.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b6b1233b617278e5d06bd41c50a1dd2aa073aaa5dfd31a781ffd926cdd3b3ef0
description: Se siguen admitiendo implementaciones en nubes públicas, pero el contenido para implementaciones de nubes públicas de terceros ya no se actualiza
---
[Saltar al contenido principal](#main-content)

# Prácticas recomendadas para instalar Tableau Server en Microsoft Azure

## Este es contenido archivado

Se siguen admitiendo implementaciones en nubes públicas, pero el contenido para implementaciones de nubes públicas de terceros ya no se actualiza.

Para obtener el contenido de implementación más reciente de Tableau Server, consulte la sección [Implementación](https://help.tableau.com/current/server/es-es/install.htm) de la ayuda de Tableau Server.

Para aquellos clientes que tengan acceso, recomendamos Tableau Cloud. Para obtener más detalles, consulte:

- [Guía de migración manual de Tableau Cloud](https://help.tableau.com/current/guides/migration/es-es/emg_intro.htm)
- [Prueba de Tableau Cloud para administradores](https://help.tableau.com/current/server-linux/es-es/install.htm)
- [Tableau Cloud: Primeros pasos para administradores](https://www.tableau.com/es-es/learn/get-started/online-admin)

## Introducción

Con las siguientes prácticas recomendadas, disfrutará de una mejor experiencia de instalación de Tableau Server en la nube.

- Lea la sección [Planificar la implementación](https://help.tableau.com/current/server/es-es/plan.htm) de Tableau Server.
- Lea [Lo que necesita saber antes de empezar](https://help.tableau.com/current/server/es-es/ts_azure_prerequisites.htm).
- Lea la [Lista de comprobación de mejora de la seguridad](https://help.tableau.com/current/server/es-es/security_harden.htm) de Tableau Server.
- Si no es experto en cuestiones de la nube, use una [cuenta gratuita de Azure](https://azure.microsoft.com/es-es/free/) para familiarizarse con los procedimientos para trabajar en la nube antes de implementar Tableau Server en Microsoft Azure.
- Lea más información sobre y entienda en qué consiste la [topología de red](https://docs.microsoft.com/es-es/azure/architecture/reference-architectures/hybrid-networking/) en Microsoft Azure y cómo crearla.

## Reducir los costes al mínimo

Microsoft Azure presta servicios basados en la nube de pago por uso. Es decir, los costes se derivan de los servicios que se empleen y de la cantidad de tiempo que se utilicen. Distintas combinaciones de tipos y tamaños de instancia tendrán un coste diferente. Para obtener más información sobre los precios de los servicios, consulte la [página de precios de Azure](https://azure.microsoft.com/es-es/pricing/calculator/). Puede hacer una estimación de cuál será su coste mensual total con la [calculadora de precios de Microsoft Azure](https://azure.microsoft.com/es-es/pricing/calculator/). También puede realizar una comparación entre una instalación local y una en la nube con la [calculadora de coste total de la propiedad (TCO) de Microsoft Azure](http://tco.microsoft.com/).

Para ayudarle a llevar un control constante de los costes de uso, puede establecer alertas de facturación de Microsoft Azure para que le avisen cuando el coste mensual de Microsoft Azure llegue al umbral de gastos predefinido. Si desea obtener más información, consulte [Configuración de alertas de crédito o facturación para las suscripciones de Microsoft Azure](https://docs.microsoft.com/es-es/azure/billing/billing-set-up-alerts) en el sitio web de Microsoft Azure.