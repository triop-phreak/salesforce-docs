---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5d2daa27f0007a82fe55a44632076e5469038151ac7593f22edfc1e54a32280e
title: MilestoneType
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-milestonetype.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-milestonetype.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d63627cb56fd2715297a559f470bea4f6b50fedd396aff8f0ea5bb3ec18d6806
products:
  - Salesforce Platform
---

# MilestoneType

Represents a milestone (required step in a customer support process). This object is available in API version 18.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [MilestoneType](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_milestonetype.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Description`|Description|textarea| |255| | |
|`Id`|Milestone ID|id| |18| | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`Name`|Name|string| |80| | |
|`RecurrenceType`|Recurrence Type|picklist| |40| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

