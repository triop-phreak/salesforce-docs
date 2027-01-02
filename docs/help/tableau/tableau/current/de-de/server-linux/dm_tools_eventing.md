---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: bbf2e8f09144ef6e540a43f70928a702678c1d411fe782548571572d59b10d15
title: Abrufen des Ereignisstatus
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server-linux/dm_tools_eventing.md
canonical_url: https://help.tableau.com/current/server-linux/de-de/dm_tools_eventing.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6b1d47ff57e8e5f0c3f737d5ab0e43fb92da631e7ba06b61fef347f06f4a82e4
description: Use the Eventing API to gauge Tableau Catalog (Metadata API) indexing performance.
---
[Zum Hauptinhalt springen](#main-content)

# Abrufen des Ereignisstatus

Nachdem Sie Tableau Catalog (oder die Tableau-Metadaten-API) in Ihrer Tableau Server-Umgebung aktiviert haben, können Sie die Ereignis-API verwenden, um die Indizierungsleistung zu messen.

Die unten beschriebenen Schritte müssen von einem Serveradministrator ausgeführt werden.

## Schritt 1: Authentifizieren mit der REST-API

Um auf die Ereignis-API zugreifen zu können, müssen Sie sich zuerst bei Tableau Server authentifizieren und ein Token abrufen. Diesen Vorgang können Sie in der Tableau REST-API ausführen. Weitere Informationen finden Sie unter [Anmelden und Abmelden (Authentifizierung)](https://help.tableau.com/current/api/rest_api/en-us/REST/rest_api_concepts_auth.htm) in der REST-API-Hilfe.

Alternativ können Sie sich beim Tableau Server mit Ihren Admin-Zugangsdaten anmelden.

## Schritt 2: Stellen Sie eine GET-Anforderung

Stellen Sie die folgende GET-Anforderung oder fügen Sie die URL in Ihren Browser ein:

http://my\_tableau\_server/api/metadata/v1/control/eventing/status

### Statuswerte aus der Antwort

Die folgenden Werte werden von der Ereignis-API zurückgegeben.

- `contentType` ist der Inhaltstyp, der zuletzt indiziert wurde.
- `queueSize` ist die Anzahl der Elemente in der Indizierungswarteschlange. Je länger die Warteschlange, desto länger kann es dauern, bis Elemente in der Katalog- oder Metadaten-API angezeigt werden. Wenn die Warteschlangenlänge im Laufe der Zeit zunimmt, müssen Sie möglicherweise die Backgrounder-Kapazität anpassen, um die nicht interaktiven Container und den Indizierungsprozess zu unterstützen. Weitere Informationen finden Sie unter [Arbeitsspeicher für nicht interaktive Microservice-Container](https://help.tableau.com/current/server-linux/de-de/dm_catalog_enable.htm#Memory).
- `checkpointCreatedTime` ist die letzte Uhrzeit (UTC), zu der ein Element indiziert wurde. Die Ereignis-API überprüft alle fünf Minuten das letzte indizierte Element.

### Beispielantwort

Die Anforderung gibt JSON-Text zurück. Um den JSON-Text in einem besser lesbarer Format anzuzeigen, können Sie einen JSON-Viewer oder ein Browser-Add-on verwenden.

{        

   "contentType": "PublishedDatasource",

   "queueSize": 312,

   "checkpointCreatedTime": "2020-07-29T23:50:25.763Z"

}