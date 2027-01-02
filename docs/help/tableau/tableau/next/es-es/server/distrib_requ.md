---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e1ed099b963769da3c7c696993430c5b0640eb21ca42720614e3198063faec94
title: Requisitos distribuidos
collection: tableau
version: next
locale: es-es
portal_url: https://docs.salesforce.com/tableau/next/es-es/server/distrib_requ.md
canonical_url: https://help.tableau.com/v0.0/server/es-es/distrib_requ.htm
source_site: help.tableau.com
content_type: documentation
content_hash: dd614bbe5904fa5b697defd55a74a13cd874a3c8a9c93265c16fb169f256ad91
description: Review hardware, software, and networking requirements for a multi-node Tableau Server cluster.
---
[Saltar al contenido principal](#main-content)

# Requisitos distribuidos

Antes de que configure un conjunto de Tableau Server, asegúrese de cumplir los siguientes requisitos.

## Hardware

Si bien los equipos que usa en su clúster deben cumplir los requisitos descritos en [Antes de instalar…](https://help.tableau.com/v0.0/server/es-es/requ.htm), no necesitan ser idénticos.

## Pautas de hardware para alta disponibilidad

Existen algunas pautas para los sistemas que usa para [conmutación por error y alta disponibilidad](https://help.tableau.com/v0.0/server/es-es/distrib_ha.htm):

- **Conmutación por error, tres equipos**: para configurar un clúster que proporcione compatibilidad con conmutación por error para los procesos de almacenamiento de datos y repositorio, necesita al menos tres equipos o VM: uno para el nodo inicial de Tableau Server y dos para los nodos adicionales.
- **Varias puertas de enlace, tres equipos y un equilibrador de carga**: el hecho de añadir varios procesos de puerta de enlace a la instalación de Tableau Server y de utilizar un equilibrador de carga para distribuir las solicitudes de forma automática a estas puertas de enlace potencia la confiabilidad de Tableau. Para configurar un clúster que proporcione compatibilidad con conmutación por error y varias puertas de enlace, debe añadir un equilibrador de carga para apoyar al clúster de tres nodos.
- **Soporte para conmutación tras error y puertas de enlace múltiple: tres computadoras y un equilibrador de carga**: Para configurar un conjunto que proporcione lo anterior más soporte para puertas de enlace múltiples, necesita al menos tres equipos o VM y un equilibrador de carga para apoyar al conjunto.
- **Alta disponibilidad, tres equipos y un equilibrador de carga**: para configurar una implementación de alta disponibilidad, necesita los recursos que se han descrito anteriormente.
- **Equipos principales**: si configura la implementación para tener alta disponibilidad, el nodo inicial de Tableau Server debe estar ejecutando pocos procesos de Tableau Server o ninguno. Por lo tanto, el equipo que funciona como nodo inicial no necesita tantos núcleos como los equipos que ejecutan los nodos adicionales. No obstante, necesitará espacio en disco para los respaldos, ya que el equipo inicial se usa durante los procesos de restauración y copia de seguridad. Además de la cantidad de espacio necesario para el archivo de copia de seguridad, necesita espacio de disco temporal. Para obtener más información sobre los requisitos de espacio en disco, consulte [Uso del espacio en disco para la copia de seguridad y la restauración](https://help.tableau.com/v0.0/server/es-es/db.htm#backupDiskSpace).

## Requisitos de software para un servidor multinodo

- Todos los nodos de una instalación multinodo deben ejecutar la misma versión de Tableau Server.
- Todos los nodos de un clúster de varios nodos deben tener el mismo tipo de sistema operativo y la misma versión principal de ese sistema operativo. Por ejemplo, todos los nodos de Windows Server 2022, .
    
    No se puede instalar una instancia de varios nodos de Tableau Server en una combinación de nodos Linux y Windows.

## Ubicación de la instalación

La ubicación de la instalación de Tableau Server debe ser la misma en todos los nodos de un clúster. Esto es así tanto si instala en la ubicación predeterminada como en una ubicación distinta a la predeterminada.

## Red y puertos

- **Puertos**: como ocurre con cualquier sistema distribuido, los equipos o VM que use necesitan poder comunicarse entre sí. Para obtener información sobre cómo Tableau Services Manager administra el mapeo de puertos, consulte [Puertos de Tableau Services Manager](https://help.tableau.com/v0.0/server/es-es/ports.htm).
- **Mismo dominio**: si se instala Tableau Server en un entorno de Windows Active Directory, todos los equipos de un clúster deben ser miembros del mismo dominio.
- **Latencia**: La latencia de la red entre los nodos del servidor puede afectar al rendimiento de Tableau Server. Tenga en cuenta los posibles problemas de latencia, especialmente si se encuentra con problemas de rendimiento. Para reducir la latencia de la red, puede tomar medidas como la localización de sus puertas de enlace y fuentes de datos en la proximidad del Tableau Server.
- **Cuenta de servicio**: la cuenta [Cuenta Ejecutar como servicio](https://help.tableau.com/v0.0/server/es-es/runas.htm) del servidor, que se especifica en el nodo inicial de Tableau Server, debe ser la misma en todos los equipos del clúster.
    
    Si se está ejecutando en un entorno de Active Directory, le recomendamos ejecutar una cuenta de usuario del dominio como cuenta Ejecutar como servicio. Si bien puede dejar la cuenta NetworkServices predeterminada en todos los nodos del clúster, lo desaconsejamos por motivos de seguridad.
    
    Si ejecuta una implementación distribuida en un grupo de trabajo de Windows, debe usar la misma cuenta de usuario y contraseña en cada nodo del clúster. En este escenario, especifique la cuenta Ejecutar como servicio utilizando un punto (.) en lugar de un nombre del equipo en TSM. Por ejemplo, si el grupo de trabajo de cuenta Ejecutar como servicio es `tableau-sa`, especifique `.\tableau-sa` en TSM. Windows interpreta la sintaxis `.\` como equivalente al "nombre del equipo host local".
- **Direcciones IP estáticas**: cualquier equipo que ejecute Tableau Server, ya sea una instalación con un solo servidor o como parte de un clúster, debe tener una dirección IP estática.
- **Detectable**: todos los nodos del clúster deben ser detectables por otros equipos de nodos mediante DNS o un archivo host local.
- **Zona horaria y hora**: todos los nodos del clúster deben tener la misma zona horaria, con los relojes del sistema sincronizados. Esto puede producirse automáticamente. Por ejemplo, si sus nodos están todos en el dominio de Active Directory, el controlador del dominio normalmente se hace cargo. Si no está seguro de si su clúster cumple con este requisito, consulte con sus expertos en TI internos.

## Procedimientos recomendados

A continuación se presentan algunos puntos que se deben tener en cuenta antes de comenzar a instalar y configurar:

- **Direcciones IP o nombres de equipo**: Tal como se ha mencionado anteriormente, cada equipo del clúster debe usar una dirección IP estática.
- **Registro CNAME**: Si usa un equilibrador de carga, los usuarios utilizarán el nombre de dicho equilibrador como URL de Tableau Server, independientemente de la puerta de enlace que gestione realmente la solicitud.
- **Credenciales de cuenta de usuario**: Para cada computadora, necesita credenciales para una cuenta de usuario con permisos de administrador local.
- **Respaldo**: es una práctica recomendada crear un respaldo antes de realizar cambios importantes en el sistema. Consulte [Hacer una copia de seguridad de los datos de Tableau Server](https://help.tableau.com/v0.0/server/es-es/db_backup.htm) para ver los pasos.
- **Implementación distribuida en varios centros de datos**: no se recomienda la instalación de nodos de Tableau Server en varios centros de datos distribuidos. En los ejemplos siguientes se describen algunos problemas habituales si se distribuyen nodos en varios centros de datos:
    
    - La interrupción en la conectividad de red entre los nodos puede provocar errores en muchas tareas o que los componentes de Tableau Server se queden sin licencia.
    - Los servidores proxy y los firewalls existentes entre los centros de datos podrían impedir que los nodos de Tableau Server se comunicaran entre ellos.
    - El enrutamiento del tráfico entre centros de datos separados geográficamente puede generar una transmisión de datos con latencias o cuellos de botella, lo cual causaría un rendimiento deficiente y tiempos de espera de conexiones agotados.

## SSL

Si está planeando configurar SSL para un Tableau Server de alta disponibilidad con múltiples puertas de enlace y un equilibrador de carga ([obtenga más información](https://help.tableau.com/v0.0/server/es-es/distrib_ha.htm)), asegúrese de que el certificado SSL que usa haya sido emitido para el nombre de host del equilibrador de carga. Consulte [Configurar SSL para tráfico HTTP externo a y desde Tableau Server](https://help.tableau.com/v0.0/server/es-es/ssl_config.htm) para obtener más detalles.