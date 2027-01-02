---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a581d820c6ad891d8eaea42963fe8acdfd74f55779471d58d6b19b9f031f44e8
title: "Actualización de Server: Recomendaciones mínimas de hardware"
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server/server-upgrade-prepare-min-HW-recommendations.md
canonical_url: https://help.tableau.com/current/server/es-es/server-upgrade-prepare-min-HW-recommendations.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9fb83a006f848b97b8aa0f649f4a6df9b901d24bd755a01ef835ccd77d7b3d67
description: Review minimum hardware recommendations before a Tableau Server upgrade.
---
[Saltar al contenido principal](#main-content)

# Actualización de Server: Recomendaciones mínimas de hardware

En el caso de los entornos de producción, el equipo en el que actualice la versión de Tableau Server debe cumplir o superar las recomendaciones mínimas de hardware. Estas recomendaciones son generales. Las necesidades reales del sistema para las instalaciones de Tableau Server pueden variar según un gran número de factores, como el número de usuarios y el número y el tamaño de las extracciones. Si el programa de configuración determina que el equipo no cumple con las recomendaciones siguientes, recibirá una advertencia, pero podrá continuar con la instalación. Las recomendaciones mínimas enumeradas aquí se ofrecen a modo de guía general. Sin embargo, las recomendaciones para su entorno pueden variar. Para obtener más información, consulte la sección [Recomendaciones de hardware](https://help.tableau.com/current/server/es-es/server_baseline_config.htm#hardware-recommendations) del tema [Configuraciones básicas recomendadas](https://help.tableau.com/current/server/es-es/server_baseline_config.htm).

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

Para ver la lista completa de recomendaciones y los requisitos mínimos, consulte [Recomendaciones y requisitos de hardware mínimos para Tableau Server](https://help.tableau.com/current/server/es-es/server_hardware_min.htm). Para conocer las especificaciones de hardware que Tableau usa internamente para probar la escalabilidad, consulte [Recomendaciones de hardware para instalaciones de producción](https://help.tableau.com/current/server/es-es/server_baseline_config.htm#Hardware).

Si desea obtener recomendaciones de hardware para Tableau Server en la nube, consulte lo siguiente:

- [Seleccionar un tipo y tamaño de instancia de AWS](https://help.tableau.com/current/server/es-es/ts_aws_virtual_machine_selection.htm)
- [Seleccionar un tipo y tamaño de máquina virtual de Google Compute Engine](https://help.tableau.com/current/server/es-es/ts_gcp_virtual_machine_selection.htm)
- [Seleccionar un tipo y tamaño de máquina virtual de Microsoft Azure](https://help.tableau.com/current/server/es-es/ts_azure_virtual_machine_selection.htm)

## Determinar el hardware del equipo

Para determinar cuántos nodos físicos tiene un equipo, el programa de configuración de Tableau Server consulta al sistema operativo. Para ver la información de hardware que el programa de configuración detectó en el equipo, abra el archivo `tabadmin.log` ubicado en la siguiente carpeta del equipo en el que está instalando Tableau Server:

<install directory>\\ProgramData\\Tableau\\Tableau Server\\logs\\tabadmin.log

En el archivo `tabadmin.log`, busque líneas similares a las siguientes. Estas líneas proporcionan información sobre los núcleos físicos y lógicos que detectó el programa de configuración y que utilizó para determinar la cantidad de núcleos que se utilizan para la licencia.

2015-04-09 14:22:29.533 -0700\_DEBUG\_10.36.2.32:<machine name>\_:\_pid=21488\_0x2cd83560\_\_user=\_\_request=\_\_ Running hardware check

2015-04-09 14:22:29.713 -0700\_DEBUG\_10.36.2.32:<machine name>\_:\_pid=21488\_0x2cd83560\_\_user=\_\_request=\_\_ Detected 12 cores and 34281857024 bytes of memory

2015-04-09 14:22:29.716 -0700\_DEBUG\_10.36.2.32:<machine name>\_:\_pid=21488\_0x2cd83560\_\_user=\_\_request=\_\_ Hardware meets recommended specifications. Default values will be used.

### Averiguar manualmente la cantidad de núcleos del equipo

**Nota:** Este procedimiento sustituye a un proceso anterior para determinar el número de núcleos mediante WMIC, que Microsoft ha dejado de utilizar.

Para determinar manualmente cuántos núcleos físicos tiene su servidor, puede usar Powershell. Esto es útil cuando no sabe si el equipo cumplirá los requisitos mínimos de hardware para instalar Tableau Server.

1. Abra Powershell.
2. Escriba el siguiente comando, que enumera los procesadores lógicos, así como los núcleos físicos:
    
    Get-CimInstance -ClassName Win32\_Processor | Select-Object DeviceID, NumberOfCores, NumberOfLogicalProcessors
    
    ![Una ventana del símbolo del sistema muestra el ID del dispositivo y el número de núcleos de la CPU de un equipo informático.](/tableau/current/es-es/server/es-es/Img/server_hardware_cores-powershell.jpg)
    
    En el ejemplo anterior, el servidor cuenta con un total de 18 núcleos físicos, lo que supone 36 núcleos lógicos.

Continuar con [Actualización de Server: Revisar los cambios](https://help.tableau.com/current/server/es-es/server-upgrade-prepare-whats-changed.htm).