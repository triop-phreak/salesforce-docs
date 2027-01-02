---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f2afebb7fd682345111aaa62033ffed52dc4a2b4de2240de78160cb81de09529
title: FlowOrchestrationEvent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-floworchestrationevent.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-floworchestrationevent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c83c5c438446cc867863eddd44812b14b0f600a0c6becffb3d7b76fe82ed584a
products:
  - Salesforce Platform
---

# FlowOrchestrationEvent

Notifies subscribers that a paused instance of an orchestration is ready to be resumed. This object is available in API version 53.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see FlowOrchestrationEvent in the *Platform Events Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`EventPayload`|Event Payload|textarea| |32768| | |
|`EventUuid`|Event UUID|string| |36| | |
|`OrchestrationInstanceId`|Orchestration Run ID|string| |18| | |
|`ReplayId`|Replay ID|string| |1000| | |
|`StepInstanceId`|Orchestration Step Run ID|string| |18| | |
|`StepStatus`|Step Status|picklist| |255| | |

