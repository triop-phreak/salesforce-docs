---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 426d3cd651d59cd04254158625f307ef5caab342f8fda3889e5599c34b53df69
title: Prácticas recomendadas para instalar Tableau Server en el Alibaba Cloud
collection: tableau
version: next
locale: es-es
portal_url: https://docs.salesforce.com/tableau/next/es-es/server-linux/ts_alibaba_best_practices.md
canonical_url: https://help.tableau.com/v0.0/server-linux/es-es/ts_alibaba_best_practices.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c27611fcc5cb86dca592173ce63561849464e82fbf7d548ee52cb3267c5401c6
description: This feature is retired.
---
[Saltar al contenido principal](#main-content)

# Prácticas recomendadas para instalar Tableau Server en el Alibaba Cloud

## Este es contenido archivado

Se siguen admitiendo implementaciones en nubes públicas, pero el contenido para implementaciones de nubes públicas de terceros ya no se actualiza.

Para obtener el contenido de implementación más reciente de Tableau Server, consulte la sección [Implementación](https://help.tableau.com/current/server-linux/es-es/install.htm) de la ayuda de Tableau Server.

Para aquellos clientes que tengan acceso, recomendamos Tableau Cloud. Para obtener más detalles, consulte:

- [Guía de migración manual de Tableau Cloud](https://help.tableau.com/current/guides/migration/es-es/emg_intro.htm)
- [Prueba de Tableau Cloud para administradores](https://help.tableau.com/current/server-linux/es-es/install.htm)
- [Tableau Cloud: Primeros pasos para administradores](https://www.tableau.com/es-es/learn/get-started/online-admin)

## Introducción

Con las siguientes prácticas recomendadas, disfrutará de una mejor experiencia de instalación de Tableau Server en la nube.

- Lea la sección [Planificar la implementación](https://help.tableau.com/v0.0/server-linux/es-es/plan.htm) de Tableau Server.
- Lea los [requisitos previos de Tableau Server en el Alibaba Cloud](https://help.tableau.com/v0.0/server-linux/es-es/ts_alibaba_prerequisites.htm).
- Lea la [Lista de comprobación de mejora de la seguridad](https://help.tableau.com/v0.0/server-linux/es-es/security_harden.htm) de Tableau Server.
- Si no es experto en cuestiones de la nube, use la [versión de prueba gratuita del Alibaba Cloud](https://www.alibabacloud.com/campaign/free-trial) para familiarizarse con los procedimientos para trabajar en la nube antes de implementar Tableau Server en el Alibaba Cloud.
- Lea más información y entienda en qué consiste la [topología de red](https://www.alibabacloud.com/help/doc-detail/34217.htm) en el Alibaba Cloud y cómo crearla.

## Reducir los costes al mínimo

El Alibaba Cloud presta servicios basados en la nube que se pagan en función del uso. Es decir, los costes se derivan de los servicios que se empleen y de la cantidad de tiempo que se utilicen. Distintas combinaciones de tipos y tamaños de instancia tendrán un coste diferente. Para obtener más información sobre el precio de los servicios, consulte la [página de precios del Alibaba Cloud](https://www.alibabacloud.com/pricing). Puede hacer una estimación de cuál será su coste mensual total con la [calculadora de precios del Alibaba Cloud](https://www.alibabacloud.com/pricing-calculator#/).

Para ayudarle a llevar un control constante de los costes de uso, puede establecer una alerta de facturación en Alibaba Cloud, de modo que reciba un correo electrónico si el coste mensual de Alibaba Cloud alcanza su umbral de gasto predefinido.

1. En la consola de Alibaba Cloud, haga clic en Administración de facturación.
2. En la página Descripción general de la cuenta , junto a Alerta de gasto mensual, haga clic en Configuración.
3. En el cuadro de diálogo Alerta de gasto mensual, active las alertas de gasto mensual, introduzca el umbral de gasto y configure el destinatario del correo electrónico al que se debe notificar cuando el gasto alcance dicho umbral.
4. Haga clic en Guardar.

Para obtener más información sobre cómo hacer un seguimiento de sus gastos, consulte [How to see the instance spending](https://www.alibabacloud.com/help/doc-detail/106929.htm) (Cómo ver el gasto de la instancia) en el sitio web de Alibaba.