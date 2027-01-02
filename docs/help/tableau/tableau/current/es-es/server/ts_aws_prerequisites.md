---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8f9103392cd25a6f774ac60dec480eacce4c2b77d692a27712a7108c111cff6e
title: Lo que necesita saber antes de empezar
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server/ts_aws_prerequisites.md
canonical_url: https://help.tableau.com/current/server/es-es/ts_aws_prerequisites.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9b282990dafa4d2536ba6f5d31c10d2fa9526d2cb465de46355526a6d0c272e8
description: Se siguen admitiendo implementaciones en nubes públicas, pero el contenido para implementaciones de nubes públicas de terceros ya no se actualiza
---
[Saltar al contenido principal](#main-content)

# Lo que necesita saber antes de empezar

## Este es contenido archivado

Se siguen admitiendo implementaciones en nubes públicas, pero el contenido para implementaciones de nubes públicas de terceros ya no se actualiza.

Para obtener el contenido de implementación más reciente de Tableau Server, consulte la sección [Implementación](https://help.tableau.com/current/server/es-es/install.htm) de la ayuda de Tableau Server.

Para aquellos clientes que tengan acceso, recomendamos Tableau Cloud. Para obtener más detalles, consulte:

- [Guía de migración manual de Tableau Cloud](https://help.tableau.com/current/guides/migration/es-es/emg_intro.htm)
- [Prueba de Tableau Cloud para administradores](https://help.tableau.com/current/server-linux/es-es/install.htm)
- [Tableau Cloud: Primeros pasos para administradores](https://www.tableau.com/es-es/learn/get-started/online-admin)

## Introducción

Antes de implementar Tableau Server en AWS, debe disponer de los siguientes elementos:

- Una cuenta AWS.
- Un par de claves de Amazon EC2.
    
    Para obtener más información, consulte [Amazon EC2 Key Pairs and Windows Instances](http://docs.aws.amazon.com/AWSEC2/latest/WindowsGuide/ec2-key-pairs.html) (Pares de claves de Amazon EC2 e instancias de Windows) en la guía del usuario de Amazon EC2 para instancias de Windows en el sitio web de AWS.
- Una licencia de Tableau Server.
    
    - Para una implementación independiente de Tableau Server, debe [contactar con el equipo de Ventas](https://www.tableau.com/es-es/about/contact#contact_sales) para conseguir una clave de producto.
    - Para llevar a cabo una implementación basada en clústeres, necesitará una licencia basada en usuarios (que cubre todos los usuarios autorizados de Tableau Server), una licencia basada en núcleos (con un mínimo de 16 núcleos) o una licencia de duración limitada de Tableau Server. Para obtener una clave de producto, [póngase en contacto con el servicio de ventas](https://www.tableau.com/es-es/about/contact#contact_sales).
    
    Para obtener más información sobre las opciones de licencias de Tableau Server, consulte [Información general sobre licencias](https://help.tableau.com/current/server/es-es/license_server_overview.htm).
- (Opcional) Un dominio gestionado por Amazon Route 53.
- (Opcional) Un certificado SSL gestionado por el AWS Certificate Manager en la región donde vaya a implementar Tableau Server.
- Almacénelo en la instancia de Amazon EC2 (se recomienda una SSD genérica \[gp2\]).
- (Opcional) Una dirección IP elástica si no está utilizando un ELB o Amazon Route53.