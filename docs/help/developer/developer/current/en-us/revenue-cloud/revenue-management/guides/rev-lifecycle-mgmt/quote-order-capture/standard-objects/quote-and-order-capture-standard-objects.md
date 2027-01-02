---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 56d7aeac2978c96fba0b51639b046a0caa19c81db4386768e17eec37bb1b282a
title: Transaction Management Standard Objects
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/quote-order-capture/standard-objects/quote-and-order-capture-standard-objects.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/quote-and-order-capture-standard-objects.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 83937b3e31bc464c5b9c0bf7f5b9189b575aa8b2eac0befa204798aa497f1ae8
products:
  - Revenue Cloud
---

# Transaction Management Standard Objects

The Transaction Management data model provides objects and fields to manage transactions.

These objects are documented in the [Salesforce Object Reference](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_list.htm).

-   [Asset](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_asset.htm)
-   [AssetAction](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_assetaction.htm)
-   [AssetActionSource](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_assetactionsource.htm)
-   [AssetContractRelationship](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_assetcontractrelationship.htm)
-   [AssetDowntimePeriod](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_assetdowntimeperiod.htm)
-   [AssetOwnerSharingRule](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_assetownersharingrule.htm)
-   [AssetRateAdjustment](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_assetrateadjustment.htm)
-   [AssetRateCardEntry](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_assetratecardentry.htm)
-   [AssetRelationship](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_assetrelationship.htm)
-   [AssetShare](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_assetshare.htm)
-   [AssetStatePeriod](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_assetstateperiod.htm)
-   [AssetStatePeriodAttribute](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_assetstateperiodattribute.htm)
-   [AssetTag](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_assettag.htm)
-   [AssetTokenEvent](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_assettokenevent.htm)
-   [AssetWarranty](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_assetwarranty.htm)
-   [OrderDeliveryMethod](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_orderdeliverymethod.htm)
-   [QuoteAction](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_quoteaction.htm)
-   [QuoteItemTaxItem](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_quoteitemtaxitem.htm)

