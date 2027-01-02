---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: aff83f92f54eeaa4d011644b87432b31da9ea28fb39d4563f01840c6a0e82515
title: DatasetExportEvent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-datasetexportevent.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-datasetexportevent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 03ab938cf37c949027379f15e51dcfb979851f1a71ccf16f24732ad8c17741d1
products:
  - Salesforce Platform
---

# DatasetExportEvent

Notifies subscribers on the export of an Analytics dataset. This object is available in API version 41.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see DatasetExportEvent in the *Platform Events Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataflowInstanceId`|Dataflow Instance Id|string| |18| | |
|`DatasetExportId`|Dataset Export ID|string| |18| | |
|`EventUuid`|Event UUID|string| |36| | |
|`Message`|Message|string| |255| | |
|`Owner`|Owner|string| |18| | |
|`PublisherInfo`|Publisher Info|string| |1000| | |
|`PublisherType`|Publisher Type|picklist| |255| | |
|`ReplayId`|Replay ID|string| |1000| | |
|`Status`|Status|picklist| |255| | |

