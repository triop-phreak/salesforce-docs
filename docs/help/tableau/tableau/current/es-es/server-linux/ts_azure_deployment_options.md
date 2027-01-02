---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6721192244df58c9a870f5773c50240d4514f7e9daf377f49a1eb0b5e1269310
title: Tableau Server en opciones de implementación de Microsoft Azure
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server-linux/ts_azure_deployment_options.md
canonical_url: https://help.tableau.com/current/server-linux/es-es/ts_azure_deployment_options.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d3b8151fb4b1a5add6eec0eb7d16e36a4f2b37bf52648ce5e49e59aab99f7eb4
description: Se siguen admitiendo implementaciones en nubes públicas, pero el contenido para implementaciones de nubes públicas de terceros ya no se actualiza
---
[Saltar al contenido principal](#main-content)

# Tableau Server en opciones de implementación de Microsoft Azure

## Este es contenido archivado

Se siguen admitiendo implementaciones en nubes públicas, pero el contenido para implementaciones de nubes públicas de terceros ya no se actualiza.

Para obtener el contenido de implementación más reciente de Tableau Server, consulte la sección [Implementación](https://help.tableau.com/current/server-linux/es-es/install.htm) de la ayuda de Tableau Server.

Para aquellos clientes que tengan acceso, recomendamos Tableau Cloud. Para obtener más detalles, consulte:

- [Guía de migración manual de Tableau Cloud](https://help.tableau.com/current/guides/migration/es-es/emg_intro.htm)
- [Prueba de Tableau Cloud para administradores](https://help.tableau.com/current/server-linux/es-es/install.htm)
- [Tableau Cloud: Primeros pasos para administradores](https://www.tableau.com/es-es/learn/get-started/online-admin)

## Introducción

Puede implementar Tableau Server en Microsoft Azure, mediante la autoimplementación, usando el inicio rápido de Azure para implementar la solución en una única máquina virtual que ejecute Linux o mediante una implementación preconfigurada en una máquina virtual Azure Marketplace. En la tabla siguiente, se muestran las diferencias entre cada opción.

<table style="max-width: 100%;" class="simple-table"><colgroup><col><col><col><col></colgroup><tbody><tr><th>Tableau Server</th><th style="text-align: center;">Implementación automática en una máquina virtual de Azure</th><th style="text-align: center;">Inicio rápido de Azure</th><th style="text-align: center;">Máquina virtual de Azure Marketplace</th></tr><tr><td>Listo para producción</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/es-es/Img/greencheckmark.png" alt="Icono de marca de verificación que indica éxito."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/es-es/Img/redx.png" alt="Icono X rojo."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/es-es/Img/redx.png" alt="Icono X rojo."></td></tr><tr><td>Actualizar Tableau sin reemplazar la máquina virtual</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/es-es/Img/greencheckmark.png" alt="Icono de marca de verificación que indica éxito."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/es-es/Img/greencheckmark.png" alt="Icono de marca de verificación que indica éxito."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/es-es/Img/redx.png" alt="Icono X rojo."></td></tr><tr><td>Instalación en Linux</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/es-es/Img/greencheckmark.png" alt="Icono de marca de verificación que indica éxito."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/es-es/Img/greencheckmark.png" alt="Icono de marca de verificación que indica éxito."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/es-es/Img/redx.png" alt="Icono X rojo."></td></tr><tr><td>Instalación en Windows</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/es-es/Img/greencheckmark.png" alt="Icono de marca de verificación que indica éxito."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/es-es/Img/redx.png" alt="Icono X rojo."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/es-es/Img/greencheckmark.png" alt="Icono de marca de verificación que indica éxito."></td></tr><tr><td>Escalado vertical</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/es-es/Img/greencheckmark.png" alt="Icono de marca de verificación que indica éxito."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/es-es/Img/greencheckmark.png" alt="Icono de marca de verificación que indica éxito."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/es-es/Img/greencheckmark.png" alt="Icono de marca de verificación que indica éxito."></td></tr><tr><td>Escalado horizontal (añadir nodos)</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/es-es/Img/greencheckmark.png" alt="Icono de marca de verificación que indica éxito."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/es-es/Img/greencheckmark.png" alt="Icono de marca de verificación que indica éxito."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/es-es/Img/redx.png" alt="Icono X rojo."></td></tr><tr><td>Compatibilidad con Active Directory</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/es-es/Img/greencheckmark.png" alt="Icono de marca de verificación que indica éxito."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/es-es/Img/redx.png" alt="Icono X rojo."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/es-es/Img/greencheckmark.png" alt="Icono de marca de verificación que indica éxito."></td></tr><tr><td>Licencia BYOL</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/es-es/Img/greencheckmark.png" alt="Icono de marca de verificación que indica éxito."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/es-es/Img/greencheckmark.png" alt="Icono de marca de verificación que indica éxito."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/es-es/Img/greencheckmark.png" alt="Icono de marca de verificación que indica éxito."></td></tr></tbody></table>

Cada una de las opciones de implementación se describe con más detalle a continuación:

- **Implementación automática en una máquina virtual de Azure**: proporciona mayor flexibilidad y opciones para personalizar Tableau Server en su entorno. Si pone en marcha un sistema que solo se ejecutará durante un breve período (por ej., para fines de prueba o evaluación), utilice Tableau Server en una máquina virtual de Azure Marketplace en su lugar.
    
    La implementación automática de Tableau Server en una máquina virtual de Azure se recomienda para entornos de desarrollo, prueba y producción que comienzan de forma simple, pero que pueden necesitar ampliarse más adelante.
    
    Para obtener más información sobre la implementación automática, consulte [Implementar automáticamente un Tableau Server único en Microsoft Azure](https://help.tableau.com/current/server-linux/es-es/ts_azure_single_server.htm). Para obtener más información sobre la implementación en un entorno distribuido, consulte [Implementar automáticamente Tableau Server en Microsoft Azure en un entorno distribuido](https://help.tableau.com/current/server-linux/es-es/ts_azure_multiple_server.htm).
- **Tableau Server e inicio rápido de Azure**: Se instala Tableau Server usando una plantilla de Azure Resource Manager en una máquina virtual Azure independiente que ejecuta CentOS, Redhat Enterprise Linux (RHEL) o Ubuntu Server, con todos los elementos de infraestructura necesarios. Esta estrategia de implementación le permite ponerse en marcha rápidamente y limitar los costes generales.
    
    Tableau Server en Inicio rápido de Azure se recomienda para entornos de desarrollo, prueba y producción que comienzan de forma simple, pero que pueden necesitar un escalado vertical u horizontal más adelante. Puede utilizar su propia licencia (BYOL) o [contactar con el equipo de Ventas](https://www.tableau.com/es-es/about/contact#contact_sales) para una clave de producto. Puede actualizar Tableau Server sin tener que reemplazar su MV. Para obtener más información sobre cómo instalar Tableau Server con Inicio rápido, consulte [Tableau Server Linux Single Node](https://azure.microsoft.com/en-us/resources/templates/tableau-server-single-node/) en el sitio web de Microsoft.
- **Máquina virtual de Azure Marketplace**: una de las formas más rápidas de que Tableau Server funcione en Microsoft Azure, basado en una imagen de Server preconfigurada, es a través de Azure Marketplace. Esta opción instala Tableau Server en una máquina virtual de Azure que ejecuta Windows. Tableau Server en Azure Marketplace solo está disponible a través de un modelo de licencia propia (BYOL). Una vez que Tableau Server esté funcionando en la máquina virtual de Azure, puede adquirir una licencia de Tableau Server y activar la clave de producto asociada. Las máquinas virtuales de Azure Marketplace de Tableau Server se recomiendan solo para entornos de prueba rápida y de prueba de concepto.
    
    Para instalar una máquina virtual de Azure Marketplace:
    
    1. Vaya al portal de Azure Marketplace y busque "Tableau Server".
    2. Seleccione Tableau Server y "cree" la imagen.
    3. Escriba la información de su suscripción y elija un grupo de recursos y una ubicación para la implementación.
    4. Seleccione el tamaño de su máquina virtual.
    5. Configure las funcionalidades opcionales, como el tipo de disco, la cuenta de almacenamiento, la subred, etc.
    6. Valide su configuración de Server.
    7. Implemente Tableau Server.

Para obtener más información sobre las opciones de licencias de Tableau Server, consulte [Información general sobre licencias](https://help.tableau.com/current/server-linux/es-es/license_server_overview.htm).