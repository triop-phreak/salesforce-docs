---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 743997638db17527a09cfcd9cf4084fca90802ad061f57fd8ff93df12907dbc6
title: Lo que necesita saber antes de empezar
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server-linux/ts_azure_prerequisites.md
canonical_url: https://help.tableau.com/current/server-linux/es-es/ts_azure_prerequisites.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f91fe9727fcf65944672ed6faeafa74c4c3312377c35701a77a8139eb7d50606
description: Se siguen admitiendo implementaciones en nubes públicas, pero el contenido para implementaciones de nubes públicas de terceros ya no se actualiza
---
[Saltar al contenido principal](#main-content)

# Lo que necesita saber antes de empezar

## Este es contenido archivado

Se siguen admitiendo implementaciones en nubes públicas, pero el contenido para implementaciones de nubes públicas de terceros ya no se actualiza.

Para obtener el contenido de implementación más reciente de Tableau Server, consulte la sección [Implementación](https://help.tableau.com/current/server-linux/es-es/install.htm) de la ayuda de Tableau Server.

Para aquellos clientes que tengan acceso, recomendamos Tableau Cloud. Para obtener más detalles, consulte:

- [Guía de migración manual de Tableau Cloud](https://help.tableau.com/current/guides/migration/es-es/emg_intro.htm)
- [Prueba de Tableau Cloud para administradores](https://help.tableau.com/current/server-linux/es-es/install.htm)
- [Tableau Cloud: Primeros pasos para administradores](https://www.tableau.com/es-es/learn/get-started/online-admin)

## Introducción

Antes de implementar Tableau Server en Microsoft Azure, debe disponer de los siguientes elementos:

- Una suscripción a Microsoft Azure. Si no dispone ya de una suscripción, puede registrarse para obtener una versión de prueba gratuita en el sitio web de la [prueba gratuita de Microsoft Azure](https://azure.microsoft.com/es-es/free/).
- Una licencia de Tableau Server.
    
    - Para una implementación independiente de Tableau Server, debe [contactar con el equipo de Ventas](https://www.tableau.com/es-es/about/contact#contact_sales) para conseguir una clave de producto.
    - Para llevar a cabo una implementación basada en clústeres, necesitará una licencia basada en usuarios (que cubre todos los usuarios autorizados de Tableau Server), una licencia basada en núcleos (con un mínimo de 16 núcleos) o una licencia de duración limitada de Tableau Server. Para obtener una clave de producto, [póngase en contacto con el servicio de ventas](https://www.tableau.com/es-es/about/contact#contact_sales).
    
    Para obtener más información sobre las opciones de licencias de Tableau Server, consulte [Información general sobre licencias](https://help.tableau.com/current/server-linux/es-es/license_server_overview.htm).
- Un cliente de Secure Shell (SSH) o de Protocolo de escritorio remoto (RDP) instalado en su equipo. Si se conecta desde un equipo Microsoft Windows, tiene que instalar un cliente de SSH, como [PuTTY](http://www.putty.org/), o un cliente de Protocolo de escritorio remoto (RDP), como [xrdp](http://www.xrdp.org/), para conectarse a la máquina virtual de Azure que ejecuta Linux. Para obtener más información, consulte [Instalar y configurar un Escritorio remoto para que se conecte a una máquina virtual Linux en Azure](https://docs.microsoft.com/es-es/azure/virtual-machines/linux/use-remote-desktop) en el sitio web de Microsoft Azure.
- El instalador de Tableau Server. Puede descargar el instalador en la [página de descarga de la versión de prueba de Tableau Server](https://www.tableau.com/es-es/products/server/download).