---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f373785a6d25aa4aa66bea0c2953fff3f0056db1684700fa596f7a880596cdd1
title: ActionPlanTemplateVersion
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-actionplantemplateversion.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-actionplantemplateversion.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2ff0fec8e009b995ca7d646b09757a0ef128ebac40f3e80a219016e95e417aa0
products:
  - Salesforce Platform
---

# ActionPlanTemplateVersion

Represents the version of an action plan template. This object is available in API version 44.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [ActionPlanTemplateVersion](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_actionplantemplateversion.htm) in the *Agentforce Life Sciences Developer Guide*, *Object Reference for the Salesforce Platform*, and *Public Sector Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ActionPlanTemplateId`|Action Plan Template ID|reference| |18| | |
|`ActivationDateTime`|Activation Date|datetime| | | | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Id`|Action Plan Template Version ID|id| |18| | |
|`InactivationDateTime`|Inactivation Date|datetime| | | | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Name`|Version Name|string| |255| | |
|`Status`|Status|picklist| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`Version`|Version Number|int|2| | | |

