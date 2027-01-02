---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0f6ce61f0fc90e46050bff1a92982b5e9187989442fad54d500cd93b0bd9ec3c
title: Mantenimiento de Tableau
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/blueprint/bp_maintenance.md
canonical_url: https://help.tableau.com/current/blueprint/es-es/bp_maintenance.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f12767d88d790fd0215aa87a92e1e22b880466f985642bbb67b44e659e1bd41c
description: Blueprint overview of regular maintenance activities that keep a Tableau deployment running smoothly.
---
[Saltar al contenido principal](#main-content)

# Mantenimiento de Tableau

> [!TIP]
> 
> Este contenido es parte de Tableau Blueprint, un marco de madurez que le permite ampliar y mejorar la forma en que su organización utiliza los datos para generar impacto. Para comenzar su recorrido, complete nuestra [evaluación](https://www.tableau.com/es-es/learn/webinars/tableaus-blueprint-self-assessment).

A medida que aumente el uso del análisis en la organización, Tableau se convertirá en una herramienta clave para la toma de decisiones basadas en los datos. Si realiza las tareas de mantenimiento con regularidad, podrá garantizar el correcto funcionamiento de la implementación de Tableau. La supervisión de los datos es el factor que impulsará muchas de las decisiones de mantenimiento.

Podrá llevar a cabo los procesos de administración de cambios a fin de respaldar el aumento en el uso del análisis. Estos incluyen la optimización del rendimiento, las pruebas de carga y el planeamiento de la capacidad para Tableau Server. Tanto para Tableau Server como para Tableau Cloud, las actualizaciones se deben planear y ejecutar en combinación con los planes de comunicaciones, educación y soporte para implementar una nueva versión de Tableau.

## Tableau Server

Los administradores de Tableau Server deberán verificar el estado del servidor, analizar y supervisar la actividad del servidor, administrar las tareas programadas y realizar otras actividades de mantenimiento. En la tabla que se incluye a continuación, se enumeran las tareas de mantenimiento de Tableau Server:

<table class="table--plain"><thead><tr><th><p>Tarea</p></th><th><p>Descripción</p></th><th><p>Con</p></th><th><p>Frecuencia</p></th></tr></thead><tbody><tr><td><p>Sincronización con Active Directory</p></td><td><p>Sincroniza los grupos de Active Directory.</p></td><td><p>Configuración de Tableau Server</p></td><td><p>Diaria</p></td></tr><tr><td><p>Copia de seguridad del entorno de producción</p></td><td><p>Crea una copia del contenido y la configuración en una ubicación fuera del clúster de Tableau Server y se conserva durante siete días.</p></td><td><p>CLI de TSM</p></td><td><p>Diaria</p></td></tr><tr><td><p>Restauración del contenido de producción al entorno de prueba</p></td><td><p>Pone el entorno de prueba en el estado actual del entorno de producción.</p></td><td><p>CLI de TSM</p></td><td><p>Antes de realizar pruebas de carga o una actualización o participar en un programa beta</p></td></tr><tr><td><p>Mantenimiento de bases de datos/</p><p>limpieza del archivo de registro</p></td><td><p>Quita y archiva los archivos de registro de Tableau Server, los archivos temporales y las filas a partir de la tabla http_requests en la base de datos PostgreSQL de Tableau Server.</p></td><td><p>CLI de TSM</p></td><td><p>Mensual</p><p>&nbsp;</p></td></tr><tr><td><p>Prueba de carga/<br>Planeamiento de la capacidad</p></td><td><p>Permite comprender la capacidad de Tableau Server con relación al entorno, los datos, la carga de trabajo y el perfil de uso.</p></td><td><p>TabJolt (solo Windows)</p></td><td><p>Trimestral</p></td></tr><tr><td><p>Administración de recursos</p></td><td><p>Archiva el contenido obsoleto al que no se haya accedido en 180 días.</p></td><td><p>Vista de administración</p></td><td><p>Entre dos y cuatro veces cada año, antes de las actualizaciones</p></td></tr><tr><td><p>Actualizaciones</p></td><td><p>Proceso para evaluar nuevos lanzamientos y planear/ejecutar la actualización.</p></td><td><p>CLI de TSM</p></td><td><p>Frecuencia acordada entre los patrocinadores y el equipo del proyecto</p></td></tr></tbody></table>

## Tableau Cloud

Uno de los beneficios de Tableau Cloud es que lo mantiene Tableau, dado que es una plataforma de análisis SaaS. Como resultado, se necesitan tareas de mantenimiento mínimas:

<table class="table--plain"><colgroup><col style="width: 135px;"><col style="width: 460px;"><col style="width: 83px;"><col></colgroup><thead><tr><th><p>Tarea</p></th><th><p>Descripción</p></th><th><p>Con</p></th><th><p>Frecuencia</p></th></tr></thead><tbody><tr><td><p>Administración de contenido obsoleto</p></td><td><p>Archiva el contenido obsoleto al que no se haya accedido en 180 días.</p></td><td><p>Vista de administración</p></td><td><p>Entre dos y cuatro veces cada año</p></td></tr><tr><td><p>Actualizaciones de clientes</p></td><td><p>Proceso para evaluar nuevos lanzamientos y planear/ejecutar la actualización del cliente</p></td><td><p>Pruebas de clientes</p></td><td><p>Según el programa de lanzamientos</p></td></tr></tbody></table>

## Otros artículos de esta sección