---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c0f35062e8901ace9847e7a687c2252d88a40d1479c8681f683c696a6dc0b455
title: ActionableListFilterCriteria
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-actionablelistfiltercriteria.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-actionablelistfiltercriteria.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 301453d076168aa080fea33a6fd4ab18fd360063f817f70e6308f09f44e5f46a
products:
  - Salesforce Platform
---

# ActionableListFilterCriteria

Represents a logical expression containing filter conditions to include or exclude data from the dataset that's associated with the actionable list. This object is available in API version 65.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see ActionableListFilterCriteria in the *Agentforce Life Sciences Developer Guide* and *Industries Common Resources Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ActionableListId`|Actionable List ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`FilterLogic`|Filter Logic|string| |255| | |
|`Id`|Actionable List Filter Criteria ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Name`|Name|string| |255| | |
|`SourceType`|Source Type|picklist| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

