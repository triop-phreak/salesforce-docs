---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 37d349bb6832e4c05cd23f488b89b98956f0b5ee0e0a09415b01df6deaf71712
title: EnergyServiceAgreementItem
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-energyserviceagreementitem.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-energyserviceagreementitem.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a89a7eeea89c472bb5ff63a5e2070ed704647983cd0ae899e1ff5422721be435
products:
  - Salesforce Platform
---

# EnergyServiceAgreementItem

Represents the details of the Energy Service Agreement object such as the time, location, and pricing information. This object is available in API version 62.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see EnergyServiceAgreementItem in the *Energy and Utilities Cloud Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AssetId`|Asset ID|reference| |18| | |
|`BillingAccountId`|Billing Account ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`EndDate`|End Date|date| | | | |
|`EnergyServiceAgreementId`|Energy Service Agreement ID|reference| |18| | |
|`Id`|Energy Service Agreement Item ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`LocationId`|Location ID|reference| |18| | |
|`Name`|Name|string| |255| | |
|`OneTimePrice`|One Time Price|currency| | |18|2|
|`Product2Id`|Product ID|reference| |18| | |
|`RecurringPrice`|Recurring Price|currency| | |18|2|
|`RecurringPriceFrequency`|Recurring Price Frequency|picklist| |40| | |
|`ServicePointId`|Service Point ID|reference| |18| | |
|`StartDate`|Start Date|date| | | | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`UsagePeriod`|Usage Period|picklist| |40| | |
|`UsagePrice`|Usage Price|currency| | |18|2|
|`UsageQuantity`|Usage Quantity|int|9| | | |
|`UsageUnitOfMeasure`|Usage Unit of Measure|picklist| |40| | |

## EnergyServiceAgreementItemFeed

Feed tracking for EnergyServiceAgreementItem.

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
|`LinkUrl`|Link URL|url| |1000| | |
|`ParentId`|Parent ID|reference| |18| | |
|`RelatedRecordId`|Related Record ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`Title`|Title|string| |255| | |
|`Type`|Feed Item Type|picklist| |40| | |

## EnergyServiceAgreementItemHistory

History for tracked fields of EnergyServiceAgreementItem.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`EnergyServiceAgreementItemId`|Energy Service Agreement Item ID|reference| |18| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Energy Service Agreement Item History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

