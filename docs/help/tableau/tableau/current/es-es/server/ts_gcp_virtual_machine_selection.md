---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 68ca2f8cf15ec4652124abc3b4f39ecdc7e172d3fce052d6769b281980c4be0f
title: Seleccionar un tipo y tamaño de máquina virtual de Google Compute Engine
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server/ts_gcp_virtual_machine_selection.md
canonical_url: https://help.tableau.com/current/server/es-es/ts_gcp_virtual_machine_selection.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 852e1d8a672bbd5edc4df9084bc4d748bf26c2a7a38c341aad9aea400029a329
description: Se siguen admitiendo implementaciones en nubes públicas, pero el contenido para implementaciones de nubes públicas de terceros ya no se actualiza
---
[Saltar al contenido principal](#main-content)

# Seleccionar un tipo y tamaño de máquina virtual de Google Compute Engine

## Este es contenido archivado

Se siguen admitiendo implementaciones en nubes públicas, pero el contenido para implementaciones de nubes públicas de terceros ya no se actualiza.

Para obtener el contenido de implementación más reciente de Tableau Server, consulte la sección [Implementación](https://help.tableau.com/current/server/es-es/install.htm) de la ayuda de Tableau Server.

Para aquellos clientes que tengan acceso, recomendamos Tableau Cloud. Para obtener más detalles, consulte:

- [Guía de migración manual de Tableau Cloud](https://help.tableau.com/current/guides/migration/es-es/emg_intro.htm)
- [Prueba de Tableau Cloud para administradores](https://help.tableau.com/current/server-linux/es-es/install.htm)
- [Tableau Cloud: Primeros pasos para administradores](https://www.tableau.com/es-es/learn/get-started/online-admin)

## Introducción

Google Cloud Platform ofrece numerosos tipos de máquinas virtuales (MV) de Google Compute Engine (GCE) en diversos tamaños. La elección de la máquina virtual adecuada para su carga de trabajo es un factor importante para lograr una correcta implementación de Tableau Server. Puede elegir entre una amplia gama de tipos de máquinas virtuales. Para ver una lista completa de todos los tamaños y los tipos de máquinas virtuales disponibles, consulte la página [Machine Types](https://cloud.google.com/compute/docs/machine-types) (Tipos de máquinas) en el sitio web de Google.

Es importante seleccionar una máquina virtual que pueda ejecutar Tableau Server. La máquina virtual debe cumplir las directrices de hardware de Tableau Server (un mínimo de 8 núcleos y 128 GB de RAM).

Una instancia de Tableau Server de 64 bits requiere, como mínimo, una CPU de 4 núcleos (el equivalente a 8 microprocesadores virtuales de Google Compute Engine) y 64 GB de memoria RAM. Sin embargo, se recomienda encarecidamente un total de 8 núcleos de CPU (16 microprocesadores virtuales de Google Compute Engine) y 128 GB de memoria RAM para una única máquina virtual de Google Compute Engine de producción.

El sistema operativo Windows reconocerá estos 16 microprocesadores virtuales como ocho núcleos, así que no habrá ningún impacto negativo en la licencia.

## Tipos y tamaños de máquinas virtuales típicos para los entornos de desarrollo, prueba y producción

- n2-standard-16

## Especificaciones recomendadas para una instancia de producción única

<table style="max-width: 100%;" class="simple-table"><colgroup><col><col><col class="TableStyle-Basic-Border-Column-Column1" style="width: 20%;"><col class="TableStyle-Basic-Border-Column-Column1" style="width: 65%;"><col class="TableStyle-Basic-Border-Column-Column1" style="width: 15%;"></colgroup><tbody><tr><th>Componente/recurso</th><th colspan="10">Google Cloud Platform</th></tr><tr><td><p>CPU</p></td><td colspan="10"><p>Más de 16 microprocesadores virtuales</p></td></tr><tr><td><p>Sistema operativo</p></td><td colspan="10"> <div><table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><thead><tr class="TableStyle-Basic-Border-Head-Header1"><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">&nbsp;</th><th class="TableStyle-Basic-Border-HeadE-Column1-Header1" style="text-align: center;">2021.3.0 - 2023.3.0</th><th class="TableStyle-Basic-Border-HeadD-Column1-Header1" style="text-align: center;">2023.3.1 - 2026.2.x</th></tr></thead><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Windows Server 2016</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;"><img src="https://help.tableau.com/current/server/es-es/Img/greencheckmark.png" alt=""></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="text-align: center;"><img src="https://help.tableau.com/current/server/es-es/Img/greencheckmark.png" alt=""></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Windows Server 2019 (x64)</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;"><img src="https://help.tableau.com/current/server/es-es/Img/greencheckmark.png" alt=""></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="text-align: center;"><img src="https://help.tableau.com/current/server/es-es/Img/greencheckmark.png" alt=""></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Windows Server 2022</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1" style="text-align: center;"><strong>Nota:</strong>&nbsp;Windows Server 2022 <em>no </em>es compatible con versiones anteriores a la 2023.3.1. A partir de abril de 2023, los instaladores de todas las versiones de Tableau Server en Windows anteriores a la 2023.3.1 bloquearán la instalación en Windows 2022.</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1" style="text-align: center;"><img src="https://help.tableau.com/current/server/es-es/Img/greencheckmark.png" alt=""></td></tr></tbody></table></div></td></tr><tr><td><p>Memoria</p></td><td colspan="10"><p>Más de 128&nbsp;GB de RAM (4&nbsp;GB de RAM por microprocesador virtual)</p></td></tr><tr><td><p>Almacenamiento</p></td><td colspan="10"><p>Dos volúmenes:</p><p>Volumen de 30-50&nbsp;GiB para el sistema operativo</p><p>Volumen de 100&nbsp;GiB o más para Tableau Server</p></td></tr><tr><td><p>Tipo de almacenamiento</p></td><td colspan="10"><p>Disco persistente SSD, 200&nbsp;GB++</p><p>Para obtener más información sobre los discos persistentes SSD, consulte <a href="https://cloud.google.com/compute/docs/disks/">Storage Options</a> (Opciones de almacenamiento) en el sitio web de Google Cloud Platform.</p></td></tr><tr><td><p>Latencia del disco</p></td><td colspan="10"><p>Menor o igual a 20&nbsp;ms, calculado según el Contador de rendimiento <b>Promedio de segundos de disco/transferencia</b> en Windows.</p></td></tr></tbody></table>