---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ab5cd6dbf5cf08570b6f9bd1c2042ad267ffb30b9a6b84d84042e7d4323669c0
title: BillingTreatmentItem
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-billingtreatmentitem.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-billingtreatmentitem.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5754a64d5ffecfb61df84c4c1fbfd3405129a24e487026142ff929de67e50527
products:
  - Salesforce Platform
---

# BillingTreatmentItem

A billing treatment item defines how the order item's total amount is distributed into billing schedules over the course of the order item's lifecycle. In the Subscription Management pilot, billing treatments must have only one billing treatment item, so that the billing treatment item covers 100% of the order item's total value. This object is available in API version 55.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [BillingTreatmentItem](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_billingtreatmentitem.htm) in the *Billing Guide* and *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`BillingTreatmentId`|Billing Treatment ID|reference| |18| | |
|`BillingType`|Billing Type|picklist| |255| | |
|`Controller`|Controller|picklist| |255| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Description`|Description|textarea| |1000| | |
|`FlatAmount`|Flat Amount|currency| | |18|0|
|`Handling0Amount`|Zero Amount Behavior|picklist| |255| | |
|`Id`|Billing Treatment Item ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`MilestoneStartDate`|Milestone Commencement Trigger|picklist| |255| | |
|`MilestoneStartDateOffset`|Milestone Commencement Offset|int|9| | | |
|`MilestoneStartDateOffsetUnit`|Milestone Commencement Offset Unit|picklist| |255| | |
|`MilestoneType`|Milestone Type|picklist| |255| | |
|`Name`|Name|string| |255| | |
|`Percentage`|Percentage|percent| | |3|0|
|`ProcessingOrder`|Processing Order|int|9| | | |
|`Sequencing`|Sequencing|picklist| |255| | |
|`Status`|Status|picklist| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`Type`|Type|picklist| |255| | |

## BillingTreatmentItemHistory

History for tracked fields of BillingTreatmentItem.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`BillingTreatmentItemId`|Billing Treatment Item ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Billing Treatment Item History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

