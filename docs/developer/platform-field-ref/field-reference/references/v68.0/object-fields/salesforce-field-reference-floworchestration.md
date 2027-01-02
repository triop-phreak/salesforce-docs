---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5898a5e9206cc8131818361ce4547d2e8976e81497ae94f9738e54b5c0e83bbc
title: FlowOrchestration
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-floworchestration.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-floworchestration.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4e5300c904ee62b77c8b4cc527f1a48e592e89667182a417de269df24dcf1955
products:
  - Salesforce Platform
---

# FlowOrchestration

Represents the details of an orchestration definition. This object is available in API version 62.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [FlowOrchestration](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_floworchestration.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ActiveVersionId`|Orchestration Version ID|reference| |18| | |
|`ApiName`|API Name|string| |255| | |
|`ApiVersion`|API Version|int|9| | | |
|`AverageRunTime`|Average Run Time|int|9| | | |
|`CompletionRate`|Completion Rate|percent| | |3|0|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`Description`|Description|textarea| |65535| | |
|`FailedRunCount`|Failed Run Count|int|9| | | |
|`Id`|Orchestration ID|id| |18| | |
|`InstalledPackageName`|Package Name|string| |255| | |
|`IsCitizenEnabled`|Citizen Enabled|boolean| | | | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsOverridable`|Overridable|boolean| | | | |
|`IsTemplate`|Template|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`ManageableState`|Package State|picklist| |255| | |
|`Name`|Orchestration Label|string| |255| | |
|`NamespacePrefix`|Orchestration Namespace|string| |40| | |
|`OrchestrationDefinition`|Orchestration Definition|string| |15| | |
|`OrchestrationLabel`|Orchestration Label|string| |255| | |
|`OrchestrationType`|Orchestration Type|picklist| |255| | |
|`OverriddenById`|Orchestration ID|reference| |18| | |
|`OverriddenOrchestrationId`|Orchestration ID|reference| |18| | |
|`RunCount`|Run Count|int|9| | | |
|`SourceTemplateId`|Orchestration ID|reference| |18| | |
|`Status`|Status|picklist| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TriggerType`|Trigger Type|picklist| |255| | |

