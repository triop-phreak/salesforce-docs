---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4130579ece35983ade0b326ab926cb7fd6d123c4a5938cfb0106240c25dcff68
title: FlowOrchestrationVersion
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-floworchestrationversion.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-floworchestrationversion.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 40f0ba2b547f601c73a64aaad02a9637ade86c7b13640e035a071a316aaf2763
products:
  - Salesforce Platform
---

# FlowOrchestrationVersion

Represents the version of an orchestration. This object is available in API version 62.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [FlowOrchestrationVersion](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_floworchestrationversion.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ActivatedById`|User ID|reference| |18| | |
|`ActivatedDate`|Activated Date|datetime| | | | |
|`ApiVersion`|API Version|double| | |18|1|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`Description`|Description|textarea| |65535| | |
|`FlowOrchestrationId`|Orchestration ID|reference| |18| | |
|`Id`|Orchestration Version ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsOverridable`|Overridable|boolean| | | | |
|`IsTemplate`|Template|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Name`|Orchestration Version Name|string| |255| | |
|`OrchestrationType`|Orchestration Type|picklist| |255| | |
|`OverriddenById`|Orchestration ID|reference| |18| | |
|`OverriddenOrchestrationId`|Orchestration ID|reference| |18| | |
|`RunInMode`|Run in Mode|picklist| |255| | |
|`SourceTemplateId`|Orchestration ID|reference| |18| | |
|`Status`|Status|picklist| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TriggerObjectOrEventLabel`|Triggering Object or Platform Event Label|string| |255| | |
|`VersionNumber`|Version Number|int|9| | | |

