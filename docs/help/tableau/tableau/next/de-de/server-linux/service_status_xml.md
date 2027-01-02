---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d66dc4969d70b51facbeb56e18204edaadebdb7e3a59cba8171139785d2f6258
title: Abrufen des Prozessstatus als XML
collection: tableau
version: next
locale: de-de
portal_url: https://docs.salesforce.com/tableau/next/de-de/server-linux/service_status_xml.md
canonical_url: https://help.tableau.com/v0.0/server-linux/de-de/service_status_xml.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 08d2d62c65bacbe5d0cfb56d7f05e06aa6fd4178b41e464560482e2396e178c5
description: Get Tableau Server process status as machine-readable XML.
---
[Zum Hauptinhalt springen](#main-content)

# Abrufen des Prozessstatus als XML

Verwenden Sie zum Abrufen einer computerlesbaren Version des Serverprozessstatus (d. h. eine Version des in XML formatierten Status) die folgende URL:

http://my\_tableau\_server/admin/systeminfo.xml

Zum Anzeigen des computerlesbaren Prozessstatus und zum [Aktivieren des Remotezugriffs](https://help.tableau.com/v0.0/server-linux/de-de/service_remote.htm) müssen Sie bei Tableau Server angemeldet sein.

Der Server gibt einen Statusbericht zurück, der Folgendem ähnelt:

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

## Statuswerte in der XML

- <process>-Worker – Der Name des Knotens, der den Prozess ausführt, und der Port, den der Prozess verwendet.
- Status – Der Status des Prozesses auf dem Knoten. Mögliche Werte:`Active`, `Passive`, `Unlicensed`, `Busy`, `Down`, `ReadOnly`, `ActiveSyncing`, `StatusNotAvailable`, `StatusNotAvailableSyncing`, `NotAvailable`, `DecommisionedReadOnly`, `DecomisioningReadOnly` und `DecommissionFailedReadOnly`
- pendingTransfers – Die Anzahl der Arbeitsmappen- oder Datenquellenextrakte, die der Knoten benötigt, um vollständig synchronisiert zu werden. Diese stellen Elemente, die in diesem Dateispeicherknoten veröffentlicht wurden, und Elemente, die in anderen Dateispeicherknoten veröffentlicht wurden und zu diesem Knoten kopiert werden müssen, dar.
- failedTransfers – Die Anzahl der Arbeitsmappen oder Datenquellen, die während des letzten automatisierten Auftrags nicht erfolgreich zu diesem Dateispeicherknoten übertragen wurden. Der automatisierte Auftrag wird für gewöhnlich alle 15 bis 30 Minuten ausgeführt. Es kann jedoch länger dauern, wenn eine große Anzahl an Extrakten oder große Extrakte übertragen wird.
    
    Fehlerhafte Übertragungen weisen nicht zwangsläufig auf ein Problem mit Tableau Server hin. Der sich wiederholende automatisierte Auftrag überträgt für gewöhnlich die Dateien, bei denen in der vorherigen Synchronisierung Fehler auftraten. Die Ursachen für fehlerhafte Dateiübertragungen sind in den Protokollen aufgelistet.
- syncTimestamp – Die Zeit in UTC des letzten automatisierten Auftrags, der Dateien ausgeführt und synchronisiert hat.