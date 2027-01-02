---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8b5541a0cb67c45327542f8f1c92040d5b9dc73a7160d961863c0559d228ae79
title: Valores predeterminados de instalación de un nodo inicial
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server-linux/single_server_install_defaults.md
canonical_url: https://help.tableau.com/current/server-linux/es-es/single_server_install_defaults.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ad23ccce0ccffcc177db4128f14dfbfb3bf63a87f61a2d6daf5608538a5ad6cc
description: Understand the default process configuration for the initial Tableau Server node.
---
[Saltar al contenido principal](#main-content)

# Valores predeterminados de instalación de un nodo inicial

De forma predeterminada, el instalador de Tableau Server se basa en el hardware que detecta para configurar el número de instancias de proceso que ejecuta Tableau Server. La configuración predeterminada se aplica a las instalaciones de un solo servidor y al servidor inicial de las instalaciones distribuidas.

Puede calcular la configuración predeterminada en función de las siguientes reglas para cada proceso, donde el número de núcleos hace referencia al número de procesadores físicos:

| Nombre del proceso | Número de procesos |
| --- | --- |
| VizQL Server | Equivale al número de núcleos dividido entre cuatro, hasta un máximo de cuatro instancias de proceso. |
| Procesador en segundo plano | Establecido en dos, a no ser que el número de núcleos sea inferior a ocho. |
| Servidor de caché | Establecido en dos, a no ser que el número de núcleos sea inferior a ocho. |
| Servidor de datos | Establecido en dos, a no ser que el número de núcleos sea inferior a ocho. |

Para el resto de los tipos de proceso, el número de instancias de proceso se establece en uno, sea cual sea el hardware.

Este es un ejemplo de configuración predeterminada para un equipo con 16 núcleos:

| Nombre del proceso | Número de procesos |
| --- | --- |
| VizQL Server | 4 |
| Servidor de aplicaciones | 1 |
| Procesador en segundo plano | 2 |
| Servidor de caché | 2 |
| Servidor de datos | 2 |
| Almacén de archivos | 1 |
| Motor de datos | 1 |