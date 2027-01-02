---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 500b79a7b014ec9cc6503a4aa904c0641426192ae2f3b1ad9d693aaccc1b1695
title: ActionableListDefFltrCond
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-actionablelistdeffltrcond.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-actionablelistdeffltrcond.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a60b3fa0db14292582cfd3f62733b86a37119745e3019b7f6b91b32d7d3bb132
products:
  - Salesforce Platform
---

# ActionableListDefFltrCond

Represents the filter condition for including or excluding data from the dataset associated with the actionable list definition. This object is available in API version 60.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see ActionableListDefFltrCond in the *Industries Common Resources Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ActionableListDatasetColumnId`|Actionable List Dataset Column ID|reference| |18| | |
|`ActionableListDefFltrCritId`|Actionable List Definition Filter Criteria ID|reference| |18| | |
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

