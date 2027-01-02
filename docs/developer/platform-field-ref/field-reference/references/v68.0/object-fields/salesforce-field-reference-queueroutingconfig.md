---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e466b30daf2adc78c3baf73bad6b7b2faefd557fd3b9590e92e84abc946d328f
title: QueueRoutingConfig
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-queueroutingconfig.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-queueroutingconfig.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a9cbbd63af9b6c36f943feb9e0694d501cccb9ae57c9a5bb6d143a1ad885e038
products:
  - Salesforce Platform
---

# QueueRoutingConfig

Represents the settings that determine how work items are routed to agents. This object is available in API version 32.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [QueueRoutingConfig](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_queueroutingconfig.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CapacityPercentage`|Percentage of Capacity|percent| | |5|2|
|`CapacityWeight`|Units of Capacity|double| | |10|2|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DeveloperName`|Developer Name|string| |80| | |
|`DropAdditionalSkillsTimeout`|Drop Additional Skills Time-Out (seconds)|int|9| | | |
|`Id`|Routing Configuration ID|id| |18| | |
|`IsAttributeBased`|Use with Skills-Based Routing Rules|boolean| | | | |
|`IsDeleted`|Deleted|boolean| | | | |
|`Language`|Master Language|picklist| |40| | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`MasterLabel`|Routing Configuration Name|string| |80| | |
|`OverflowAssigneeId`|OverflowAssignee ID|reference| |18| | |
|`PushTimeout`|Push Time-Out (seconds)|int|9| | | |
|`RoutingModel`|Routing Model|picklist| |255| | |
|`RoutingPriority`|Routing Priority|int|9| | | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

