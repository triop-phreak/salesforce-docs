---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d03619f376f8428730c09e76a6c8a1ae1b6421a6737f4921b3455a1e5fbe65e7
title: Seleccionar un tipo y tamaño de instancia de AWS
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server/ts_aws_virtual_machine_selection.md
canonical_url: https://help.tableau.com/current/server/es-es/ts_aws_virtual_machine_selection.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 284093840588e3dc5ff45cb3f19489737e75618556f28c0615f5e5035844471c
description: Se siguen admitiendo implementaciones en nubes públicas, pero el contenido para implementaciones de nubes públicas de terceros ya no se actualiza
---
[Saltar al contenido principal](#main-content)

# Seleccionar un tipo y tamaño de instancia de AWS

## Este es contenido archivado

Se siguen admitiendo implementaciones en nubes públicas, pero el contenido para implementaciones de nubes públicas de terceros ya no se actualiza.

Para obtener el contenido de implementación más reciente de Tableau Server, consulte la sección [Implementación](https://help.tableau.com/current/server/es-es/install.htm) de la ayuda de Tableau Server.

Para aquellos clientes que tengan acceso, recomendamos Tableau Cloud. Para obtener más detalles, consulte:

- [Guía de migración manual de Tableau Cloud](https://help.tableau.com/current/guides/migration/es-es/emg_intro.htm)
- [Prueba de Tableau Cloud para administradores](https://help.tableau.com/current/server-linux/es-es/install.htm)
- [Tableau Cloud: Primeros pasos para administradores](https://www.tableau.com/es-es/learn/get-started/online-admin)

## Introducción

La elección de la instancia adecuada para su carga de trabajo es un factor importante para lograr una correcta implementación de Tableau Server. Puede elegir entre una amplia gama de tipos de instancias de Amazon EC2. Para ver una lista completa de todos los tamaños y los tipos de instancias disponibles, consulte [Tipos de instancias de Amazon EC2](https://aws.amazon.com/ec2/instance-types/) en el sitio web de AWS.

Tableau Server de 64 bits requiere, como mínimo, una CPU de 4 núcleos (el equivalente a 8 microprocesadores virtuales de AWS) y 64 GB de memoria RAM. Sin embargo, se recomienda encarecidamente un total de 8 núcleos de CPU (16 microprocesadores virtuales de AWS) y 128 GB de memoria RAM para una única instancia Amazon EC2 de producción.

Un microprocesador virtual de AWS es un hiperproceso único compuesto por un núcleo Intel Xeon de dos subprocesos para instancias M5, M4, C5, C4 y R4. Una forma sencilla de pensar en ello es que un microprocesador virtual de AWS equivale a la mitad de un núcleo físico. Por lo tanto, al elegir un tamaño de instancia de Amazon EC2, debe doblar el número de núcleos que ha comprado o que va a utilizar en la implementación. Ejemplo: ha comprado una licencia de ocho núcleos para Tableau Server (o la necesita para dar soporte a suficientes usuarios activos donde se garanticen ocho núcleos). Debe elegir un tipo de instancia de Amazon EC2 con 16 microprocesadores virtuales. Para obtener más información acerca de cuántos vCPU equivalen a un núcleo físico, consulte [Núcleos físicos de Amazon EC2 y tipo de instancia de base de datos de RDS](https://aws.amazon.com/es/ec2/physicalcores//) en el sitio web de AWS.

El sistema operativo Windows reconocerá estos 16 microprocesadores virtuales como ocho núcleos, así que no habrá ningún impacto negativo en la licencia.

## Tipos y los tamaños de instancia típicos para los entornos de desarrollo, prueba y producción

- C5.4xlarge (adecuado solo para entornos de desarrollo)
- m5.4xlarge (adecuado solo para entornos de desarrollo o prueba)
- r5.4xlarge (adecuado para entornos de desarrollo, prueba o producción)

**Nota:** La instalación de Tableau Server en instancias de Amazon EC2 T2 no se admite.

Para ver una comparación del rendimiento de los distintos tipos de instancia Amazon EC2 que se han probado con Tableau Server, consulte [Tableau at the Speed of EC2](https://www.tableau.com/es-es/learn/whitepapers/tableau-speed-of-aws-ec2) (Tableau a la velocidad de EC2).

### Especificaciones recomendadas para una instancia de producción única

<table style="max-width: 100%;" class="simple-table"><colgroup><col><col><col class="TableStyle-Basic-Border-Column-Column1" style="width: 20%;"><col class="TableStyle-Basic-Border-Column-Column1" style="width: 65%;"><col class="TableStyle-Basic-Border-Column-Column1" style="width: 15%;"></colgroup><tbody><tr><th>Componente/recurso</th><th colspan="10">Amazon Web Services</th></tr><tr><td><p>CPU</p></td><td colspan="10"><p>Más de 16 microprocesadores virtuales</p></td></tr><tr><td><p>Sistema operativo</p></td><td colspan="10"> <div><table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><thead><tr class="TableStyle-Basic-Border-Head-Header1"><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">&nbsp;</th><th class="TableStyle-Basic-Border-HeadE-Column1-Header1" style="text-align: center;">2021.3.0 - 2023.3.0</th><th class="TableStyle-Basic-Border-HeadD-Column1-Header1" style="text-align: center;">2023.3.1 - 2026.2.x</th></tr></thead><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Windows Server 2016</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;"><img src="https://help.tableau.com/current/server/es-es/Img/greencheckmark.png" alt=""></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="text-align: center;"><img src="https://help.tableau.com/current/server/es-es/Img/greencheckmark.png" alt=""></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Windows Server 2019 (x64)</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;"><img src="https://help.tableau.com/current/server/es-es/Img/greencheckmark.png" alt=""></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="text-align: center;"><img src="https://help.tableau.com/current/server/es-es/Img/greencheckmark.png" alt=""></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Windows Server 2022</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1" style="text-align: center;"><strong>Nota:</strong>&nbsp;Windows Server 2022 <em>no </em>es compatible con versiones anteriores a la 2023.3.1. A partir de abril de 2023, los instaladores de todas las versiones de Tableau Server en Windows anteriores a la 2023.3.1 bloquearán la instalación en Windows 2022.</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1" style="text-align: center;"><img src="https://help.tableau.com/current/server/es-es/Img/greencheckmark.png" alt=""></td></tr></tbody></table></div></td></tr><tr><td><p>Memoria</p></td><td colspan="10"><p>Más de 128&nbsp;GB de RAM (4&nbsp;GB de RAM por microprocesador virtual)</p></td></tr><tr><td><p>Almacenamiento</p></td><td colspan="10"><p>Dos volúmenes:</p><p>Volumen de 30-50&nbsp;GiB para el sistema operativo</p><p>Volumen de 100&nbsp;GiB o más para Tableau Server</p></td></tr><tr><td><p>Tipo de almacenamiento</p></td><td colspan="10"><p>EBS recomendado (SSD [gp2] o IOPS aprovisionada)</p></td></tr><tr><td><p>Latencia del disco</p></td><td colspan="10"><p>Menor o igual a 20&nbsp;ms, calculado según el Contador de rendimiento <b>Promedio de </b>Contador de rendimiento de <b>segundos de disco/transferencia</b> en Windows.</p></td></tr></tbody></table>