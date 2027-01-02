---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6fbe5162444d5d4d16f1832c6599bf23dac0dece4124f4387e593e6375f41eb6
title: Conceptos
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server-linux/rmt-concepts.md
canonical_url: https://help.tableau.com/current/server-linux/es-es/rmt-concepts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ffebb370862959faf0f63a78c5a76465bf6e4635b72e16fa03696532f6398c6f
description: Understand core Resource Monitoring Tool concepts and terminology.
products:
  - Tableau Advanced Management
---
[Saltar al contenido principal](#main-content)

# Conceptos

En este documento se explican brevemente algunos de los conceptos básicos de Resource Monitoring Tool de Tableau y se definen términos que verá con frecuencia.

En un esfuerzo por alinearnos con los valores de igualdad de nuestra empresa, hemos cambiado la terminología no inclusiva siempre que sea posible. Sin embargo, puede seguir viendo los términos en los comandos y opciones de la CLI y en otras instancias. Para obtener más información, consulte [Acerca de la ayuda de Tableau](https://help.tableau.com/current/tableau/es-es/about-tableau-help.htm).

## Agente

El agente de Resource Monitoring Tool se ejecuta como servicio en segundo plano en todos los servidores de Tableau. Debe estar instalado en todos los nodos de una instalación de Tableau Server que quiera supervisar.

El agente es un proceso ligero que supervisa la actividad de Tableau y el rendimiento general del servidor en el que está instalado. Informa de estos detalles al servidor de Resource Monitoring Tool.

## Servidor de Resource Monitoring Tool (servidor de RMT)

El servidor de Resource Monitoring Tool aloja la aplicación web con la que los usuarios interactúan. También realiza gran parte del proceso en segundo plano para cotejar y supervisar los datos de los agentes. Usaremos el término **Servidor de RMT** para referirnos a este componente.

## Entorno

_Entorno_ es el término utilizado para referirse a una instalación de un único nodo de Tableau Server, o a un clúster de Tableau Server. En la interfaz web del servidor de RMT, cada nodo de Tableau Server se denomina **Servidor**.

Resource Monitoring Tool puede supervisar múltiples instalaciones de Tableau Server. Por ejemplo, puede tener Tableau Server diferentes para producción y para fases de preparación. En Resource Monitoring Tool puede crear dos entornos _(Producción_ y _Preparación_) y supervisar ambos clústeres de Tableau Server.

## Estado del entorno

El _estado del entorno_ indica el estado del entorno Tableau actual. El estado depende del número y tipo de incidencias, y del estado de los distintos procesos de Tableau. Las siguientes secciones describen lo que significa cada estado en estos términos.

#### OK

![Icono de éxito.](/tableau/current/es-es/server-linux/es-es/Img/rmt-env-status-ok.png)

Hoy no se han producido advertencias ni incidencias críticas, y actualmente no hay ningún proceso fallido.

#### Advertencia

![Icono de advertencia.](/tableau/current/es-es/server-linux/es-es/Img/rmt-env-status-warning.png)

El entorno se encuentra en estado de **Advertencia** cuando se cumple alguna de las siguientes condiciones:

- Al menos una incidencia de advertencia ha ocurrido hoy
- Un proceso **carece de licencia**.
- Un proceso está **sin conexión**.

#### Crítico

![Icono No.](/tableau/current/es-es/server-linux/es-es/Img/rmt-env-status-critical.png)

El entorno se encuentra en estado **Crítico** cuando se cumple alguna de las siguientes condiciones:

- Al menos una incidencia crítica ha ocurrido hoy
- La puerta de enlace principal está **sin conexión**.
- Todas las instancias de un proceso **carecen de licencia**.
- Todas las instancias de un proceso están **sin conexión**.

## Servidor

_Servidor_ es el término utilizado para referirse a cada uno de los nodos en la instalación de Tableau Server. Cada equipo en el que se instala el agente de Resource Monitoring Tool se considera un _servidor_.