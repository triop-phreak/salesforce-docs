---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5890ad317e5faa434e746418de373d9a8c1cd091676eb9b2b06e8157f3009506
title: BriefcaseRule
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-briefcaserule.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-briefcaserule.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2d8b0e04a6d0582a468d12bae08238bc4d971ab80937be773bf4fa89d0186fec
products:
  - Salesforce Platform
---

# BriefcaseRule

Represents a rule that specifies records for a briefcase definition. This object is available in API version 50.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [BriefcaseRule](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_briefcaserule.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`BriefcaseId`|Briefcase Definition ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`FilterLogic`|Filter Logic|string| |255| | |
|`Id`|Briefcase Rule ID|id| |18| | |
|`IsAscendingOrder`|Ascending|boolean| | | | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`OptionsIsRelatedFilesRule`|IsRelatedFilesRule|boolean| | | | |
|`OrderBy`|Order By|picklist| |255| | |
|`ParentRuleId`|Briefcase Rule ID|reference| |18| | |
|`QueryScope`|Scope|picklist| |255| | |
|`RecordLimit`|Limit|int|9| | | |
|`RelationshipField`|Custom Field Definition ID|picklist| |255| | |
|`RelationshipType`|Relationship Type|picklist| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TargetEntity`|Target Object|picklist| |255| | |

