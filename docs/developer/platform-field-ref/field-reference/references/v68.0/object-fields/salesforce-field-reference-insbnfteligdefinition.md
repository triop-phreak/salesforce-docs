---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a045cbe2827915d7dd56e32c536872ed267717f3c63e0e254bd8643fea13ecff
title: InsBnftEligDefinition
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-insbnfteligdefinition.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-insbnfteligdefinition.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3079521923490c589c4dd17f3930b768681a672f7bf667853ee027e920652794
products:
  - Salesforce Platform
---

# InsBnftEligDefinition

Represents employee eligibility information for a benefit that's offered by an employer. This object is available in API version 61 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see InsBnftEligDefinition in the *Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AccountId`|Account ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`EffectiveFromDate`|Effective From Date|date| | | | |
|`EffectiveToDate`|Effective To Date|date| | | | |
|`EligibilityInitiationType`|Eligibility Initiation Type|picklist| |40| | |
|`EligibilityTerminationType`|Eligibility Termination Type|picklist| |40| | |
|`EmployeeType`|Employee Type|picklist| |40| | |
|`Id`|Insurance Benefit Eligibility Definition ID|id| |18| | |
|`IsChildEligible`|Child Eligible|boolean| | | | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsPartnerEligible`|Partner Eligible|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Name`|Name|string| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

## InsBnftEligDefinitionHistory

History for tracked fields of InsBnftEligDefinition.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Insurance Benefit Eligibility Definition History ID|id| |18| | |
|`InsBnftEligDefinitionId`|Insurance Benefit Eligibility Definition ID|reference| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

