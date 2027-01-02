---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: acd50f58c28bdcaf36c9a1350bfadf93533c62479710d071208462673e745df8
title: MatchingRuleItem
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-matchingruleitem.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-matchingruleitem.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2ba39034fe2165572642e08ec8e2ca2e67317c774fafa90fbd86be6ea9ab56c0
products:
  - Salesforce Platform
---

# MatchingRuleItem

Represents criteria used by a matching rule to identify duplicate records. This object is available in API version 33.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [MatchingRuleItem](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_matchingruleitem.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`BlankValueBehavior`|Blank Value Behavior|picklist| |255| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Field`|Field|picklist| |255| | |
|`Id`|Matching Rule Item ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`MatchingMethod`|Custom Object Definition ID|picklist| |255| | |
|`MatchingRuleId`|Matching Rule ID|reference| |18| | |
|`SortOrder`|Sort Order|int|9| | | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

