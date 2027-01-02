---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fb3264a144668972b194ca1938b392b2c1d7ac14f695da0912821bb0f7eac59a
title: ActionableListFilterCondition
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-actionablelistfiltercondition.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-actionablelistfiltercondition.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5ee82b1fbed93dcae8b04239e22209ce6ad9b1d45de58274177ff15e7cf04043
products:
  - Salesforce Platform
---

# ActionableListFilterCondition

Represents the filter condition for including or excluding data from the dataset associated with the actionable list. This object is available in API version 59.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see ActionableListFilterCondition in the *Industries Common Resources Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ActionableListDatasetColumnId`|Actionable List Dataset Column ID|reference| |18| | |
|`ActionableListFilterCritId`|Actionable List Filter Criteria ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataDomain`|Data Domain|picklist| |255| | |
|`Id`|Actionable List Filter Condition ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Name`|Name|string| |255| | |
|`Operator`|Operator|picklist| |255| | |
|`SequenceNumber`|Sequence Number|int|9| | | |
|`SourceColumnApiName`|Source Column API Name|string| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`Value`|Value|textarea| |32000| | |

