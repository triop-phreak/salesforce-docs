---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 229a56c7a34d83640a67b4490c5e2b3810519652a1e43d00a03df43d39ac5f7e
title: PaymentScheduleTreatmentDtl
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-paymentscheduletreatmentdtl.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-paymentscheduletreatmentdtl.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9e61c9cbd9a88b6092dbc38f49ced53bc3cb3c3f03e378f86944db58941bf58e
products:
  - Salesforce Platform
---

# PaymentScheduleTreatmentDtl

Contains configuration information for the payment schedule treatment detail. This object is available in API version 56.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [PaymentScheduleTreatmentDtl](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_paymentscheduletreatmentdtl.htm) in the *Billing Guide* and *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DateOffset`|Date Offset|int|9| | | |
|`Description`|Description|textarea| |1000| | |
|`Id`|Payment Schedule Treatment Detail ID|id| |18| | |
|`InstallmentPaymentType`|Installment Payment Type|picklist| |255| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`PaymentMethodSelectionType`|Payment Method Selection Type|picklist| |255| | |
|`PaymentRunMatchingValue`|Payment Run Matching Value|picklist| |40| | |
|`PaymentScheduleTreatmentDetailNumber`|Payment Schedule Treatment Detail Number|string| |255| | |
|`PaymentScheduleTreatmentId`|Payment Schedule Treatment ID|reference| |18| | |
|`Percentage`|Percentage|percent| | |3|0|
|`ProcessingDateReference`|Processing Date Reference|picklist| |255| | |
|`PymtSchdDistributionMethodId`|Payment Schedule Distribution Method ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

## PaymentScheduleTreatmentDtlHistory

History for tracked fields of PaymentScheduleTreatmentDtl.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Payment Schedule Treatment Detail History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |
|`PaymentScheduleTreatmentDtlId`|Payment Schedule Treatment Detail ID|reference| |18| | |

