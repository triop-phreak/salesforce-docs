---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ce45d7c4a3a69767545abb3a27032ca2302a83151b41ffa014a8f108d5e07619
title: SchedulingRuleParameter
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-schedulingruleparameter.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-schedulingruleparameter.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4e9cf4ba35c13a346d4e27f07a11a16963d45b5db2081ad54fda9a3896bd79bb
products:
  - Salesforce Platform
---

# SchedulingRuleParameter

Represents scheduling rule parameters associated with a scheduling rule. This object is available in API version 52.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [SchedulingRuleParameter](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_schedulingruleparameter.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Id`|Scheduling Rule Parameter ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`SchedulingParameterKey`|Key|picklist| |255| | |
|`SchedulingRuleId`|Scheduling Rule ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`Value`|Value|string| |255| | |

