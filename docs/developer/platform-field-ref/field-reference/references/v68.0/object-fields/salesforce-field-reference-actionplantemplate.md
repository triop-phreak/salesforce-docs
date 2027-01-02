---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: dfea0a9563f2758037de8086fc227f44c6477cb41b1a3ac948bc6103eecf5164
title: ActionPlanTemplate
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-actionplantemplate.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-actionplantemplate.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9f1d623eba53cc08bf26bbd8f3505de5355fc6979a06aae90666b319fe84a084
products:
  - Salesforce Platform
---

# ActionPlanTemplate

Represents the instance of an action plan template. This object is available in API version 44.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [ActionPlanTemplate](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_actionplantemplate.htm) in the *Agentforce Health Developer Guide*, *Agentforce Life Sciences Developer Guide*, *Education Cloud Developer Guide*, *Emergency Response Management Object Reference*, *Object Reference for the Salesforce Platform*, and *Public Sector Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ActionPlanType`|Action Plan Type|picklist| |255| | |
|`Category`|Category|picklist| |40| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Description`|Description|textarea| |255| | |
|`EstimatedCompletionDays`|Estimated Completion Days|int|9| | | |
|`FileBasedTemplatePath`|File Based Template Path|string| |255| | |
|`Id`|Action Plan Template ID|id| |18| | |
|`IsAdHocItemCreationEnabled`|Let users add items to action plans|boolean| | | | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Name`|Name|string| |255| | |
|`OwnerId`|Owner ID|reference| |18| | |
|`ProcessType`|Process Type|picklist| |40| | |
|`SourceType`|Source Type|picklist| |40| | |
|`Status`|Status|picklist| |255| | |
|`Subcategory`|Subcategory|picklist| |40| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TargetEntityType`|Target Object|picklist| |255| | |
|`UniqueName`|Unique Name|string| |80| | |
|`Version`|Version|string| |255| | |

## ActionPlanTemplateShare

Sharing for ActionPlanTemplate.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*Share](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_share.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AccessLevel`|Custom Object Access|picklist| |40| | |
|`Id`|Custom Object Share ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`ParentId`|Parent ID|reference| |18| | |
|`RowCause`|Row Cause|picklist| |40| | |
|`UserOrGroupId`|User/Group ID|reference| |18| | |

