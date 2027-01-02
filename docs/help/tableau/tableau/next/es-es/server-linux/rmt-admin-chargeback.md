---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: cfded016e7aad26d0980f67c3945ed776e257c2d9fb548b7b3dfb93ad36fc171
title: Informes de devoluciones de cargo
collection: tableau
version: next
locale: es-es
portal_url: https://docs.salesforce.com/tableau/next/es-es/server-linux/rmt-admin-chargeback.md
canonical_url: https://help.tableau.com/v0.0/server-linux/es-es/rmt-admin-chargeback.htm
source_site: help.tableau.com
content_type: documentation
content_hash: be08f09b8115bed12481ccfb2d67bef7dc880303e5731ddd56e21f1ce8fa67d6
description: Use chargeback reports to show Tableau usage per project or site in RMT.
products:
  - Tableau Advanced Management
---
[Saltar al contenido principal](#main-content)

# Informes de devoluciones de cargo

Los informes de devoluciones de cargo muestran el uso por proyecto o por sitio y están disponibles para los usuarios permitidos desde el menú _Admin_. El informe se genera como un libro de trabajo de Tableau utilizando una extracción generada, lo que permite modificar el informe o reutilizar la extracción.

La hoja de trabajo _Resumen de devoluciones de cargo_ muestra un desglose de varias métricas basadas en el sitio y/o el proyecto:

![Descripción general](/tableau/next/es-es/server-linux/es-es/Img/rmt-rpts-chgback_overview.png)

Descripción general

Los montos en dólares se pueden personalizar utilizando el campo de costo total y ajustando las ponderaciones de costo para cada métrica.

Al hacer clic en un proyecto o sitio, se accede a un informe detallado al estilo de una factura personalizada para ese proyecto o sitio:

![Detalle](/tableau/next/es-es/server-linux/es-es/Img/rmt-rpts-chgback_detail.png)

Detalle

## Seguridad

El acceso de los usuarios se controla a través del rol de servidor _Generar informes de devoluciones de cargo_.

## Generación de datos

Los datos para el informe de devoluciones de cargo se agregan en el nivel diario y el conjunto de datos incluye las siguientes métricas:

| Métrica | Descripción |
| --- | --- |
| Uso de archivos de extracción | Una vez al día se obtiene el tamaño, en kilobytes, de los archivos de extracción. Para el informe predeterminado, este valor simplemente se suma a lo largo del período de tiempo a efectos de relación/comparación entre proyectos/sitios. |
| Duración de las consultas de extracción | El tiempo, en milisegundos, de ejecución de las consultas realizadas a archivos de extracción, totalizado por día. |
| Duración de las tareas de actualización de extracción | El tiempo, en milisegundos, de ejecución de las tareas en segundo plano de actualización de extracción, totalizado por día. |
| Duración de consultas | El tiempo, en milisegundos, de ejecución de consultas, totalizado por día. Se incluyen tanto las consultas de extracción como las demás. |
| Duración de las solicitudes de vista | El tiempo, en milisegundos, de ejecución de las solicitudes de renderización de vistas, totalizado por día. Se incluye la duración de cualquier consulta de datos que bloqueara la renderización de la vista. |

### ¿Quién puede hacer esto?

Resource Monitoring Tool Administrador o un usuario de Resource Monitoring Tool con rol de **administración del servidor/entorno**.