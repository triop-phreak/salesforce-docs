---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1ac78880043063ab5972223fe21c7cd3393b4203e42ec17b218c3c27a2fabb54
title: Obtener estado de proceso como XML
collection: tableau
version: next
locale: es-es
portal_url: https://docs.salesforce.com/tableau/next/es-es/server-linux/service_status_xml.md
canonical_url: https://help.tableau.com/v0.0/server-linux/es-es/service_status_xml.htm
source_site: help.tableau.com
content_type: documentation
content_hash: dd28a8f19c9bb55f52ade1113866fd90f85e9aadf6c903e84b3d1ef3b8cd51b7
description: Get Tableau Server process status as machine-readable XML.
---
[Saltar al contenido principal](#main-content)

# Obtener estado de proceso como XML

Para obtener una versión legible por máquina del estado del proceso de servidor, es decir, una versión del estado con formato XML, use la siguiente dirección URL:

http://my\_tableau\_server/admin/systeminfo.xml

Debe iniciar sesión en Tableau Server para ver el estado del proceso que el equipo puede leer o tener el [acceso remoto habilitado](https://help.tableau.com/v0.0/server-linux/es-es/service_remote.htm).

El servidor devuelve un informe de estado parecido al siguiente:

<systeminfo xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance">
  <machines>
    <machine name="my\_tableau\_server">
    <repository worker="my\_tableau\_server:8060" status="Active" preferred="false"/>
    <dataengine worker="my\_tableau\_server:27042" status="Active"/>
    <applicationserver worker="my\_tableau\_server:8600" status="Active"/>
    <apiserver worker="my\_tableau\_server:8000" status="Active"/>
    <vizqlserver worker="my\_tableau\_server:9100" status="Active"/>
    <dataserver worker="my\_tableau\_server:9700" status="Active"/>
    <backgrounder worker="my\_tableau\_server:8250" status="Active"/>
    <gateway worker="my\_tableau\_server:80" status="Active"/>
    <searchandbrowse worker="my\_tableau\_server:11000" status="Active"/>
    <cacheserver worker="my\_tableau\_server:6379" status="Active"/>
    <filestore worker="my\_tableau\_server:9345" status="Active" pendingTransfers="0" failedTransfers="0" syncTimestamp="2015-02-27T20:30:48.564Z"/>
    <clustercontroller worker="my\_tableau\_server:12012" status="Active"/>
    <coordination worker="my\_tableau\_server:12000" status="Active"/>
    </machine>
  </machines>
  <service status="Active"/>
</systeminfo>

## Valores de estado en el XML

- <process> worker : el nombre del nodo que ejecuta el proceso y el puerto que usa el proceso.
- status: el estado del proceso del nodo. Los posibles valores son: `Active`, `Passive`, `Unlicensed`, `Busy`, `Down`, `ReadOnly`, `ActiveSyncing`, `StatusNotAvailable`, `StatusNotAvailableSyncing`, `NotAvailable`, `DecommisionedReadOnly`, `DecomisioningReadOnly` y `DecommissionFailedReadOnly`
- pendingTransfers: el recuento de extractos de libro de trabajo o fuente de datos que el nodo necesita para estar totalmente sincronizado. Estos representan elementos que se publicaron en este nodo de almacén de archivos y elementos que se publicaron en otros nodos de almacén de archivos y se deben copiar en este nodo.
- failedTransfers: el recuento de libros de trabajo o fuentes de datos que no se transfirieron correctamente a este almacén de datos durante el último trabajo automatizado. El trabajo automatizado suele ejecutarse cada 15 o 30 minutos, pero puede tardar más al transferir un gran volumen de extractos o extractos grandes.
    
    Los fallos en las transferencias no indican necesariamente que haya un problema en Tableau Server. Normalmente, el trabajo automatizado recurrente transferirá archivos que no se sincronizaron la última vez. Las razones por las que fallaron las transferencias de archivos se recogen en los registros.
- syncTimestamp: la hora en UTC del último trabajo automatizado que se ejecutó y sincronizó archivos.