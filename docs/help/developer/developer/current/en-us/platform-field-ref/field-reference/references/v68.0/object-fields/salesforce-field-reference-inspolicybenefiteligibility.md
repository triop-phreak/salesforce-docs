---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8bc2b9ed31b242da2e1f2a3e02e1d910d0eb9d04b454c3ecfd81b00f5bd47be0
title: InsPolicyBenefitEligibility
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-inspolicybenefiteligibility.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-inspolicybenefiteligibility.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 08f8f28b73943db2576fdd337fb8f0b242962b4ff0cf78c35b13fdeb79e432b0
products:
  - Salesforce Platform
---

# InsPolicyBenefitEligibility

Represents information about insurance eligibility of an employee that belongs to a specific group class. This object is available in API version 61 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see InsPolicyBenefitEligibility in the *Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`GroupClassId`|Group Class ID|reference| |18| | |
|`Id`|Insurance Policy Benefit Eligibility ID|id| |18| | |
|`InsBnftEligDefinitionId`|Insurance Benefit Eligibility Definition ID|reference| |18| | |
|`InsurancePolicyCoverageId`|Insurance Policy Coverage ID|reference| |18| | |
|`InsurancePolicyId`|Insurance Policy ID|reference| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Name`|Name|string| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

## InsPolicyBenefitEligibilityHistory

History for tracked fields of InsPolicyBenefitEligibility.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Insurance Policy Benefit Eligibility History ID|id| |18| | |
|`InsPolicyBenefitEligibilityId`|Insurance Policy Benefit Eligibility ID|reference| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

