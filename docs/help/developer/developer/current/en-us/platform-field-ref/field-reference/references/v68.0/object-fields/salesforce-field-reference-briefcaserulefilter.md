---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ba475f9fa47b1408abe23d550bee15524899c2f6aa567cfa0205ea3b6df176f7
title: BriefcaseRuleFilter
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-briefcaserulefilter.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-briefcaserulefilter.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bb8aadb32e4fe6f3e4aecbfe853a597e3503782bf72e90eae67cc46e00ad87e4
products:
  - Salesforce Platform
---

# BriefcaseRuleFilter

Represents a filter criteria for a briefcase rule. This object is available in API version 50.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [BriefcaseRuleFilter](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_briefcaserulefilter.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`BriefcaseRuleId`|Briefcase Rule ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`FilterOperator`|Operator|picklist| |255| | |
|`FilterSeqNumber`|Filter Sequence Number|int|9| | | |
|`FilterValue`|Value|string| |255| | |
|`Id`|Briefcase Rule Filter ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TargetEntityField`|Field|picklist| |255| | |

