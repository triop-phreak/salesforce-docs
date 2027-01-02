---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1474fdfd989fa3329af287356136efe6416ce5d6803e14dbb7c24b8862677416
title: ActionPlanTemplateItem
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-actionplantemplateitem.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-actionplantemplateitem.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1e8d2900def8f50a34b516ee7739890518580443cb7bc6c25b4b3e278d91d2f9
products:
  - Salesforce Platform
---

# ActionPlanTemplateItem

Represents the instance of an item on an action plan template version. This object is available in API version 44.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [ActionPlanTemplateItem](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_actionplantemplateitem.htm) in the *Agentforce Health Developer Guide*, *Agentforce Life Sciences Developer Guide*, *Object Reference for the Salesforce Platform*, and *Public Sector Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ActionPlanTemplateVersionId`|Action Plan Template Version ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DisplayOrder`|Display Order|int|9| | | |
|`Id`|Action Plan Template Item ID|id| |18| | |
|`IsActive`|Is Active|boolean| | | | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsRequired`|Required|boolean| | | | |
|`ItemEntityType`|Item Entity Type|picklist| |255| | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Name`|Item Name|string| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`UniqueName`|Unique Name|string| |80| | |

