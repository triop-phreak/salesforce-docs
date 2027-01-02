---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3110d1b79b79d4e6f733de02b3054ea1c87cbefe4046494c6775922ac84f4da1
title: SalesAgreementProductSchedule
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-salesagreementproductschedule.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-salesagreementproductschedule.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9b10bb65c2d776dfd1daf8ca060498459c21141c56ab1ccb47c0507a04c18074
products:
  - Salesforce Platform
---

# SalesAgreementProductSchedule

Represents the quantity or amount and the pricing information of a product or category for a particular schedule of the sales agreement.

For more information, see SalesAgreementProductSchedule in the *Manufacturing Cloud Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ActualAmount`|Actual Amount|currency| | |18|0|
|`ActualQuantity`|Actual Quantity|int|9| | | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DerivedPlannedAmount`|Planned Amount|currency| | |18|2|
|`DiscountPercentage`|Discount Percentage|percent| | |5|2|
|`EndDate`|End Date|date| | | | |
|`ForecastedAmount`|Forecasted Amount|currency| | |18|0|
|`ForecastedQuantity`|Forecasted Quantity|int|9| | | |
|`Id`|Sales Agreement Product Schedule ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsUnderRevision`|Under Revision|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Name`|Name|string| |255| | |
|`PlannedAmount`|Planned Amount|currency| | |18|2|
|`PlannedQuantity`|Planned Quantity|int|9| | | |
|`ProposedDerivedPlannedAmount`|Proposed Derived Planned Amount|currency| | |18|2|
|`ProposedDiscountPercentage`|Proposed Discount Percentage|percent| | |5|2|
|`ProposedPlannedAmount`|Proposed Planned Amount|currency| | |18|2|
|`ProposedPlannedQuantity`|Proposed Planned Quantity|int|9| | | |
|`ProposedSalesPrice`|Proposed Sales Price|currency| | |18|2|
|`SalesAgreementProductId`|Sales Agreement Product ID|reference| |18| | |
|`SalesPrice`|Sales Price|currency| | |18|2|
|`StartDate`|Start Date|date| | | | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

## SalesAgreementProductScheduleFeed

Feed tracking for SalesAgreementProductSchedule.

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

## SalesAgreementProductScheduleHistory

History for tracked fields of SalesAgreementProductSchedule.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Sales Agreement Product Schedule History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |
|`SalesAgreementProductScheduleId`|Sales Agreement Product Schedule ID|reference| |18| | |

