---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e24e35b1eb41e11df40c8b70d111668791975ca0c115a745f469ad86a38f5b6a
title: InsuranceRatePlanLineItem
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-insurancerateplanlineitem.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-insurancerateplanlineitem.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2b733c75f34490c10676c086e8e7446ac0a8d70eddf7b03c70fda8f679d56c45
products:
  - Salesforce Platform
---

# InsuranceRatePlanLineItem

Represents insurance rates information that's provided by carriers specific to employees of certain tiers under certain policy or policy coverage. This object is available in API version 61 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see InsuranceRatePlanLineItem in the *Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`EnrollmentCount`|Enrollment Count|int|9| | | |
|`FeeAmount`|Fee Amount|currency| | |18|2|
|`Id`|Insurance Rate Plan Line Item ID|id| |18| | |
|`InsuranceRatePlanId`|Insurance Rate Plan ID|reference| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Name`|Name|string| |255| | |
|`PremiumAmount`|Premium Amount|currency| | |18|2|
|`PremiumEqvAmount`|Premium Equivalent Amount|currency| | |18|2|
|`Rate`|Rate|currency| | |18|2|
|`RateBasisAmount`|Rate Basis Amount|currency| | |18|2|
|`RateQualifierAmount`|Rate Qualifier Amount|currency| | |18|2|
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`Tier`|Tier|picklist| |40| | |

## InsuranceRatePlanLineItemHistory

History for tracked fields of InsuranceRatePlanLineItem.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Insurance Rate Plan Line Item History ID|id| |18| | |
|`InsuranceRatePlanLineItemId`|Insurance Rate Plan Line Item ID|reference| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

