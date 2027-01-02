---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e8261f5c2f55b240795d4468f476a358f30d3e668f5fa441982490358f448204
title: SalesAgreementProduct
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-salesagreementproduct.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-salesagreementproduct.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: dbe803eb763ea46884bddd8d2a0d660e966c86ce91c99c62ca92e3ae93bcdfd3
products:
  - Salesforce Platform
---

# SalesAgreementProduct

Represents the total quantity or amount and the default pricing information of a product or category across the total time period of the sales agreement.

For more information, see SalesAgreementProduct in the *Manufacturing Cloud Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DiscountPercentage`|Discount Percentage|percent| | |5|2|
|`Id`|Sales Agreement Product ID|id| |18| | |
|`InitialPlannedAmount`|Initial Planned Amount|currency| | |18|2|
|`InitialPlannedQuantity`|Initial Total Quantity|int|9| | | |
|`IsAddedAfterActivation`|Added After Activation|boolean| | | | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsUnderRevision`|Under Revision|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`ListPrice`|List Price|currency| | |18|2|
|`Name`|Name|string| |255| | |
|`PricebookEntryId`|Price Book Entry ID|reference| |18| | |
|`ProductCategoryId`|Category ID|reference| |18| | |
|`ProductId`|Product ID|reference| |18| | |
|`SalesAgreementId`|Sales Agreement ID|reference| |18| | |
|`SalesPrice`|Sales Price|currency| | |18|2|
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TotalActualAmount`|Total Actual Amount|currency| | |18|2|
|`TotalActualQuantity`|Total Actual Quantity|int|9| | | |
|`TotalForecastedAmount`|Total Forecasted Amount|currency| | |18|2|
|`TotalForecastedQuantity`|Total Forecasted Quantity|int|9| | | |
|`TotalPlannedAmount`|Total Planned Amount|currency| | |18|2|
|`TotalPlannedQuantity`|Total Planned Quantity|int|9| | | |
|`TotalProposedPlannedAmount`|Total Proposed Planned Amount|currency| | |18|2|
|`TotalProposedPlannedQuantity`|Total Proposed Planned Quantity|int|9| | | |

## SalesAgreementProductFeed

Feed tracking for SalesAgreementProduct.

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

## SalesAgreementProductHistory

History for tracked fields of SalesAgreementProduct.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Sales Agreement Product History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |
|`SalesAgreementProductId`|Sales Agreement Product ID|reference| |18| | |

