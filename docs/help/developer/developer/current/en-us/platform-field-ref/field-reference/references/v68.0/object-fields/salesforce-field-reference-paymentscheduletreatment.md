---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 92898a85c5769a497eff374d3d203239355be2a28505a6ae5ba059621be3c0ff
title: PaymentScheduleTreatment
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-paymentscheduletreatment.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-paymentscheduletreatment.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ef6b07565fb0a2fe1f29cf1daa104f916237486f3d42e4a3e55db6a1f6686ce1
products:
  - Salesforce Platform
---

# PaymentScheduleTreatment

Contains configuration information for the payment schedule. This object is available in API version 56.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [PaymentScheduleTreatment](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_paymentscheduletreatment.htm) in the *Billing Guide* and *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Description`|Description|textarea| |1000| | |
|`DueDateWindow`|Due Date Window|int|9| | | |
|`GroupingSource`|Grouping Source|picklist| |255| | |
|`Id`|Payment Schedule Treatment ID|id| |18| | |
|`IsApprovalRequired`|Approval Required|boolean| | | | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Name`|Name|string| |255| | |
|`OwnerId`|Owner ID|reference| |18| | |
|`PaymentPlanTag`|Payment Plan Tag|textarea| |1000| | |
|`PaymentSchedulePolicyId`|Payment Schedule Policy ID|reference| |18| | |
|`Status`|Payment Schedule Treatment Status|picklist| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TriggerSource`|Automation Trigger Source|picklist| |255| | |

## PaymentScheduleTreatmentHistory

History for tracked fields of PaymentScheduleTreatment.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Payment Schedule Treatment History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |
|`PaymentScheduleTreatmentId`|Payment Schedule Treatment ID|reference| |18| | |

## PaymentScheduleTreatmentShare

Sharing for PaymentScheduleTreatment.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*Share](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_share.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AccessLevel`|Custom Object Access|picklist| |40| | |
|`Id`|Custom Object Share ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`ParentId`|Parent ID|reference| |18| | |
|`RowCause`|Row Cause|picklist| |40| | |
|`UserOrGroupId`|User/Group ID|reference| |18| | |

