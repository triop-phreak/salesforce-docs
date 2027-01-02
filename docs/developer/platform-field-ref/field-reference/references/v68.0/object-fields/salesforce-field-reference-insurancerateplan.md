---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5933a04454b65036cd4e5e8ea9035c68270d205e0ed6ce1bd1bdefd1cd340d1f
title: InsuranceRatePlan
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-insurancerateplan.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-insurancerateplan.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ad7ae3e4843d515c5e231b1e429094b4161c1e67e977e26d7aca5ca112281403
products:
  - Salesforce Platform
---

# InsuranceRatePlan

Represents a rate plan for an employee's insurance. This object is available in API version 61 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see InsuranceRatePlan in the *Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`ExpectedRevenueAmount`|Expected Revenue Amount|currency| | |18|2|
|`Frequency`|Frequency|picklist| |40| | |
|`GeoStateId`|Geo State ID|reference| |18| | |
|`Id`|Insurance Rate Plan ID|id| |18| | |
|`InsurancePolicyCoverageId`|Insurance Policy Coverage ID|reference| |18| | |
|`InsurancePolicyId`|Insurance Policy ID|reference| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Name`|Name|string| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TotalFeeAmount`|Total Fee Amount|currency| | |18|2|
|`TotalPremiumAmount`|Total Premium Amount|currency| | |18|2|
|`TotalPremiumEqvAmount`|Total Premium Equivalent Amount|currency| | |18|2|
|`Type`|Type|picklist| |40| | |

## InsuranceRatePlanHistory

History for tracked fields of InsuranceRatePlan.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Insurance Rate Plan History ID|id| |18| | |
|`InsuranceRatePlanId`|Insurance Rate Plan ID|reference| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

