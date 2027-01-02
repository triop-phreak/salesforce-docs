---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d7e438b61427164e8ff480022c5af46daca59835731c711a502a08dd8e560136
title: BillingMilestonePlanItem
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-billingmilestoneplanitem.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-billingmilestoneplanitem.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cd132bba731a97a58d304e7a1fe3457a162c96ac92cadb8007b1b655235c3c74
products:
  - Salesforce Platform
---

# BillingMilestonePlanItem

Represents a specific billing milestone within the billing milestone plan that’s used to manage and track billing based on the completion of certain deliverables or stages. This object is available in API version 63.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see BillingMilestonePlanItem in the *Billing Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`BillingMilestonePlanId`|Billing Milestone Plan ID|reference| |18| | |
|`BillingScheduleGroupId`|Billing Schedule Group ID|reference| |18| | |
|`CommencementDate`|Milestone Commencement Trigger|picklist| |255| | |
|`CommencementDateOffset`|Milestone Commencement Offset|int|9| | | |
|`CommencementDateOffsetUnit`|Milestone Commencement Offset Unit|picklist| |255| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Description`|Description|string| |255| | |
|`FlatAmount`|Flat Amount|currency| | |18|2|
|`Id`|Billing Milestone Plan Item ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsMilestoneAccomplished`|Milestone accomplished|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`MilestoneAccomplishmentDate`|Milestone Accomplishment Date|date| | | | |
|`MilestoneAmount`|Milestone Amount|currency| | |18|2|
|`MilestoneAmountDerived`|Milestone Amount Derived|double| | |18|2|
|`MilestoneType`|Milestone Type|picklist| |255| | |
|`Name`|Name|string| |255| | |
|`Percentage`|Percentage|percent| | |5|2|
|`ServicePeriodEnd`|Service Period End|picklist| |255| | |
|`ServicePeriodStart`|Service Period Start|picklist| |255| | |
|`Status`|Status|picklist| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`Type`|Distribution Method|picklist| |255| | |

## BillingMilestonePlanItemFeed

Feed tracking for BillingMilestonePlanItem.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*Feed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`BestCommentId`|Best Comment ID|reference| |18| | |
|`Body`|Body|textarea| |10000| | |
|`CommentCount`|Comment Count|int|9| | | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Id`|Feed Item ID|id| |18| | |
|`InsertedById`|InsertedBy ID|reference| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsRichText`|Is Rich Text|boolean| | | | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LikeCount`|Like Count|int|9| | | |
|`LinkUrl`|Link Url|url| |1000| | |
|`NetworkScope`|Network Scope|picklist| |40| | |
|`ParentId`|Parent ID|reference| |18| | |
|`RelatedRecordId`|Related Record ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`Title`|Title|string| |255| | |
|`Type`|Feed Item Type|picklist| |40| | |
|`Visibility`|Visibility|picklist| |40| | |

## BillingMilestonePlanItemHistory

History for tracked fields of BillingMilestonePlanItem.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`BillingMilestonePlanItemId`|Billing Milestone Plan Item ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Billing Milestone Plan Item History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