-   **[AssetActionSrcPriceAdjustment](https://developer.salesforce.com/docs/revenue/revenue-management/guide/sforce-api-objects-assetactionsrcpriceadjustment.md)**  


    Each row represents a junction between an asset and the calculated price adjustment that's applied to an asset. This object is available in API version 66.0 and later.

-   **[BindingObjUsageRsrcPlcy](https://developer.salesforce.com/docs/revenue/revenue-management/guide/sforce-api-objects-bindingobjusagersrcplcy.md)**  


    Represents the policies that are used for the usage resource that's associated with an asset or a binding object. This object is available in API version 65.0 and later.

-   **[ContractItemPrice](https://developer.salesforce.com/docs/revenue/revenue-management/guide/sforce-api-objects-contractitemprice.md)**  


    Represents an object that’s used to capture a price for a product on a contract. This object is available in API version 61.0 and later.

-   **[ContractItemPriceAdjTier](https://developer.salesforce.com/docs/revenue/revenue-management/guide/sforce-api-objects-contractitempriceadjtier.md)**  


    Represents the tiers of a price adjustment to a product on a contract. This object is available in API version 63.0 and later.

-   **[ContractItemPriceHistory](https://developer.salesforce.com/docs/revenue/revenue-management/guide/sforce-api-objects-contractitempricehistory.md)**  


    Represents the history of changes to the values in the fields of a ContractItemPrice object. This object is available in API version 61.0 and later.

-   **[OrderItemAttribute](https://developer.salesforce.com/docs/revenue/revenue-management/guide/sforce-api-objects-orderitemattribute.md)**  


    Represents a virtual object that stores an attribute specified for an order item.This object is available in API version 60.0 and later.

-   **[OrderItemDetail](https://developer.salesforce.com/docs/revenue/revenue-management/guide/sforce-api-objects-orderitemdetail.md)**  


    Represents the breakdown details of an order product. Revenue Management generates these records to capture pricing and quantity changes, such as negative quantity reductions, early renewals, derived pricing or repricing during an amendment, and bundle or product attribute reconfigurations. This object is available in API version 60.0 and later.

-   **[OrderItemRateAdjustment](https://developer.salesforce.com/docs/revenue/revenue-management/guide/sforce-api-objects-orderitemrateadjustment.md)**  


    Represents the negotiated rate adjustment for an order product. This object is available in API version 62.0 and later.

-   **[OrderItemRateCardEntry](https://developer.salesforce.com/docs/revenue/revenue-management/guide/sforce-api-objects-orderitemratecardentry.md)**  


    Represents the catalog and negotiated rates of a usage metric associated with an order item that's used to charge overage consumption. This object is available in API version 62.0 and later.

-   **[OrderItemUsageRsrcGrant](https://developer.salesforce.com/docs/revenue/revenue-management/guide/sforce-api-objects-orderitemusagersrcgrant.md)**  


    Represents the negotiated grants for the usage resource that's associated with the usage product added in the order item. This object is available in API version 65.0 and later.

-   **[OrderItemUsageRsrcPlcy](https://developer.salesforce.com/docs/revenue/revenue-management/guide/sforce-api-objects-orderitemusagersrcplcy.md)**  


    Represents the policies that are used for the usage resource that's associated with the usage product added in the order item. This object is available in API version 65.0 and later.

-   **[SalesTransactionType](https://developer.salesforce.com/docs/revenue/revenue-management/guide/sforce-api-objects-salestransactiontype.md)**  


    Represents the type of the sales transaction. This object is available in API version 61.0 and later.

-   **[QuoteLineDetail](https://developer.salesforce.com/docs/revenue/revenue-management/guide/sforce-api-objects-quotelinedetail.md)**  


    Represents the breakdown details of a quote line item. Revenue Management generates these records to capture pricing and quantity changes, such as negative quantity reductions, early renewals, derived pricing or repricing during an amendment, and bundle or product attribute reconfigurations. This object is available in API version 60.0 and later.

-   **[QuoteLineGroup](https://developer.salesforce.com/docs/revenue/revenue-management/guide/sforce-api-objects-quotelinegroup.md)**  


    Stores the group information for line items in a quote. It also stores the aggregated line field information (subtotal). It contains a parent-child relationship to quote. This object is available in API version 61.0 and later.

-   **[QuoteLineItemAttribute](https://developer.salesforce.com/docs/revenue/revenue-management/guide/sforce-api-objects-quotelineitemattribute.md)**  


    Represents a virtual object that stores an attribute specified for a quote line item. This object is available in API version 59.0 and later.

-   **[QuotLineItmUseRsrcGrant](https://developer.salesforce.com/docs/revenue/revenue-management/guide/sforce-api-objects-quotlineitmusersrcgrant.md)**  


    Represents the negotiated grants for the usage resource that's associated with the usage product added in the quote line item. This object is available in API version 65.0 and later.

-   **[QuotLineItmUsageRsrcPlcy](https://developer.salesforce.com/docs/revenue/revenue-management/guide/sforce-api-objects-quotlineitmusagersrcplcy.md)**  


    Represents the policies that are used for the usage resource that's associated with the usage product added in the quote line item. This object is available in API version 65.0 and later.

-   **[QuoteLineRateAdjustment](https://developer.salesforce.com/docs/revenue/revenue-management/guide/sforce-api-objects-quotelinerateadjustment.md)**  


    Represents the negotiated rate adjustment for a quote line item. This object is available in API version 62.0 and later.

-   **[QuoteLineRateCardEntry](https://developer.salesforce.com/docs/revenue/revenue-management/guide/sforce-api-objects-quotelineratecardentry.md)**  


    Represents the catalog and negotiated rates of a usage resource associated with a quote line item that's used to charge overage consumption. This object is available in API version 62.0 and later.

-   **[QuoteToOpportunitySyncEvent](https://developer.salesforce.com/docs/revenue/revenue-management/guide/sforce-api-objects-quotetoopportunitysyncevent.md)**  


    Represents an asynchronous quote to opportunity synchronization event. It tracks whether the sync succeeded or failed and notifies associated subscribers upon completion. This object is available in API version XX.0 and later.


**See Also**  


-   [*Object Reference for the platform*: Overview of Salesforce Objects and Fields](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_concepts.htm)
-   [*SOAP API Developer Guide*: Introduction to SOAP API](https://developer.salesforce.com/docs/atlas.en-us.api.meta/api/sforce_api_quickstart_intro.htm)

