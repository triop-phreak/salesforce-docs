---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 374913d491b03a97560e502bc285aeba8d95ed74e82441a9400016333d5b2ede
title: Seleccionar un tipo y tamaño de máquina virtual de Microsoft Azure
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server/ts_azure_virtual_machine_selection.md
canonical_url: https://help.tableau.com/current/server/es-es/ts_azure_virtual_machine_selection.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3bde49dca7c2d74981b4c8b01200f83e148bc3c3038ae00058847bd50f1e5d8c
description: Se siguen admitiendo implementaciones en nubes públicas, pero el contenido para implementaciones de nubes públicas de terceros ya no se actualiza
---
[Saltar al contenido principal](#main-content)

# Seleccionar un tipo y tamaño de máquina virtual de Microsoft Azure

## Este es contenido archivado

Se siguen admitiendo implementaciones en nubes públicas, pero el contenido para implementaciones de nubes públicas de terceros ya no se actualiza.

Para obtener el contenido de implementación más reciente de Tableau Server, consulte la sección [Implementación](https://help.tableau.com/current/server/es-es/install.htm) de la ayuda de Tableau Server.

Para aquellos clientes que tengan acceso, recomendamos Tableau Cloud. Para obtener más detalles, consulte:

- [Guía de migración manual de Tableau Cloud](https://help.tableau.com/current/guides/migration/es-es/emg_intro.htm)
- [Prueba de Tableau Cloud para administradores](https://help.tableau.com/current/server-linux/es-es/install.htm)
- [Tableau Cloud: Primeros pasos para administradores](https://www.tableau.com/es-es/learn/get-started/online-admin)

## Introducción

Microsoft Azure ofrece muchos tipos de imágenes de máquinas virtuales en varios tamaños. La elección de la imagen de la máquina virtual adecuada para su carga de trabajo es un factor importante para lograr una correcta implementación de Tableau Server. Puede elegir entre una amplia gama de imágenes de máquinas virtuales de Microsoft Azure. Para ver una lista completa de todos los tipos y tamaños de imagen de máquina virtual, consulte [Series de máquinas virtuales](https://azure.microsoft.com/en-us/pricing/details/virtual-machines/series/) en el sitio web de Microsoft Azure.

Es importante seleccionar una imagen que Tableau Server pueda ejecutar. La imagen de la máquina virtual debe cumplir las [pautas de hardware](http://www.tableau.com/es-es/products/techspecs#server) de Tableau Server (al menos 8 núcleos y 128 GB de RAM). Recomendamos que elija una instancia compatible con el [almacenamiento premium](https://docs.microsoft.com/en-us/azure/storage/common/storage-premium-storage) de Azure.

Un Tableau Server de 64 bits requiere, como mínimo, una CPU de 4 núcleos (el equivalente a 8 microprocesadores virtuales de Azure) y 64 GB de memoria RAM. Sin embargo, se recomienda encarecidamente un total de 8 núcleos de CPU (16 microprocesadores virtuales de Azure) y 128 GB de memoria RAM para una única máquina virtual de producción de Microsoft Azure.

## Tipos y tamaños de máquinas virtuales típicos para los entornos de desarrollo, prueba y producción

- Serie D: D13, D14, D16
- Serie DS: DS13, DS14

**Nota:** Recomendamos que use la serie de máquinas virtuales DS con almacenamiento Premium, que resulta más efectiva para bases de datos y otras aplicaciones de alto rendimiento. Típicamente, las instancias D16s\_v3 o DS13\_V2 son una buena elección. Para fines de prueba y validación de concepto, es posible encontrar una máquina virtual solo con cuatro núcleos aceptables (como la DS13\_V2).

Use dos o tres discos con la configuración RAID 0 para obtener suficientes operaciones de entrada/salida por segundo (IOPS) en un solo volumen para proporcionar un alto rendimiento del disco. Dos discos seleccionados como un único volumen proporcionan un rendimiento suficientemente bueno para un nodo adicional que no aloje el repositorio. Si Tableau Server se está ejecutando solo en un equipo, use tres discos seccionados como un único volumen (RAID 0) para mejorar el rendimiento del disco, ya que se producirán más operaciones del disco en ese equipo.

## Especificaciones recomendadas para una instancia de producción única

<table style="max-width: 100%;" class="simple-table"><colgroup><col><col><col class="TableStyle-Basic-Border-Column-Column1" style="width: 20%;"><col class="TableStyle-Basic-Border-Column-Column1" style="width: 65%;"><col class="TableStyle-Basic-Border-Column-Column1" style="width: 15%;"></colgroup><tbody><tr><th>Componente/recurso</th><th colspan="10">Microsoft Azure</th></tr><tr><td><p>CPU</p></td><td colspan="10"><p>16 núcleos de vCPU</p></td></tr><tr><td><p>Sistema operativo</p></td><td colspan="10"> <div><table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><thead><tr class="TableStyle-Basic-Border-Head-Header1"><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">&nbsp;</th><th class="TableStyle-Basic-Border-HeadE-Column1-Header1" style="text-align: center;">2021.3.0 - 2023.3.0</th><th class="TableStyle-Basic-Border-HeadD-Column1-Header1" style="text-align: center;">2023.3.1 - 2026.2.x</th></tr></thead><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Windows Server 2016</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;"><img src="https://help.tableau.com/current/server/es-es/Img/greencheckmark.png" alt=""></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="text-align: center;"><img src="https://help.tableau.com/current/server/es-es/Img/greencheckmark.png" alt=""></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Windows Server 2019 (x64)</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;"><img src="https://help.tableau.com/current/server/es-es/Img/greencheckmark.png" alt=""></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="text-align: center;"><img src="https://help.tableau.com/current/server/es-es/Img/greencheckmark.png" alt=""></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Windows Server 2022</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1" style="text-align: center;"><strong>Nota:</strong>&nbsp;Windows Server 2022 <em>no </em>es compatible con versiones anteriores a la 2023.3.1. A partir de abril de 2023, los instaladores de todas las versiones de Tableau Server en Windows anteriores a la 2023.3.1 bloquearán la instalación en Windows 2022.</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1" style="text-align: center;"><img src="https://help.tableau.com/current/server/es-es/Img/greencheckmark.png" alt=""></td></tr></tbody></table></div></td></tr><tr><td><p>Memoria</p></td><td colspan="10"><p>Más de 128&nbsp;GB de RAM (4&nbsp;GB de RAM por microprocesador virtual)</p></td></tr><tr><td><p>Almacenamiento</p></td><td colspan="10"><p>Dos volúmenes:</p><p>Volumen de 30-50&nbsp;GiB para el sistema operativo</p><p>Volumen de 100&nbsp;GiB o más para Tableau Server</p></td></tr><tr><td><p>Tipo de almacenamiento</p></td><td colspan="10"><p>Almacenamiento premium P20 (512 GB) ++</p><p>Para obtener más información, consulte <a href="https://docs.microsoft.com/en-us/azure/storage/common/storage-premium-storage" target="_blank">Almacenamiento premium de alto rendimiento y discos administrados por máquinas virtuales</a> en el sitio web de Microsoft Azure.</p></td></tr><tr><td><p>Latencia del disco</p></td><td colspan="10"><p>Menor o igual a 20&nbsp;ms, calculado según el Contador de rendimiento <b>Promedio de segundos de disco/transferencia</b> en Windows.</p></td></tr></tbody></table>