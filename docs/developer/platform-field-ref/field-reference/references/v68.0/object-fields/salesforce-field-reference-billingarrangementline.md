---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b4bf09154419adc1e9c9940af910e0351f428a9d89ba21d4cdf5129c7b59a506
title: BillingArrangementLine
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-billingarrangementline.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-billingarrangementline.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2c8a2865481e484bfe0296cb8db0f445249a48903687535a9a392ffba0096098
products:
  - Salesforce Platform
---

# BillingArrangementLine

Represents the billing account, billing profile, and the percentage of billing amount to be invoiced. Each billing arrangement line results in a separate invoice addressed to the selected billing account. This object is available in API version 66.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see BillingArrangementLine in the *Billing Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AccountId`|Account ID|reference| |18| | |
|`BillingAccountId`|Billing Account ID|reference| |18| | |
|`BillingArrangementId`|Billing Arrangement ID|reference| |18| | |
|`BillingArrangementLineName`|Name|string| |255| | |
|`BillingPercentage`|Billing Percentage|double| | |18|2|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Id`|Billing Arrangement Line ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`PercentageInternal`|Internal Percentage|double| | |18|2|
|`ShouldBillRemainder`|Remainder|boolean| | | | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`VersionNumber`|Version Number|int|9| | | |

## BillingArrangementLineHistory

History for tracked fields of BillingArrangementLine.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`BillingArrangementLineId`|Billing Arrangement Line ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Billing Arrangement Line History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

