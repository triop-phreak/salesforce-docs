---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 91ff5256221d60cb890f627f256b6a9c61986a460a507c188d4d752f26715e0a
title: Tableau Server en opciones de implementación de AWS
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server-linux/ts_aws_deployment_options.md
canonical_url: https://help.tableau.com/current/server-linux/es-es/ts_aws_deployment_options.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ab4c3530a0927cca2cd140bbc2aa7ec1806548c678b957ca227b90d34d15545a
description: Se siguen admitiendo implementaciones en nubes públicas, pero el contenido para implementaciones de nubes públicas de terceros ya no se actualiza
---
[Saltar al contenido principal](#main-content)

# Tableau Server en opciones de implementación de AWS

## Este es contenido archivado

Se siguen admitiendo implementaciones en nubes públicas, pero el contenido para implementaciones de nubes públicas de terceros ya no se actualiza.

Para obtener el contenido de implementación más reciente de Tableau Server, consulte la sección [Implementación](https://help.tableau.com/current/server-linux/es-es/install.htm) de la ayuda de Tableau Server.

Para aquellos clientes que tengan acceso, recomendamos Tableau Cloud. Para obtener más detalles, consulte:

- [Guía de migración manual de Tableau Cloud](https://help.tableau.com/current/guides/migration/es-es/emg_intro.htm)
- [Prueba de Tableau Cloud para administradores](https://help.tableau.com/current/server-linux/es-es/install.htm)
- [Tableau Cloud: Primeros pasos para administradores](https://www.tableau.com/es-es/learn/get-started/online-admin)

## Introducción

Puede implementar automáticamente Tableau Server en una instancia de Amazon EC2 que usted aprovisione, implementar Tableau Server con las plantillas AWS CloudFormation en Tableau Server en Inicio rápido de AWS o implementar Tableau Server en AWS con una plantilla de AWS CloudFormation en AWS Marketplace. En la tabla siguiente, se muestran las diferencias entre cada opción.

<table style="max-width: 100%;" class="simple-table"><colgroup><col><col><col><col><col></colgroup><tbody><tr><th>Tableau Server</th><th style="text-align: center;">Implementación automática de AWS</th><th style="text-align: center;">Inicio rápido de AWS</th><th style="text-align: center;">AWS Marketplace</th></tr><tr><td>Listo para producción</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/es-es/Img/greencheckmark.png" alt="Icono de marca de verificación que indica éxito."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/es-es/Img/redx.png" alt="Icono X rojo."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/es-es/Img/redx.png" alt="Icono X rojo."></td></tr><tr><td>Actualizable</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/es-es/Img/greencheckmark.png" alt="Icono de marca de verificación que indica éxito."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/es-es/Img/greencheckmark.png" alt="Icono de marca de verificación que indica éxito."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/es-es/Img/greencheckmark.png" alt="Icono de marca de verificación que indica éxito."></td></tr><tr><td>Instalación en Linux</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/es-es/Img/greencheckmark.png" alt="Icono de marca de verificación que indica éxito."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/es-es/Img/greencheckmark.png" alt="Icono de marca de verificación que indica éxito."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/es-es/Img/greencheckmark.png" alt="Icono de marca de verificación que indica éxito."></td></tr><tr><td>Instalación en Windows</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/es-es/Img/greencheckmark.png" alt="Icono de marca de verificación que indica éxito."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/es-es/Img/greencheckmark.png" alt="Icono de marca de verificación que indica éxito."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/es-es/Img/greencheckmark.png" alt="Icono de marca de verificación que indica éxito."></td></tr><tr><td>Escalado vertical</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/es-es/Img/greencheckmark.png" alt="Icono de marca de verificación que indica éxito."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/es-es/Img/greencheckmark.png" alt="Icono de marca de verificación que indica éxito."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/es-es/Img/greencheckmark.png" alt="Icono de marca de verificación que indica éxito."></td></tr><tr><td>Escalado horizontal (añadir nodos)</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/es-es/Img/greencheckmark.png" alt="Icono de marca de verificación que indica éxito."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/es-es/Img/greencheckmark.png" alt="Icono de marca de verificación que indica éxito."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/es-es/Img/redx.png" alt="Icono X rojo."></td></tr><tr><td>Compatibilidad con Active Directory</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/es-es/Img/greencheckmark.png" alt="Icono de marca de verificación que indica éxito."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/es-es/Img/redx.png" alt="Icono X rojo."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/es-es/Img/redx.png" alt="Icono X rojo."></td></tr><tr><td>Licencia BYOL</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/es-es/Img/greencheckmark.png" alt="Icono de marca de verificación que indica éxito."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/es-es/Img/greencheckmark.png" alt="Icono de marca de verificación que indica éxito."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/es-es/Img/greencheckmark.png" alt="Icono de marca de verificación que indica éxito."></td></tr><tr><td>Soporta la última versión de Tableau</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/es-es/Img/greencheckmark.png" alt="Icono de marca de verificación que indica éxito."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/es-es/Img/greencheckmark.png" alt="Icono de marca de verificación que indica éxito."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/es-es/Img/greencheckmark.png" alt="Icono de marca de verificación que indica éxito."></td></tr></tbody></table>

Cada una de las opciones de implementación se describe con más detalle a continuación:

- **Implementación automática en una instancia de Amazon EC2**: proporciona mayor flexibilidad y opciones para personalizar Tableau Server en su entorno. Si quiere poner en marcha un sistema rápidamente, utilice Tableau Server en AWS Quick Start o la versión de Tableau Server (BYOL) en AWS Marketplace.
    
    La implementación automática de Tableau Server en una instancia de Amazon EC2 se recomienda para entornos de desarrollo, prueba y producción que comienzan de forma simple, pero que pueden necesitar un escalado vertical u horizontal más adelante. Puede actualizar Tableau Server sin tener que reemplazar su MV.
    
    Para obtener más información sobre la implementación automática, consulte [Implementar automáticamente un Tableau Server único en AWS](https://help.tableau.com/current/server-linux/es-es/ts_aws_single_server.htm). Para obtener más información sobre la implementación en un entorno distribuido, consulte [Implementar automáticamente Tableau Server en AWS en un entorno distribuido](https://help.tableau.com/current/server-linux/es-es/ts_aws_multiple_server.htm).
- **Tableau Server en Inicio rápido de AWS**: instala Tableau Server en una instancia independiente de Amazon EC2 o en un clúster de instancias independientes de Amazon EC2 que ejecuten Microsoft Windows Server CentOS o Ubuntu Server con una plantilla AWS CloudFormation. Esta estrategia de implementación le permite ponerse en marcha rápidamente y limitar los costes generales.
    
    Tableau Server en Inicio rápido de AWS se recomienda para entornos de desarrollo, prueba y producción que comienzan de forma simple, pero que pueden necesitar un escalado vertical u horizontal más adelante. Puede utilizar su propia licencia (BYOL) o [contactar con el equipo de Ventas](https://www.tableau.com/es-es/about/contact#contact_sales) para una clave de producto. Puede actualizar Tableau Server sin tener que reemplazar su MV. Para obtener más información sobre cómo instalar Tableau Server con Inicio rápido, consulte [Tableau Server en Inicio rápido de AWS](https://aws.amazon.com/quickstart/architecture/tableau-server/).
    
    Para otros Tableau Server especializados en AWS Quick Starts, consulte (en inglés):
    
    - [Cloud Analytics Modernization on AWS Quick Start: End-to-End Cloud Analystics with Tableau Server](https://aws.amazon.com/quickstart/architecture/informatica-tableau-analytics/)
    - [Tableau Server on AWS for Healthcare Quick Start: Tableau Server on AWS for HIPAA Workloads](https://aws.amazon.com/quickstart/architecture/tableau-server-healthcare/)
- **Tableau Server (BYOL) en AWS Marketplace**: instala una instancia de un solo nodo de Tableau Server (BYOL) en AWS con tan solo unos clics. Esta solución usa scripts de AWS CloudFormation que implementan Tableau Server durante el lanzamiento, para alinearse mejor con la forma en la que AWS Quick Starts funciona hoy en día y, así, garantizar que se proporciona una experiencia del cliente uniforme.
    
    Puede [contactar con el equipo de ventas](https://www.tableau.com/es-es/about/contact#contact_sales) para obtener una clave de producto o, después de configurar Tableau Server en la instancia de Amazon EC2, puede adquirir una licencia de Tableau Server y activar la clave de producto asociada. Para obtener más información sobre AWS Marketplace, consulte [AWS Marketplace](https://aws.amazon.com/marketplace/seller-profile?id=0ef849c5-c2fa-4699-9f67-c47555e148a5). Tableau Server con AWS Marketplace presenta las siguientes limitaciones:
    
    - Un solo equipo; solo escalado vertical.
    - Sin Active Directory. Autenticación local únicamente. Si necesita la autenticación de Active Directory, consulte [Implementar automáticamente un Tableau Server único en AWS](https://help.tableau.com/current/server-linux/es-es/ts_aws_single_server.htm).
    - Se pueden implementar en un conjunto específico de tipos y tamaños óptimos de instancia de Amazon EC2.
    - Soporta Windows y Linux.
    - Soporta las últimas versiones de Tableau.
    - Actualice Tableau Server sin tener que reemplazar su MV.

Para obtener más información sobre las opciones de licencias de Tableau Server, consulte [Información general sobre licencias](https://help.tableau.com/current/server-linux/es-es/license_server_overview.htm).