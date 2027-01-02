---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a0deec1f9cb3e2a3b1818c7e45e8b9b5a55b4567b3bfb5dfc7ab015809ee53c2
title: Recomendaciones y requisitos de hardware mínimos para Tableau Server
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server/server_hardware_min.md
canonical_url: https://help.tableau.com/current/server/es-es/server_hardware_min.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 18220570fc11fe3fef230f081bbe63d58f72134059926521674c44ba0142ceab
description: Minimum hardware requirements and recommendations for Tableau Server.
---
[Saltar al contenido principal](#main-content)

# Recomendaciones y requisitos de hardware mínimos para Tableau Server

A continuación tiene unas recomendaciones y unos requisitos de hardware mínimos que atañen a todos los equipos en los que se usa Tableau Server, e incluyen el hardware físico y las máquinas virtuales (VM):

- Los **requisitos mínimos para instalación** hacen referencia al hardware que el equipo debe tener como mínimo para poder instalar Tableau Server. No recomendamos que intente ejecutar Tableau Server en servidores con estos valores, incluso si solo está probando. Dependiendo de las funciones para las que tenga licencia y esté utilizando, es posible que experimente un rendimiento deficiente y una experiencia poco realista. En ciertos casos, Tableau Server puede no iniciarse sin al menos 20 GB de memoria.
    
    Para la realización de prototipos y pruebas de concepto (PoC), le recomendamos que utilice Tableau Cloud. Esto le dará la oportunidad de experimentar Tableau Server en hardware del tamaño adecuado.
- Las **recomendaciones mínimas para producción** van más allá de los requisitos mínimos para instalación y representan la configuración de hardware mínima que debe usar para una instalación en la mayoría de nodos de producción. Si el equipo cumple los requisitos mínimos para instalación, pero no estas recomendaciones, el programa de configuración le mostrará una advertencia que no le impide continuar con la instalación. Para ciertos nodos dedicados a tareas y procesos específicos, como el procesador en segundo plano o Prep, es posible que pueda utilizar servidores que no cumplan con esta recomendación mínima.
    
    Las recomendaciones mínimas enumeradas aquí se ofrecen a modo de guía general. Sin embargo, las recomendaciones para su entorno pueden variar. Para obtener más información, consulte la sección [Recomendaciones de hardware](https://help.tableau.com/current/server/es-es/server_baseline_config.htm#hardware-recommendations) del tema [Configuraciones básicas recomendadas](https://help.tableau.com/current/server/es-es/server_baseline_config.htm).

Además, Tableau Server no se debe instalar en un equipo físico ni en una instancia de máquina virtual que también tengan en ejecución aplicaciones que usen muchos recursos como, por ejemplo, bases de datos o servidores de aplicación o en una instancia de máquina virtual que use recursos compartidos.

**Nota:** Si instala Tableau Server en un equipo que cumple los requisitos mínimos de hardware pero no tiene por lo menos 8 núcleos y 16 GB de memoria en el sistema, el número predeterminado de todos los procesos instalados se reduce en el diseño a una instancia para cada proceso. Para obtener más información sobre procesos, consulte [Límites de los procesos de servidor](https://help.tableau.com/current/server/es-es/distrib_process.htm).

¿Busca Tableau Server en Linux? Consulte [Recomendaciones y requisitos de hardware mínimos para Tableau Server](https://help.tableau.com/current/server-linux/es-es/server_hardware_min.htm "Abre el tema en una nueva pestaña del navegador")

## Requisitos mínimos de hardware para la instalación

Recomendamos encarecidamente que cualquier prueba de concepto (PoC) o creación de prototipos se realice con Tableau Cloud. Esto garantiza que se ejecutará en sistemas con los recursos adecuados.

El equipo en el que va a instalar o actualizar Tableau Server debe cumplir los requisitos de hardware mínimos para instalación. Si el programa de configuración determina que su equipo no cumple los requisitos siguientes, no podrá instalar Tableau Server. Cumplir con estos requisitos no le garantiza una buena experiencia al probar Tableau Server.

Para obtener más información sobre cómo hace el programa de configuración para determinar el hardware, consulte la sección [Determinar el hardware del equipo](#Determin).

**Requisitos mínimos de hardware**

Estos requisitos mínimos son para instalar Tableau Server. No asegurar pruebas o uso exitosos. Para obtener recomendaciones mínimas de producción, consulte [Recomendaciones mínimas de hardware para producción](#MinRecs).

<table class="table--plain"><colgroup><col style="width: 20%;"><col style="width: 8%;"><col style="width: 10%;"><col style="width: 6%;"></colgroup><thead><tr class="TableStyle-Basic-Border-Head-Header1"><th style="text-align: left;" class="TableStyle-Basic-Border-HeadE-Column1-Header1"><p><em>Procesador</em></p></th><th style="text-align: left;" class="TableStyle-Basic-Border-HeadE-Column1-Header1"><p><i>CPU</i></p></th><th style="text-align: left;" class="TableStyle-Basic-Border-HeadE-Column1-Header1"><p><i>RAM</i></p></th><th style="text-align: left;" class="TableStyle-Basic-Border-HeadE-Column1-Header1"><p><i>Espacio libre en disco</i></p></th></tr></thead><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td><ul><li>64 bits (x64 chipsets)</li><li>Debe admitir conjuntos de instrucciones SSE4.2 y POPCNT</li><li>Los procesadores basados en ARM no son compatibles</li></ul></td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><p>4 núcleos (8 vCPU)</p></td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><p>Versión 2022.3 y posteriores:</p><ul><li>64 GB: nodo inicial</li><li>16 GB: nodos adicionales</li></ul><p>Versión 2022.1 y anteriores:</p><ul><li>16 GB: todos los nodos</li></ul></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1"><p>15 GB</p></td></tr></tbody></table>

- El espacio libre en disco se calcula después de descomprimir el programa de instalación de Tableau Server. El programa de configuración utiliza aproximadamente 1 GB de espacio. Es posible que deba asignar más espacio en disco, lo que dependerá de varios factores, como si va a usar extracciones.
- El recuento de núcleos se basa en los núcleos "físicos". Los núcleos físicos pueden representar hardware real del servidor o núcleos de una máquina virtual (VM). La tecnología Hyper-Threading no se tiene en cuenta en el recuento de núcleos.

## Recomendaciones mínimas de hardware para producción

En los entornos de producción, los equipos en los que instale o actualice la versión de Tableau Server deben cumplir o superar las recomendaciones mínimas de hardware en la mayoría de casos. Estas recomendaciones son generales. Las necesidades reales del sistema para las instalaciones de Tableau Server pueden variar según un gran número de factores, como el número de usuarios y el número y el tamaño de las extracciones, así como las funcionalidades para las que tiene licencia. Si el programa de configuración determina que el equipo no cumple con las recomendaciones siguientes, recibirá una advertencia, pero podrá continuar con la instalación. Para obtener más información, consulte [Recomendaciones de hardware para instalaciones de producción](https://help.tableau.com/current/server/es-es/server_baseline_config.htm#Hardware).

<table class="table--plain"><colgroup><col><col style="width: 214px;"><col><col><col></colgroup><thead><tr class="TableStyle-Basic-Border-Head-Header1"><th style="text-align: left;" class="TableStyle-Basic-Border-HeadE-Column1-Header1"><p><i>Tipo de instalación</i></p></th><th style="text-align: left;" class="TableStyle-Basic-Border-HeadE-Column1-Header1"><p><i>Procesador</i></p></th><th style="text-align: left;" class="TableStyle-Basic-Border-HeadE-Column1-Header1"><p><i>CPU</i></p></th><th style="text-align: left;" class="TableStyle-Basic-Border-HeadE-Column1-Header1"><p><i>RAM</i></p></th><th style="text-align: left;" class="TableStyle-Basic-Border-HeadE-Column1-Header1"><p><i>Espacio libre en disco</i></p></th></tr></thead><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" rowspan="3"><p>Un solo nodo</p></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><ul><li>64 bits (chipsets x86_64)</li><li>Debe admitir conjuntos de instrucciones SSE4.2 y POPCNT</li><li>Los procesadores basados en ARM no son compatibles</li></ul></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>8&nbsp;núcleos (16 vCPU), 2.0&nbsp;GHz o más</p></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Versión 2022.3 y posteriores:</p><ul><li>128 GB</li></ul><p>Versión 2021.4.0 a versión 2022.1.x:</p><ul><li>64 GB</li></ul><p>Versión 2021.3.x y anteriores:</p><ul><li>32 GB</li></ul></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>50&nbsp;GB</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" colspan="4">Si va a agregar Tableau Prep Conductor a la instalación de Tableau Server, se recomienda agregar un segundo nodo y dedicarlo a ejecutar Tableau Server Prep Conductor. Este nodo debe tener un mínimo de 4&nbsp;núcleos (8&nbsp;vCPUs) y 16&nbsp;GB de RAM.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" colspan="4">Memoria de intercambio recomendada: Configuración del archivo de paginación predeterminada de Windows. </td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><p>Varios nodos e implementaciones corporativas</p></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1" colspan="4"><p colspan="4">Póngase en contacto con Tableau para recibir ayuda técnica.</p><p>Los nodos deben cumplir o superar las recomendaciones mínimas de hardware, excepto:</p><ul><li><p>Los nodos del Procesador en segundo plano dedicados que ejecutan hasta dos instancias del procesador en segundo plano, donde se pueden aceptar 4 núcleos.</p></li><li><p>El nodo dedicado a Tableau Prep Conductor: 4&nbsp;núcleos (8&nbsp;vCPUs) como mínimo y 16&nbsp;GB de RAM.</p></li><li><p>Nodo dedicado para puerta de enlace independiente: mínimo de 2 núcleos (4 vCPU), 8 GB de RAM y 100 GB de espacio libre en disco.</p></li></ul></td></tr></tbody></table>

**Importante:** El requisito de espacio en disco no se puede comprobar hasta que se inicie TSM.

- El espacio libre en disco se calcula después de descomprimir el programa de instalación de Tableau Server. El programa de configuración utiliza aproximadamente 1 GB de espacio. Es posible que deba asignar más espacio en disco, lo que dependerá de varios factores, como si va a usar extracciones.
- **Requisitos de espacio de almacenamiento conectado a la red para el Almacén de archivos externo:** si planea configurar [Tableau Server con un Almacén de archivos externo](https://help.tableau.com/current/server/es-es/server_external_filestore_storage.htm), deberá calcular la cantidad de espacio de almacenamiento que dedicará al almacenamiento conectado a la red.
    
    Estimación del tamaño de almacenamiento: debe tener en cuenta la cantidad de almacenamiento necesaria para publicar y actualizar extracciones. Además, también debe tener en cuenta el tamaño de la copia de seguridad del repositorio, a menos que elija específicamente la opción de realizar la copia de seguridad del repositorio por separado, como se describe en el tema [Opción 2: Realizar una copia de seguridad independiente del repositorio](https://help.tableau.com/current/server/es-es/server_external_filestore_storage_backup_restore.htm#backup-repository-separately).
    
    - Extracciones:
        - Tenga en cuenta el número de extracciones que se publicarán en Tableau Server y el tamaño de cada extracción. Averigüe sus requisitos publicando varias extracciones en Tableau Server y comprobando el espacio en disco utilizado. Puede usar esta cantidad de espacio en disco para estimar cuántas extracciones se publicarán en Tableau Server a lo largo del tiempo y cómo aumentará el tamaño de cada extracción existente.
        - Tenga en cuenta el espacio requerido por el directorio temporal durante una actualización de extracción. El directorio temporal, que es la ubicación donde se almacena una extracción durante una actualización, podría requerir hasta tres veces el tamaño del archivo final de la extracción.
    - Copia de seguridad del repositorio:
        - Para obtener una estimación de los datos del repositorio, compruebe el tamaño del directorio `<data directory>/pgsql/data/base`.
        - Para obtener el tamaño exacto de los datos del repositorio, abra el archivo de copia de seguridad y utilice el tamaño del archivo `workgroup.pg_dump`.
- El recuento de núcleos se basa en los núcleos "físicos". Los núcleos físicos pueden representar hardware real del servidor o núcleos de una máquina virtual (VM). La tecnología Hyper-Threading no se tiene en cuenta en el recuento de núcleos.
- La RAM que se muestra es el mínimo recomendado para la instalación de un solo nodo. La instalación puede funcionar mejor con más RAM, según la actividad, el número de usuarios y los trabajos en segundo plano, por ejemplo.

Para ver la lista completa de recomendaciones y los requisitos mínimos, consulte [Recomendaciones y requisitos de hardware mínimos para Tableau Server](#). Para conocer las especificaciones de hardware que Tableau usa internamente para probar la escalabilidad, consulte [Recomendaciones de hardware para instalaciones de producción](https://help.tableau.com/current/server/es-es/server_baseline_config.htm#Hardware).

Si desea obtener recomendaciones de hardware para Tableau Server en la nube, consulte lo siguiente:

- [Seleccionar un tipo y tamaño de instancia de AWS](https://help.tableau.com/current/server/es-es/ts_aws_virtual_machine_selection.htm)
- [Seleccionar un tipo y tamaño de máquina virtual de Google Compute Engine](https://help.tableau.com/current/server/es-es/ts_gcp_virtual_machine_selection.htm)
- [Seleccionar un tipo y tamaño de máquina virtual de Microsoft Azure](https://help.tableau.com/current/server/es-es/ts_azure_virtual_machine_selection.htm)

## Determinar el hardware del equipo

Para determinar cuántos nodos físicos tiene un equipo, el programa de configuración de Tableau Server consulta al sistema operativo. Para ver la información de hardware que el programa de configuración detectó en el equipo, abra el archivo `app-install.log` ubicado en la siguiente carpeta del equipo en el que está instalando Tableau Server:

<install directory>\\ProgramData\\Tableau\\Tableau Server\\logs\\app-install.log

En el archivo `app-install.log`, busque líneas similares a las siguientes. Estas líneas proporcionan información sobre los núcleos físicos que detectó el programa de configuración y que utilizó para determinar la cantidad de núcleos que se utilizan para la licencia, así como el tamaño de la memoria del sistema detectado.

2020-11-24 17:40:43.842 +0000 main : DEBUG com.tableausoftware.tabadmin.configuration.builder.BootstrapConfigurationBuilder - System processor count = 8

2020-11-24 17:40:43.842 +0000 main : DEBUG com.tableausoftware.tabadmin.configuration.builder.BootstrapConfigurationBuilder - System memory = 64383MB

### Averiguar manualmente la cantidad de núcleos del equipo

**Nota:** Este procedimiento sustituye a un proceso anterior para determinar el número de núcleos mediante WMIC, que Microsoft ha dejado de utilizar.

Para determinar manualmente cuántos núcleos físicos tiene su servidor, puede usar Powershell. Esto es útil cuando no sabe si el equipo cumplirá los requisitos mínimos de hardware para instalar Tableau Server.

1. Abra Powershell.
2. Escriba el siguiente comando, que enumera los procesadores lógicos, así como los núcleos físicos:
    
    Get-CimInstance -ClassName Win32\_Processor | Select-Object DeviceID, NumberOfCores, NumberOfLogicalProcessors
    
    ![Una ventana del símbolo del sistema muestra el ID del dispositivo y el número de núcleos de la CPU de un equipo informático.](/tableau/current/es-es/server/es-es/Img/server_hardware_cores-powershell.jpg)
    
    En el ejemplo anterior, el servidor cuenta con un total de 18 núcleos físicos, lo que supone 36 núcleos lógicos.