---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e9853fd058523bc3a7a657098523a3429dd164ceab5af56893463aa5262e9e43
title: InsContributionPlnLineItem
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-inscontributionplnlineitem.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-inscontributionplnlineitem.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 72659556d6f005e0b73ad9ddb20b690d6952c3935f0d22c6dd2d712f07d7ea28
products:
  - Salesforce Platform
---

# InsContributionPlnLineItem

Represents information about each contribution made by an employee towards their insurance. This object is available in API version 61 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see InsContributionPlnLineItem in the *Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`Amount`|Amount|currency| | |16|2|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Id`|Insurance Contribution Plan Line Item ID|id| |18| | |
|`InsuranceContributionPlanId`|Insurance Contribution Plan ID|reference| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Name`|Name|string| |255| | |
|`PremiumPercent`|Premium Percent|percent| | |16|2|
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`Tier`|Tier|picklist| |40| | |

## InsContributionPlnLineItemHistory

History for tracked fields of InsContributionPlnLineItem.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Insurance Contribution Plan Line Item History ID|id| |18| | |
|`InsContributionPlnLineItemId`|Insurance Contribution Plan Line Item ID|reference| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

