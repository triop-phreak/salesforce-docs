---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9f5506c4f12849ee835a99b4e08176e5929471902e7334c31e8135e8fcf04b25
title: Lo que necesita saber antes de empezar
collection: tableau
version: next
locale: es-es
portal_url: https://docs.salesforce.com/tableau/next/es-es/server/ts_azure_prerequisites.md
canonical_url: https://help.tableau.com/v0.0/server/es-es/ts_azure_prerequisites.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7835f72f3049d226d595ec8ea1ee7eeebd3516b633aa63a362f12b82a79cdc06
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

Antes de implementar Tableau Server en Microsoft Azure, debe disponer de los siguientes elementos:

- Una suscripción a Microsoft Azure. Si no dispone ya de una suscripción, puede registrarse para obtener una versión de prueba gratuita en el sitio web de la [prueba gratuita de Microsoft Azure](https://azure.microsoft.com/es-es/free/).
- Una licencia de Tableau Server.
    
    - Para una implementación independiente de Tableau Server, debe [contactar con el equipo de Ventas](https://www.tableau.com/es-es/about/contact#contact_sales) para conseguir una clave de producto.
    - Para llevar a cabo una implementación basada en clústeres, necesitará una licencia basada en usuarios (que cubre todos los usuarios autorizados de Tableau Server), una licencia basada en núcleos (con un mínimo de 16 núcleos) o una licencia de duración limitada de Tableau Server. Para obtener una clave de producto, [póngase en contacto con el servicio de ventas](https://www.tableau.com/es-es/about/contact#contact_sales).
    
    Para obtener más información sobre las opciones de licencias de Tableau Server, consulte [Información general sobre licencias](https://help.tableau.com/v0.0/server/es-es/license_server_overview.htm).
- El Escritorio remoto de Microsoft instalado en su equipo. Puede usar el Escritorio remoto para iniciar sesión en una máquina virtual que aloje Tableau Server. El Escritorio remoto está preinstalado en los sistemas operativos basados en Windows. Si usa un Mac, puede instalar el Escritorio remoto como un cliente desde el [Centro de descargas de Microsoft](https://www.microsoft.com/es-es/p/microsoft-remote-desktop/9wzdncrfj3ps?activetab=pivot:overviewtab). Si se conecta desde un equipo Linux, puede usar [rdesktop](http://www.rdesktop.org/) para conectarse a la máquina virtual de Azure que ejecuta Microsoft Windows. Para obtener más información, consulte [Conexión a una máquina virtual de Azure donde se ejecuta Windows e inicio de sesión en ella](https://docs.microsoft.com/es-es/azure/virtual-machines/windows/connect-logon) en el sitio web de Microsoft Azure.
- El instalador de Tableau Server. Puede descargar el instalador en la [página de descarga de la versión de prueba de Tableau Server](https://www.tableau.com/es-es/products/server/download).