---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 98696fafcbdf59efc68ddb2902f6827952c6f52a2e412a1e9c7c660c824e6b08
title: ActionPlanItem
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-actionplanitem.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-actionplanitem.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4d97b1f38e4c8a2b290f070427e9cfe07a889a4b876f7b1cab5da826d143a2fb
products:
  - Salesforce Platform
---

# ActionPlanItem

Represents the instance of an action plan item.This object is available in API version 44.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [ActionPlanItem](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_actionplanitem.htm) in the *Agentforce Life Sciences Developer Guide*, *Object Reference for the Salesforce Platform*, and *Public Sector Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ActionPlanId`|Action Plan ID|reference| |18| | |
|`ActionPlanTemplateItemId`|Action Plan Template Item ID|reference| |18| | |
|`AssignedToId`|Assigned To ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DependencyStatus`|Dependency Status|picklist| |255| | |
|`DisplayOrder`|Display Order|int|9| | | |
|`Id`|Action Plan Item ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsRequired`|Required|boolean| | | | |
|`ItemEntityType`|Item Entity Type|picklist| |255| | |
|`ItemId`|Action Plan Item ID|reference| |18| | |
|`ItemState`|Action Plan Item State|picklist| |255| | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`Name`|Action Plan Item Name|string| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

