---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d1640a1da00be50f6440ce91be7daecc94d8b7a7ea7037ba7d58a34fab2a27fd
title: DecisionTblDatasetParameter
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-decisiontbldatasetparameter.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-decisiontbldatasetparameter.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 20cbde6ad0fc528b00b9d2ae54e3b89eb7a0ffb696cf64c91c56a6d07b96cf94
products:
  - Salesforce Platform
---

# DecisionTblDatasetParameter

Represents the mapping between the decision table input fields and the fields of the different source objects in the dataset link. This mapping allows the decision table to know which field values from the source objects must be evaluated by the input fields of the decision table.

For more information, see DecisionTblDatasetParameter in the *Industries Common Resources Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DatasetFieldName`|Dataset Field Name|string| |120| | |
|`DatasetSourceObject`|Dataset Source Object|string| |120| | |
|`DecisionTableDatasetLinkId`|Decision Table Payload ID|reference| |18| | |
|`DecisionTableParameterId`|Decision Table Parameter ID|reference| |18| | |
|`Id`|Decision Table Dataset Parameter ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

