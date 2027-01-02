---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e98b22bcd459f630280d280b5614ec26a38c761944092918dca42e3cc0b28bb9
title: Introducción a Resource Monitoring Tool
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server/rmt-getting-started.md
canonical_url: https://help.tableau.com/current/server/es-es/rmt-getting-started.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1f477860738ad0e5d4209a016f63ce3326915b5f476edbac01516fb1751a9b04
description: Get started with the Tableau Resource Monitoring Tool, including prerequisites.
products:
  - Tableau Advanced Management
---
[Saltar al contenido principal](#main-content)

# Introducción a Resource Monitoring Tool de Tableau

Este artículo le ayudará a ponerse en marcha con Resource Monitoring Tool de Tableau. Contiene enlaces a otros artículos sobre información que debe preparar antes de la instalación de Resource Monitoring Tool, así como enlaces para actualizar y otros recursos útiles.

En un esfuerzo por alinearnos con los valores de igualdad de nuestra empresa, hemos cambiado la terminología no inclusiva siempre que sea posible. Debido a que el cambio de términos en ciertos lugares puede causar un cambio radical, mantenemos la terminología existente. Por lo tanto, puede seguir viendo los términos en los comandos y opciones de la CLI, las carpetas de instalación y los archivos de configuración y otras instancias. Para obtener más información, consulte [Acerca de la ayuda de Tableau](https://help.tableau.com/current/tableau/es-es/about-tableau-help.htm).

## Antes de la instalación

### Compatibilidad de productos con Tableau Server

Resource Monitoring Tool se puede instalar para supervisar las versiones compatibles de Tableau Server.

En la siguiente tabla se muestra la compatibilidad de versiones entre Resource Monitoring Tool(RMT) y Tableau Server:

<table style="width: 90%; margin-left: 0; margin-right: auto;" class="simple-table"><colgroup><col><col><col></colgroup><thead><tr><th>Versión de RMT</th><th>Compatibilidad del SO</th><th><span class="mc-variable Variables.TabsProductServer variable">Tableau Server</span> Versión</th></tr></thead><tbody><tr><td>2026.2.x</td><td>Windows, Linux</td><td>2024.2.x, 2024.3.x, 2025.1.x, 2025.2.x, 2025.3.x, 2026.1.x, 2026.2.x</td></tr><tr><td>2026.1.x</td><td>Windows, Linux</td><td>2024.1.x, 2024.2.x, 2024.3.x, 2025.1.x, 2025.2.x, 2025.3.x, 2026.1.x</td></tr><tr><td>2025.3.x</td><td>Windows, Linux</td><td><p>2022.3.x, 2023.1.x, 2023.3.x, 2024.2.x, 2025.1.x, 2025.3.x</p></td></tr><tr><td>2025.1.x y 2025.2.x</td><td>Windows, Linux</td><td><p>2022.3.x, 2023.1.x, 2023.3.x, 2024.2.x y 2025.1.x</p></td></tr><tr><td>2024.2.x</td><td>Windows, Linux</td><td><p>2022.3.x, 2023.1.x, 2023.3.x y 2024.2.x</p></td></tr><tr><td>2023.3.x</td><td>Windows, Linux</td><td><p>2022.3.x, 2023.1.x, 2023.3.x</p></td></tr><tr><td>2023.1.x</td><td>Windows, Linux</td><td><p>2022.3.x y 2023.1.x</p></td></tr><tr><td>2022.3.x</td><td>Windows, Linux</td><td><p>2022.3.x</p></td></tr></tbody></table>

### Compatibilidad del agente y el servidor de Resource Monitoring Tool (servidor de RMT)

Generalmente, recomendamos que instale la misma versión del servidor de RMT y el agente para asegurarse de que sean compatibles. Si tiene agentes que utilizan versiones no compatibles con la versión del servidor de RMT, se registra un incidente crítico. Para obtener más información, consulte [Incidencias con agentes](https://help.tableau.com/current/server/es-es/rmt-incidents-agents-unlicensed.htm).

### Conceptos y términos

Familiarícese con los conceptos y términos utilizados en los temas de Resource Monitoring Tool. Para obtener más información, consulte [Conceptos](https://help.tableau.com/current/server/es-es/rmt-concepts.htm).

### Arquitectura de instalación

Resource Monitoring Tool tiene dos componentes principales: el servidor de Resource Monitoring Tool (servidor de RMT) y el agente. El servidor de RMT debe instalarse en su propio equipo y el agente se instala en cada nodo del clúster de Tableau Server. Para obtener más información acerca de la arquitectura de instalación, consulte [Instalar Resource Monitoring Tool de Tableau](https://help.tableau.com/current/server/es-es/rmt-admin-installation.htm).

Una vista de alto nivel de la configuración Resource Monitoring Tool. Este diagrama muestra un clúster de Tableau Server de tres nodos.

![Diagrama que ilustra las relaciones entre un servidor principal y los clústeres de servidores de Tableau tanto para producción como para desarrollo/prueba.](/tableau/current/es-es/server/es-es/Img/rmt-setup-architecture.png)

### Requisitos de hardware mínimos y recomendaciones para Resource Monitoring Tool

Resource Monitoring Tool gestiona todo el procesamiento, la agregación, el almacenamiento y la interfaz web de los datos de supervisión recabados de su instalación de Tableau Server. En el caso de los entornos de producción, el equipo en el que instale Resource Monitoring Tool debe cumplir o superar las recomendaciones mínimas de hardware. Para obtener más información, consulte [Requisitos de hardware mínimos y recomendaciones para Resource Monitoring Tool de Tableau](https://help.tableau.com/current/server/es-es/rmt-min-hardware-req.htm).

### Lista de comprobación previa a la instalación para Resource Monitoring Tool

Antes de instalar Resource Monitoring Tool, revise estos puntos y complete los pasos necesarios: [Lista de comprobación previa a la instalación - Resource Monitoring Tool de Tableau](https://help.tableau.com/current/server/es-es/rmt-install-checklist.htm)

## Actualización de Resource Monitoring Tool

Para obtener instrucciones sobre cómo actualizar Resource Monitoring Tool, consulte [Actualización de Resource Monitoring Tool](https://help.tableau.com/current/server/es-es/rmt-admin-upgrade.htm).

## Solución de problemas

No deje de consultar nuestra sección de [Solucionar problemas de Resource Monitoring Tool de Tableau](https://help.tableau.com/current/server/es-es/rmt-faq.htm) para obtener respuestas a cuestiones habituales antes de contactar con el servicio de soporte.

## Otros artículos de esta sección