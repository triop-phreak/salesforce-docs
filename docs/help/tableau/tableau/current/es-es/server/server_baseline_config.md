---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5b33400f7e09c056927f851ccbfa5cf0ca94eb47abcee66c13b492a1d7f528ed
title: Configuraciones básicas recomendadas
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server/server_baseline_config.md
canonical_url: https://help.tableau.com/current/server/es-es/server_baseline_config.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 64d779684e759d6bc8382ce71b946111a4aa334b1c52db445e9879755d970f65
description: Understand recommended baseline configurations for Tableau Server deployments.
---
[Saltar al contenido principal](#main-content)

# Configuraciones básicas recomendadas

A la hora de determinar la topología (número de nodos y número de procesos de Tableau Server) de una implementación de Tableau Server, hay que tener en cuenta estas variables: el entorno, las fuentes de datos y administración para proporcionar acceso a datos autoservicio, carga de trabajo y utilización. No obstante, quizás le falte información sobre estas variables la primera vez que implemente Tableau Server. Este tema describe tres arquitecturas básicas que se pueden usar como punto de partida en las instalaciones de Tableau Server.

## Validar su plan de implementación del servidor

Antes de comprometerse a instalar una implementación de Tableau Server nueva en su organización, asegúrese de evaluar detenidamente sus opciones. Para la mayoría de las organizaciones, Tableau Cloud proporcionará una solución de análisis más fiable, eficiente y rentable en comparación con un Tableau Server autohospedado. Para obtener más información sobre la viabilidad de Tableau Cloud para su organización, consulte esta entrada del blog, [¿Debo mover mis análisis a la nube?](https://www.tableau.com/es-es/blog/should-i-move-my-analytics-cloud)

¿Ya ejecuta Tableau Server y quiere migrar a Tableau Cloud? Consulte [Guía de migración manual de Tableau Cloud](https://help.tableau.com/current/guides/migration/es-es/emg_intro.htm).

## Recomendaciones de hardware para instalaciones de producción

Las recomendaciones de hardware para instalaciones de producción en Tableau Server que se ven abajo se basan en el hardware que el equipo de Tableau emplea para probar la escalabilidad de Tableau Server. Le sugerimos que siga estas recomendaciones como punto de partida en las implementaciones de producción. Para implementaciones de pruebas de concepto (PoC), le recomendamos que utilice Tableau Cloud. Para obtener más información, consulte [Requisitos mínimos de hardware para la instalación](https://help.tableau.com/current/server/es-es/server_hardware_min.htm#MinReq).

<table class="table--plain"><thead><tr class="TableStyle-Basic-Border-Head-Header1"><th style="text-align: left;" class="TableStyle-Basic-Border-HeadE-Column1-Header1"><p><i>Tipo de instalación</i></p></th><th style="text-align: left;" class="TableStyle-Basic-Border-HeadE-Column1-Header1"><p><i>Procesador</i></p></th><th style="text-align: left;" class="TableStyle-Basic-Border-HeadE-Column1-Header1"><p><i>CPU</i></p></th><th style="text-align: left;" class="TableStyle-Basic-Border-HeadE-Column1-Header1"><p><i>RAM</i></p></th><th style="text-align: left;" class="TableStyle-Basic-Border-HeadE-Column1-Header1"><p><i>Espacio libre en disco</i></p></th></tr></thead><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" rowspan="3"><p>Un solo nodo</p></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><ul><li>64 bits (chipsets x86_64)</li><li>Debe admitir conjuntos de instrucciones SSE4.2 y POPCNT</li><li>Los procesadores basados en ARM no son compatibles</li></ul></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>8&nbsp;núcleos (16 vCPU), 2.0&nbsp;GHz o más</p></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Versión 2022.3 y posteriores:</p><ul><li>128&nbsp;GB</li></ul><p>Versión 2021.4.0 a versión 2022.1.x:</p><ul><li>64&nbsp;GB</li></ul><p>Versión 2021.3.x y anteriores:</p><ul><li>32&nbsp;GB</li></ul></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>500&nbsp;GB - 1&nbsp;TB</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" colspan="4">Si va a agregar Tableau Prep Conductor a la instalación de Tableau Server, se recomienda agregar un segundo nodo y dedicarlo a ejecutar Tableau Server Prep Conductor. Este nodo debe tener un mínimo de 4&nbsp;núcleos (8&nbsp;vCPUs) y 16&nbsp;GB de RAM.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" colspan="4">Memoria de intercambio recomendada: Configuración del archivo de paginación predeterminada de Windows. </td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><p>Varios nodos e implementaciones corporativas</p></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1" colspan="4"><p colspan="4">Póngase en contacto con Tableau para recibir ayuda técnica.</p><p>Los nodos deben cumplir o superar las recomendaciones mínimas de hardware, excepto:</p><ul><li><p>Los nodos del Procesador en segundo plano dedicados que ejecutan hasta dos instancias del procesador en segundo plano, donde se pueden aceptar 4 núcleos.</p></li><li><p>El nodo dedicado a Tableau Prep Conductor: 4&nbsp;núcleos (8&nbsp;vCPUs) como mínimo y 16&nbsp;GB de RAM.</p></li><li><p>Nodo dedicado para puerta de enlace independiente: mínimo de 2 núcleos (4 vCPU), 8 GB de RAM y 100 GB de espacio libre en disco.</p></li></ul></td></tr></tbody></table>

**Nota:** En implementaciones que usen máquinas virtuales, Tableau recomienda una afinidad de CPU dedicada. Si está ejecutando Tableau Server en un entorno virtual, siga los procedimientos recomendadas del host de su VM para la asignación de vCPU en relación con la cantidad de núcleos de CPU físicos que hay en el host de la VM. Normalmente, 2 CPU virtuales = 1 núcleo físico para Tableau Server. Por ejemplo, en instalaciones de AWS, la recomendación mínima de 4 núcleos equivale a 8 CPU virtuales de AWS. No olvide tampoco seguir las prácticas recomendadas de su proveedor de infraestructura virtual para asegurarse de que Tableau Server tenga acceso a los recursos apropiados de cálculo, memoria y datos. Si va a instalar Tableau Server en un entorno virtual o una implementación basada en la nube, consulte [Máquinas virtuales e implementaciones en la nube pública](#virtual_and_cloud) más adelante en este tema.

### Calcular el espacio en disco

Son varios los factores que afectan a los requisitos de espacio en disco, entre otros, si va a publicar o no extracciones, flujos y el número de libros de trabajo que hay en Tableau Server. Para obtener más información, consulte [Requisitos de espacio en disco](https://help.tableau.com/current/server/es-es/requ_diskspace.htm).

## Configuraciones básicas

- [Instalaciones de un solo servidor](#single_server)
- [Instalación de dos nodos: especializada para entornos con uso intenso de extracciones](#two_node_extract_heavy)
- [Instalación de dos nodos: especializada para entornos con flujos](#two-node_flow_heavy)
- [Instalaciones de alta disponibilidad (HA)](#ha)

### Instalaciones de un solo servidor

#### Recomendaciones

Le recomendamos que utilice un solo equipo para instalar Tableau Server en implementaciones iniciales con un uso limitado y que no sean esenciales. Las instalaciones de un solo servidor también se pueden ampliar con más nodos a medida que las cargas de trabajo vayan creciendo.

Una instalación de un solo servidor resulta útil en los casos siguientes:

- Si el sistema se considera esencial y necesita ofrecer una alta disponibilidad. El objetivo de la alta disponibilidad es minimizar los tiempos de inactividad del sistema, lo cual se logra eliminando puntos únicos de error y contando con un mecanismo fiable de conmutación por error. Tableau Server precisa una configuración mínima de tres nodos con el fin de proporcionar redundancia y eliminar los puntos únicos de error. Esta es una las principales razones para migrar a una configuración de varios nodos.
- Si tiene muchos usuarios activos y numerosas actualizaciones de extracciones, los dos tipos de cargas podrían competir por los mismos recursos en la máquina. En tal caso, una configuración de un solo servidor podría no ser la opción adecuada, pues se necesitarían más nodos especializados para aislar las diferentes cargas de trabajo.

**Nota:** Los usuarios activos representan las solicitudes interactivas simultáneas que se envían a Tableau Server, incluyendo el consumo de dashboards en un equipo portátil o dispositivo móvil y la creación web, así como la conexión a fuentes de datos publicadas y su consulta.

#### Configuración del servidor

![Diagrama de topología de Tableau Server de un solo nodo](/tableau/current/es-es/server/es-es/Img/baseline_config_onenode1.png)

- Nodo independiente de un solo servidor con todos los procesos instalados en una máquina.
- De forma predeterminada, el instalador de Tableau Server configura el número de instancias de proceso en función del hardware de la máquina. Le recomendamos que mantenga la configuración predeterminada como punto de partida. A continuación, se indica el número de procesos para una máquina de 8 núcleos.
    
    - VizQL Server: establecer en 2 instancias (cálculo predeterminado: número de núcleos físicos dividido entre 4 hasta un máximo de 4).
    - Procesador en segundo plano, servidor de caché y servidor de datos: establecer en 2 instancias.
    - En todos los demás procesos solo se instala una instancia del proceso, sea cual sea el hardware.

**Nota:** Cuando tiene activada la clave de producto de administración de datos en el servidor, una instancia de Tableau Prep Conductor se configura automáticamente con el procesador en segundo plano. Sin embargo, se recomienda que tenga un nodo dedicado para Tableau Prep Conductor. Si planea emplear flujos en Tableau Server, se recomienda que utilice dos o más nodos y que dedique uno de ellos a ejecutar únicamente flujos. El ejemplo de configuración descrito anteriormente no incluye Tableau Prep Conductor, ya que se trata de un servidor de un solo nodo.

## Instalaciones de varios nodos

Cuando Tableau Server se ejecuta en más de un equipo, existe una instalación de varios nodos o clúster. Existen varias razones que pueden motivar el uso de una instalación de varios nodos. Por ejemplo, puede tener entornos con un uso intenso de extracciones, lo cual puede significar dedicar algunos recursos de hardware a los procesos que realiza el procesador en segundo plano. En los sistemas que tienen unos requisitos de alta disponibilidad se necesita un entorno de varios nodos que tenga tres nodos como mínimo.

### Instalación de dos nodos: especializada para entornos con uso intenso de extracciones

#### Recomendaciones

Parta de una configuración de dos nodos cuando se cumplan las condiciones siguientes:

- **Entorno con uso intenso de extracciones:** la mayoría de las fuentes de datos son extracciones. Podría ser el caso cuando hay unas pocas extracciones muy grandes o muchas extracciones pequeñas.
- **Actualizaciones de extracciones frecuentes**: la actualización de una extracción es una tarea intensa para la CPU. Las implementaciones en las que se actualizan frecuentemente las extracciones (por ejemplo, varias veces al día durante el horario laboral) a menudo resultan beneficiadas con un mayor énfasis en el proceso en segundo plano, que gestiona las tareas de actualización.

**Importante:** Las configuraciones de dos nodos no cumplen los requisitos mínimos para la alta disponibilidad. Si necesita un sistema de alta disponibilidad, consulte [Instalaciones de alta disponibilidad (HA)](#ha).

#### Configuración del servidor

![Diagrama de topología de un Tableau Server de dos nodos con un proceso del Procesador en segundo plano aislado en el segundo nodo](/tableau/current/es-es/server/es-es/Img/baseline_config_twonode_backgrounder_tsm1.png)

- En el nodo inicial, instale todos los procesos menos el procesador en segundo plano. A continuación, se indica el número de instancias de los procesos para una máquina de 8 núcleos:
    
    - VizQL Server: establecer en 2 instancias. (Cálculo predeterminado: número de núcleos físicos dividido entre 4 hasta un máximo de 4).
    - Servidor de caché y servidor de datos: establecer en 2 instancias. Se configura automáticamente una instancia de Pregunte a los datos en el nodo que tiene Data Server.
    
    - Index and Search Server: la memoria de Index and Search Server se puede configurar de modo que mejore el rendimiento mediante la opción de configuración TSM `indexandsearchserver.vmopts`. Para obtener más información, consulte [Opciones de tsm configuration set](https://help.tableau.com/current/server/es-es/cli_configuration-set_tsm.htm).
    - En todos los demás procesos solo se instala una instancia del proceso, sea cual sea el hardware. Se instala una instancia del contenedor de microservicios interactivos en un nodo que tenga habilitado el servidor de aplicaciones; se instala una instancia del contenedor de microservicios no interactivos en un nodo que tenga habilitado el procesador en segundo plano.
- Aísle el procesador en segundo plano en el nodo adicional. Para calcular el número mínimo de procesos del procesador en segundo plano que se ejecutarán en este nodo, divida el número total de núcleos físicos del equipo entre 4. Para calcular el número máximo, divida el total de núcleos físicos del equipo por 2. En el ejemplo anterior, ambos nodos están en máquinas con 8 núcleos físicos. Al instalar el procesador en segundo plano, Tableau Server instala automáticamente una instancia del motor de datos.

**Nota:** Esta configuración asume que no tiene activado Tableau Prep Conductor en Tableau Server. Si utiliza Tableau Prep Conductor para programar y gestionar flujos en un entorno con un uso intensivo de extracciones o necesita flujos complementarios con grandes cargas de trabajo, se recomienda tener al menos tres nodos y emplear la configuración de tres nodos que se describe más adelante en este mismo tema.

Al supervisar y recopilar datos sobre el rendimiento y el uso, puede ajustar y configurar el número de instancias para estos procesos. Por ejemplo, en el nodo dedicado a la ejecución del procesador en segundo plano, en un primer momento puede establecer el número mínimo recomendado de procesadores en segundo plano (número total de núcleos entre cuatro) y luego aumentarlo si comprueba que:

- Las actualizaciones de extracciones tardan mucho en completarse.
- Las suscripciones y las alertas no se completan a tiempo.

Para los nodos del procesador en segundo plano dedicados o de Tableau Prep Conductor, según la carga de trabajo y los recursos del sistema, es posible que deba aumentar o disminuir la cantidad de instancias del procesador en segundo plano o de Tableau Prep Conductor. Ajustar el número de estas instancias puede afectar positiva o negativamente al rendimiento de los nodos. Usted es responsable de supervisar cuidadosamente los recursos de RAM y CPU, y otros aspectos de Tableau Server para determinar la mejor configuración y carga de trabajo para su entorno. Las recomendaciones que se describen aquí son puntos de partida diseñados para abordar el caso de uso promedio y pueden no ser adecuadas para sus necesidades específicas. Si necesita más ayuda, póngase en contacto con el [Servicio de consultoría de Tableau](https://www.tableau.com/es-es/resources/teams-organizations/professional-services).

Para obtener más información sobre el ajuste del rendimiento, consulte el tema [Ajuste del rendimiento](https://help.tableau.com/current/server/es-es/perf_tuning.htm).

### Instalación de dos nodos: especializada para entornos con flujos

Comience con una configuración de dos nodos si planea publicar, programar y administrar flujos en Tableau Server.

**Importante:** Las configuraciones de dos nodos no cumplen los requisitos mínimos para la alta disponibilidad. Si necesita un sistema de alta disponibilidad, consulte [Instalaciones de alta disponibilidad (HA)](#ha).

#### Configuración del servidor

![Diagrama de topología de dos nodos de Tableau Server con un segundo nodo de Prep Conductor dedicado. ](/tableau/current/es-es/server/es-es/Img/baseline_config_twonode_prepconductor1.png)

- En el nodo inicial, instale todos los procesos. A continuación, se indica el número de instancias de los procesos para una máquina de 8 núcleos:
    
    - VizQL Server: establecer en 2 instancias. (Cálculo predeterminado: número de núcleos físicos dividido entre 4 hasta un máximo de 4).
    - Servidor de caché y servidor de datos: establecer en 2 instancias. Se configura automáticamente una instancia de Pregunte a los datos en el nodo que tiene Data Server.
    - Procesador en segundo plano: mínimo 2, máximo 4. En el diagrama anterior, se muestra el máximo para un nodo de 8 núcleos. Tableau Prep Conductor se configura automáticamente en el nodo donde tiene instalado el procesador en segundo plano. En el nodo inicial, configure el rol del nodo Procesador en segundo plano de modo que ejecute todos los tipos de trabajo, incluidos los flujos, utilizando la configuración de tsm `tsm topology set-node-role`. Para obtener más información, consulte [tsm topology set-node-role](https://help.tableau.com/current/server/es-es/cli_topology_tsm.htm#TSMSetNodeRole).
    - Index and Search Server: la memoria de Index and Search Server se puede configurar de modo que mejore el rendimiento mediante la opción de configuración de TSM `indexandsearchserver.vmopts`. Para obtener más información, consulte [Opciones de tsm configuration set](https://help.tableau.com/current/server/es-es/cli_configuration-set_tsm.htm).
    - En todos los demás procesos solo se instala una instancia del proceso, sea cual sea el hardware. Se instala una instancia del contenedor de microservicios interactivos en un nodo que tenga habilitado el servidor de aplicaciones; se instala una instancia del contenedor de microservicios no interactivos en un nodo que tenga habilitado el procesador en segundo plano.
- En el segundo nodo, configure el procesador en segundo plano y Tableau Prep Conductor para admitir flujos.
    
    - Aísle el procesador en segundo plano en el nodo adicional y configúrelo para ejecutar únicamente flujos. Utilice el comando tsm `tsm topology set-node-role` para configurar esta opción. Para obtener más información, consulte [tsm topology set-node-role](https://help.tableau.com/current/server/es-es/cli_topology_tsm.htm#TSMSetNodeRole).

**Nota:** Si tiene un entorno con un uso intensivo de extracciones y programa y administra flujos en el servidor, o necesita complementar flujos con flujos de trabajo intensos, le recomendamos que utilice la configuración de tres nodos que se describe a continuación.

### Instalaciones de alta disponibilidad (HA)

#### Recomendaciones

Una instalación de alta disponibilidad (HA) de Tableau Server es una instalación distribuida diseñada para maximizar la disponibilidad de Tableau Server. La alta disponibilidad significa que el sistema está disponible con un tiempo de inactividad mínimo. Si desea incorporar redundancia para elementos relacionados con la alta disponibilidad, como un repositorio, la redundancia de archivos y la conmutación por error, necesita un **mínimo de tres nodos**. La tolerancia de tiempo de inactividad depende de cada organización y de los contratos de nivel de servicio existentes en su organización.

La alta disponibilidad se consigue eliminando puntos únicos de error, detectando fallos y configurando un sistema fiable de conmutación por error. La alta disponibilidad en Tableau Server se logra, principalmente:

- Con redundancia de archivos con varias instancias de almacén de archivos y motor de datos.
- Con un repositorio activo/pasivo en dos nodos.
- Index and Search Server en los tres nodos.
- Añadiendo un equilibrador de carga externo para garantizar que la instalación resista a los fallos de puerta de enlace y que las solicitudes solo se dirijan a procesos de puerta de enlace operativos.

#### Configuración del servidor

Configuración de tres nodos:

![Topología básica de alta disponibilidad de tres nodos para Tableau Server](/tableau/current/es-es/server/es-es/Img/baseline_config_ha_tsm1.png)

- Si desea integrar la redundancia, deberá añadir más nodos para hospedar instancias del repositorio y de los procesos Almacén de archivos/Motor de datos. Puede añadir instancias de otros procesos, incluidas varias instancias de un proceso en un nodo.
- Si desea crear redundancia para el tipo de trabajos de procesador en segundo plano, haga que uno de los nodos (el inicial, en este ejemplo) ejecute todo tipo de trabajos. De manera predeterminada, los procesadores en segundo plano ejecutan todos los tipos de trabajo. En uno de los nodos adicionales, configure el procesador en segundo plano para que ejecute únicamente flujos, mientras que el otro nodo adicional ejecuta todos los trabajos excepto los flujos.
- El buen funcionamiento de Tableau Server depende de que el Servicio de coordinación opere correctamente. Para instalaciones de servidores de tres o más nodos, recomendamos que añada instancias adicionales del Servicio de coordinación mediante la implementación de un nuevo conjunto de Servicio de coordinación. Así obtiene redundancia y una mayor disponibilidad en caso de que una instancia del Servicio de coordinación tenga problemas. Para obtener más información, consulte [Implementar un conjunto de Servicio de coordinación.](https://help.tableau.com/current/server/es-es/distrib_ha_zk.htm).
- La memoria de Index and Search Server se añade a los tres nodos para conseguir la redundancia y se puede configurar de modo que mejore el rendimiento usando la opción de configuración de TSM `indexandsearchserver.vmopts`. Para obtener más información, consulte [indexandsearchserver.vmopts](https://help.tableau.com/current/server/es-es/cli_configuration-set_tsm.htm#indexandsearchserver).
- Con el fin de reducir la vulnerabilidad del sistema, puede ejecutar varias puertas de enlace e instancias adicionales de algunos de los procesos de servidor. El número mínimo de equipos necesario para poder efectuar esta configuración es de tres.
- El repositorio también se ha trasladado del nodo inicial a uno de los nodos adicionales y se ha añadido una segunda instancia pasiva al otro nodo nuevo.
- Se instala una instancia del contenedor de microservicios interactivos en un nodo que tenga habilitado el servidor de aplicaciones; se instala una instancia del contenedor de microservicios no interactivos en un nodo que tenga habilitado el procesador en segundo plano.
    
    Para los nodos del procesador en segundo plano dedicados o de Tableau Prep Conductor, según la carga de trabajo y los recursos del sistema, es posible que deba aumentar o disminuir la cantidad de instancias del procesador en segundo plano o de Tableau Prep Conductor. Ajustar el número de estas instancias en el nodo puede afectar positiva o negativamente a su rendimiento. Usted es responsable de supervisar cuidadosamente los recursos de RAM y CPU, y otros aspectos de Tableau Server para determinar la mejor configuración y carga de trabajo para su entorno. Las recomendaciones que se describen aquí son puntos de partida diseñados para abordar el caso de uso promedio y pueden no ser adecuadas para sus necesidades específicas. Si necesita más ayuda, póngase en contacto con el [Servicio de consultoría de Tableau](https://www.tableau.com/es-es/resources/teams-organizations/professional-services).

**NOTA:** en algunos casos es posible que quiera limitar los procesos que se ejecutan en el nodo inicial. Uno de los motivos puede ser que quiera ejecutar la cantidad mínima posible de procesos en el nodo a fin de limitar el procesamiento de solicitudes en el nodo. También podría eliminar del nodo los procesos con licencia de Tableau Server si dispone de una licencia basada en núcleos y no quiere que los núcleos del nodo inicial se cuenten en el uso de núcleos. Para obtener más información sobre los Tableau Server procesos con licencia, consulte [Procesos de Tableau Server](https://help.tableau.com/current/server/es-es/processes.htm) del nodo.

### Máquinas virtuales e implementaciones en la nube pública

En general, las cuestiones y recomendaciones descritas en este tema sirven para entornos virtuales y para implementaciones en la nube.

Si está ejecutando Tableau Server en un entorno virtual, siga los procedimientos recomendadas del host de su VM para la asignación de vCPU en relación con la cantidad de núcleos de CPU físicos que hay en el host de la VM. Normalmente, 2 CPU virtuales = 1 núcleo físico para Tableau Server. Por ejemplo, en instalaciones de AWS, la recomendación mínima de 4 núcleos equivale a 8 CPU virtuales de AWS.

Para obtener más información sobre las implementaciones basadas en la nube, consulte:

- [Tableau Server autohospedado en un servicio en la nube pública](https://help.tableau.com/current/server/es-es/ts_tableau_server_cloud_overview.htm).

## Más allá de las configuraciones básicas

Si está planificando un sistema cuya configuración sea más compleja que las descritas en esta documentación, póngase en contacto con los [Servicios profesionales de Tableau](https://www.tableau.com/es-es/support/consulting).

#### Consideraciones sobre el uso máximo de VizQL alto

Para conseguir un rendimiento óptimo de Tableau Server, recomendamos aislar el repositorio en un nodo dedicado en su implementación. Si tiene una licencia de Advanced Management, considere ejecutar el repositorio como una base de datos externa.

Si su organización tiene una carga máxima de más de 1000 sesiones de VizQL por hora, también recomendamos ejecutar Tableau Server en Linux. En este escenario, las sesiones de VizQL hacen referencia a cualquier acción del usuario que muestre o genere visualizaciones desde Tableau Server.

Para obtener más información, consulte [Repositorio externo de Tableau Server](https://help.tableau.com/current/server-linux/es-es/server_external_repo.htm).

#### Cuestiones sobre la recuperación ante desastres

A pesar de que las configuraciones de alta disponibilidad reducen el tiempo de inactividad, es posible que se produzcan errores en caso de desastres o fallos de hardware. Además de las cuestiones ya descritas, debe evaluar la importancia de la recuperación ante desastres en su organización y planificar una implementación que le permita cumplir sus objetivos de recuperación tras un desastre.

Cuando planifique la recuperación ante desastres (DR) en el entorno de Tableau, debe tener en cuenta dos factores primordiales:

- Objetivo de tiempo de recuperación (RTO), una medida del tiempo de inactividad que su negocio puede afrontar antes de lograr la recuperación total.
    
    - Influye en la frecuencia de restauración de las copias de seguridad en un clúster auxiliar y en el importe de la inversión en infraestructura.
- Objetivo de punto de recuperación (RPO), una medida de la cantidad de pérdida de datos que su negocio puede tolerar.
    
    - Influye en la frecuencia de realización de copias de seguridad del sistema.
    - Para Tableau Server, el RPO no puede ser inferior al tiempo que se tarda en completar una copia de seguridad completa del servidor.

El diagrama siguiente ilustra cómo definir la planificación teniendo en cuenta una serie de requisitos de RTO:

![Un diagrama muestra orientación para planificar los requisitos del objetivo de tiempo de recuperación.](/tableau/current/es-es/server/es-es/Img/baseline_config_dr.png)

#### Escalabilidad de Tableau Server

Estas configuraciones básicas pueden no bastar si sus necesidades cambian y aumentan. Tal vez tenga que adaptar Tableau Server a fin de ampliar estas configuraciones. Al igual que otras plataformas empresariales, Tableau Server se escala verticalmente añadiendo procesadores, memoria y espacio en disco a los nodos existentes y se escala horizontalmente añadiendo más nodos a un clúster. Sin embargo, la escalabilidad y el rendimiento dependen, en gran medida, de sistemas externos y de la actividad de los usuarios. La configuración de Tableau Server puede variar según sus requisitos y variables:

![Un diagrama ilustra los factores que influyen en el rendimiento de la base de datos, incluido el entorno, los datos, la carga de trabajo y el uso.](/tableau/current/es-es/server/es-es/Img/baseline_config_variables.png)

Para obtener más información sobre la escalabilidad de Tableau Server y las variables que influyen en ella, consulte [Informe sobre la escalabilidad de Tableau Server](https://www.tableau.com/es-es/learn/whitepapers/tableau-server-scalability-10-5).