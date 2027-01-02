---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c32b4aa7a6149bf58f4b9dbbd1c9adb4f1a364fef9e51de67044f1ee25d3c246
title: InsuranceRatePlanCommission
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-insurancerateplancommission.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-insurancerateplancommission.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b25aee6929cb33afc5cecc5363f5659d43c784717c5e4df4c27c5e45c35fec4f
products:
  - Salesforce Platform
---

# InsuranceRatePlanCommission

Represents the commission details for the insurance rate plan. This object is available in API version 62 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see InsuranceRatePlanCommission in the *Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AmountEndRange`|Amount End Range|currency| | |18|2|
|`AmountStartRange`|Amount Start Range|currency| | |18|2|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Fee`|Fee|currency| | |18|0|
|`FeePercent`|Fee Percent|percent| | |16|2|
|`Id`|Insurance Rate Plan Commission ID|id| |18| | |
|`InsuranceRatePlanId`|Insurance Rate Plan ID|reference| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Name`|Name|string| |255| | |
|`NumberEndRange`|Number End Range|int|9| | | |
|`NumberStartRange`|Number Start Range|int|9| | | |
|`PremiumPercent`|Premium Percent|percent| | |16|2|
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`Type`|Type|picklist| |40| | |

## InsuranceRatePlanCommissionHistory

History for tracked fields of InsuranceRatePlanCommission.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Insurance Rate Plan Commission History ID|id| |18| | |
|`InsuranceRatePlanCommissionId`|Insurance Rate Plan Commission ID|reference| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

