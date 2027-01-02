---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2e826785ea8f68cc203b6a1b9cda4e44d7c58d9dc4aa73b448c34173b5263fc8
title: ContextPersistenceEvent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-contextpersistenceevent.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-contextpersistenceevent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f938163246f71366353205b505fa0f881fb035f046b3c1e596869ba10d2f1ba9
products:
  - Salesforce Platform
---

# ContextPersistenceEvent

Notifies subscribers when the Context Persistence event, initiated by the Context Persistence API has completed its execution. This event is designed to inform customers/clients about the success or failure of their Context Persistence request. This object is available in API version 59.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see ContextPersistenceEvent in the *Industries Common Resources Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CorrelationIdentifier`|Correlation Identifier|string| |80| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`EventUuid`|Event UUID|string| |36| | |
|`HasErrors`|Has Errors|boolean| | | | |
|`ReplayId`|Replay ID|string| |1000| | |
|`RequestIdentifier`|Request Identifier|string| |80| | |

