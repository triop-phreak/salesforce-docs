---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: de1582fbaf42b5459f8dfe69b70fa1da886522d844e706bd1cc39b70e1e55d79
title: Instalar el agente usando la interfaz web
collection: tableau
version: next
locale: es-es
portal_url: https://docs.salesforce.com/tableau/next/es-es/server-linux/rmt-admin-agent-install.md
canonical_url: https://help.tableau.com/v0.0/server-linux/es-es/rmt-admin-agent-install.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 75e0f639a5b121e816d93e090053ddcc969e2e958a7081ea73d967e557f74e68
description: Install the Resource Monitoring Tool Agent using the web interface.
products:
  - Tableau Advanced Management
---
[Saltar al contenido principal](#main-content)

# Instalar el agente usando la interfaz web

El agente es un proceso ligero que consume un mínimo de recursos del servidor y envía datos al servidor Resource Monitoring Tool (servidor de RMT). Instale el agente de Resource Monitoring Tool en cada uno de los nodos de Tableau Server. Para instalar y registrar un agente, descargue el archivo de configuración de arranque del agente y guárdelo en una ubicación accesible desde los nodos agente de Resource Monitoring Tool.

Actualmente, la instalación a través de la interfaz web solo se admite para instalaciones de Windows. Si desea instalar en Linux, consulte [Instalar el agente usando la línea de comandos](https://help.tableau.com/v0.0/server-linux/es-es/rmt-admin-agent-install-cli.htm).

**Nota**: A partir de la versión 2026.3.4, una actualización del instalador de Windows ha cambiado ligeramente el flujo de trabajo de instalación.

## Antes de instalar

- Descargue el archivo de arranque. **Los archivos de arranque solo son válidos durante 24 horas después de la descarga. Deberá volver a generar el archivo de arranque si el que está utilizando tiene más de 24 horas.**
- El registro del agente deberá comunicarse tanto a través de un extremo https y RabbitMQ para completarse. Asegúrese de que ambos puertos 443 y 5672 estén abiertos para estas comunicaciones.

## Pasos para descargar el archivo de arranque del agente

Siga estos pasos si aún no ha descargado el archivo de arranque desde el servidor de RMT.

1. Desde la interfaz web (_https://<hostname>_) del servidor de RMT, desde el menú Admin, seleccione Environments.
2. El archivo de arranque se puede descargar directamente desde la pestaña de información general del entorno en la página de inicio.
    
    **Nota:** Si no ha creado un entorno como parte de la configuración del servidor de RMT, siga los pasos 12 a 15 descritos en el tema [Instalar el servidor de RMT usando la interfaz web](https://help.tableau.com/v0.0/server-linux/es-es/rmt-admin-master-install.htm).
3. Guarde el archivo de configuración de arranque en una ubicación accesible desde los nodos de Tableau Server donde va a instalar el agente Resource Monitoring Tool.

## Pasos para instalar el agente

Actualmente, la instalación a través de la interfaz web solo se admite para [instalaciones de Windows](https://help.tableau.com/current/server-linux/es-es/rmt-admin-agent-install.htm#steps-to-install-agent). Si desea instalar en Linux, consulte [Instalar el agente usando la línea de comandos](https://help.tableau.com/v0.0/server-linux/es-es/rmt-admin-agent-install-cli.htm).

## ¿Quién puede hacer esto?

Para instalar Resource Monitoring Tool, debe tener todo lo siguiente:

- Permisos de administrador en el equipo en el que está instalando Resource Monitoring Tool.
- Rol en el sitio Administrador de Tableau Server.

## Siguientes pasos

[Configuración del servidor Resource Monitoring Tool](https://help.tableau.com/v0.0/server-linux/es-es/rmt-config-configGui.htm#post-install-config)