---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3955851c765692dcf6f36a7f307129d21f16b1083a54e35d4999a7af5cc10655
title: InsuranceContributionPlan
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-insurancecontributionplan.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-insurancecontributionplan.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 43c3255f583aa88a09735c2e29f146f6e87687983f534344ca42e1028a1f1511
products:
  - Salesforce Platform
---

# InsuranceContributionPlan

Represents all contributions made by an employee towards their insurance policy or insurance policy coverage. This object is available in API version 61 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see InsuranceContributionPlan in the *Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AdditionalInformation`|Additional Information|string| |255| | |
|`ContributionFrequency`|Contribution Frequency|picklist| |40| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Id`|Insurance Contribution Plan ID|id| |18| | |
|`InsurancePolicyCoverageId`|Insurance Policy Coverage ID|reference| |18| | |
|`InsurancePolicyId`|Insurance Policy ID|reference| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsNonContributory`|Is Non-Contributory|boolean| | | | |
|`IsPreTax`|Is Pre-Tax|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Name`|Name|string| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

## InsuranceContributionPlanHistory

History for tracked fields of InsuranceContributionPlan.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Insurance Contribution Plan History ID|id| |18| | |
|`InsuranceContributionPlanId`|Insurance Contribution Plan ID|reference| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

