---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 10689b1f6c59ab7839b3ba5205357394271be530b35f73209c51a5f4410f4f99
title: Product2
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-product2.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-product2.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 744888c2ac42ab5d63dbb2e5557c9dee02e0acc2626c5b8b79288c093031d575
products:
  - Salesforce Platform
---

# Product2

Represents a product that your company sells.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [Product2](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_product2.htm) in the *Agentforce Health Developer Guide*, *Agentforce Life Sciences Developer Guide*, *Consumer Goods Cloud Developer Guide*, *Field Service Developer Guide*, and *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AvailabilityDate`|Availability Date|datetime| | | | |
|`BasedOnId`|Product Classification ID|reference| |18| | |
|`BillingPolicyId`|Billing Policy ID|reference| |18| | |
|`CanRamp`|Ramp|boolean| | | | |
|`CanUseQuantitySchedule`|Quantity Scheduling Enabled|boolean| | | | |
|`CanUseRevenueSchedule`|Revenue Scheduling Enabled|boolean| | | | |
|`ConfigureDuringSale`|Configure During Sale|picklist| |40| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`CustomDecompositionScope`|Custom Decomposition Scope|string| |80| | |
|`DecompositionScope`|Decomposition Scope|picklist| |40| | |
|`Description`|Product Description|textarea| |4000| | |
|`DiscontinuedDate`|Discontinued Date|datetime| | | | |
|`DisplayUrl`|Display URL|url| |1000| | |
|`EndOfLifeDate`|End Of Life Date|datetime| | | | |
|`ExternalDataSourceId`|External Data Source ID|reference| |18| | |
|`ExternalId`|External ID|string| |255| | |
|`Family`|Product Family|picklist| |255| | |
|`FulfillmentQtyCalcMethod`|Fulfillment Quantity Calculation Method|picklist| |40| | |
|`HelpText`|Help Text|textarea| |32768| | |
|`Id`|Product ID|id| |18| | |
|`IsActive`|Active|boolean| | | | |
|`IsArchived`|Archived|boolean| | | | |
|`IsAssetizable`|Is Assetizable|boolean| | | | |
|`IsCommodity`|Commodity Product|boolean| | | | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsSerialized`|Serialized|boolean| | | | |
|`IsSoldOnlyWithOtherProds`|Sell only with other products|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Name`|Product Name|string| |255| | |
|`NumberOfQuantityInstallments`|Number Of Quantity Installments|int|3| | | |
|`NumberOfRevenueInstallments`|Number Of Revenue Installments|int|3| | | |
|`ProductClass`|Product Class|picklist| |40| | |
|`ProductCode`|Product Code|string| |255| | |
|`ProductPurpose`|Product Purpose|picklist| |40| | |
|`QuantityInstallmentPeriod`|Quantity Installment Period|picklist| |40| | |
|`QuantityScheduleType`|Quantity Schedule Type|picklist| |40| | |
|`QuantityUnitOfMeasure`|Quantity Unit Of Measure|picklist| |255| | |
|`RecordTypeId`|Record Type ID|reference| |18| | |
|`RevenueInstallmentPeriod`|Revenue Installment Period|picklist| |40| | |
|`RevenueScheduleType`|Revenue Schedule Type|picklist| |40| | |
|`SpecificationType`|Specification Type|string| |255| | |
|`StockKeepingUnit`|Product SKU|string| |180| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TaxPolicyId`|Tax Policy ID|reference| |18| | |
|`TransferRecordMode`|Transfer Record Mode|picklist| |40| | |
|`Type`|Product Type|picklist| |40| | |
|`UnitOfMeasureId`|Unit of Measure ID|reference| |18| | |
|`UniversalProductCode`|Universal Product Code|string| |50| | |
|`UsageModelType`|Usage Model Type|picklist| |40| | |
|`UsedFor`|Used for|picklist| |40| | |

## Product2Feed

Feed tracking for Product2.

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
|`NetworkScope`|Network Scope|picklist| |40| | |
|`ParentId`|Parent ID|reference| |18| | |
|`RelatedRecordId`|Related Record ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`Title`|Title|string| |255| | |
|`Type`|Feed Item Type|picklist| |40| | |
|`Visibility`|Visibility|picklist| |40| | |

## Product2History

History for tracked fields of Product2.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Product Stage ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |
|`Product2Id`|Product ID|reference| |18| | |

