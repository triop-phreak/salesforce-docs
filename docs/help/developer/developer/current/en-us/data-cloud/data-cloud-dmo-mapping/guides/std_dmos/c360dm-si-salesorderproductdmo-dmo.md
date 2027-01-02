---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 03777caf16d8cdccec51b6d5acf1fd7f5fa2a2f3bac55ebe8f50083bc850f0d0
title: Sales Order Product DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-salesorderproductdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-salesorderproductdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 33be19d01102b206aabb9f6fc021cc82bf25119ec1439c52b61cf293d9219989
products:
  - Data 360
---
# Sales Order Product DMO

A component of a Sales Order that identifies a product or service that will be sold to the customer

## Object Properties

**Object API Name:** `ssot__SalesOrderProduct__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **SellerAccountId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.
- **SalesOrderDeliveryGroupId** has a FOREIGNKEY relationship with the [Sales Order Delivery Group DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-salesorderdeliverygroupdmo-dmo.md) `Id` field.
- **ProductId** has a FOREIGNKEY relationship with the [Product DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-productdmo-dmo.md) `Id` field.
- **SalesOrderId** has a FOREIGNKEY relationship with the [Sales Order DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-salesorderdmo-dmo.md) `Id` field.
- **SalesModelId** has a FOREIGNKEY relationship with the [Sales Model DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-salesmodeldmo-dmo.md) `Id` field.
- **ProductId** has a FOREIGNKEY relationship with the [Bundle Product DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-bundleproductdmo-dmo.md) `Id` field.
- **ProductId** has a FOREIGNKEY relationship with the [Master Product DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-masterproductdmo-dmo.md) `Id` field.
- **ProductId** has a FOREIGNKEY relationship with the [Goods Product DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-goodsproductdmo-dmo.md) `Id` field.
- **OriginalOrderProductId** has a FOREIGNKEY relationship with the [Sales Order Product DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-salesorderproductdmo-dmo.md) `Id` field.
- **QuoteLineItemId** has a FOREIGNKEY relationship with the [Quote Product DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-quoteproductdmo-dmo.md) `Id` field.


## Fields

- [AdjustedDeliveryTaxAmount](#adjusteddeliverytaxamount)
- [AdjustedSalesOrderProductAmount](#adjustedsalesorderproductamount)
- [AllocatedQuantity](#allocatedquantity)
- [AllocatedQuantityUOMId](#allocatedquantityuomid)
- [AvailableQuantity](#availablequantity)
- [BonusProductReasonType](#bonusproductreasontype)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CommentText](#commenttext)
- [CreatedDate](#createddate)
- [CurrencyCode](#currencycode)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [DeliveryTaxAmount](#deliverytaxamount)
- [Description](#description)
- [DiscountAmount](#discountamount)
- [DiscountAmountCurrency](#discountamountcurrency)
- [ExternalRecordId](#externalrecordid)
- [ExternalSourceId](#externalsourceid)
- [GiftOrderMessageText](#giftordermessagetext)
- [GiftRecipientTelephoneNumber](#giftrecipienttelephonenumber)
- [GrossUnitPriceAmount](#grossunitpriceamount)
- [HandlingCostAmountCurrency](#handlingcostamountcurrency)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsAutomaticallyRenewed](#isautomaticallyrenewed)
- [IsBonusProduct](#isbonusproduct)
- [IsBundleRoot](#isbundleroot)
- [IsGift](#isgift)
- [IsListedProduct](#islistedproduct)
- [IsOutOfStock](#isoutofstock)
- [IsPromotionalProduct](#ispromotionalproduct)
- [KQ_Id](#kq_id)
- [KQ_OriginalOrderProductId](#kq_originalorderproductid)
- [KQ_ProductId](#kq_productid)
- [KQ_QuoteLineItemId](#kq_quotelineitemid)
- [KQ_SalesModelId](#kq_salesmodelid)
- [KQ_SalesOrderDeliveryGroupId](#kq_salesorderdeliverygroupid)
- [KQ_SalesOrderId](#kq_salesorderid)
- [KQ_SellerAccountId](#kq_selleraccountid)
- [LastModifiedDate](#lastmodifieddate)
- [LineAdjustmentSubTotalAmount](#lineadjustmentsubtotalamount)
- [ListPriceAmount](#listpriceamount)
- [ListPriceAmountCurrency](#listpriceamountcurrency)
- [ListPriceQuantityUOMId](#listpricequantityuomid)
- [ListPriceTermUOMId](#listpricetermuomid)
- [Name](#name)
- [OrderAdjustmentSubTotalAmount](#orderadjustmentsubtotalamount)
- [OrderedQuantity](#orderedquantity)
- [OrderManualAdjustmentSubTotalAmount](#ordermanualadjustmentsubtotalamount)
- [OrderProductNumber](#orderproductnumber)
- [OriginalOrderProductId](#originalorderproductid)
- [PricebookEntryId](#pricebookentryid)
- [ProductId](#productid)
- [ProductReturnQuantity](#productreturnquantity)
- [PromisedDate](#promiseddate)
- [PromotionId](#promotionid)
- [ProvisioningDate](#provisioningdate)
- [QuantityFulfilled](#quantityfulfilled)
- [QuantityOrderedUOMId](#quantityordereduomid)
- [QuoteLineItemId](#quotelineitemid)
- [RecommendedQuantity](#recommendedquantity)
- [RecurringPriceAmount](#recurringpriceamount)
- [RequestedEndDate](#requestedenddate)
- [RequestedStartDate](#requestedstartdate)
- [SalesModelId](#salesmodelid)
- [SalesOrderDeliveryGroupId](#salesorderdeliverygroupid)
- [SalesOrderId](#salesorderid)
- [SalesOrderProductAdjustedTaxAmount](#salesorderproductadjustedtaxamount)
- [SalesOrderProductIdentifications](#salesorderproductidentifications)
- [SalesOrderProductNotes](#salesorderproductnotes)
- [SalesOrderProductPriceAdjustments](#salesorderproductpriceadjustments)
- [SalesOrderProductReasonId](#salesorderproductreasonid)
- [SalesOrderProductRelatedProducts](#salesorderproductrelatedproducts)
- [SalesOrderProductStatusId](#salesorderproductstatusid)
- [SalesOrderProductSubType](#salesorderproductsubtype)
- [SalesOrderProductTaxes](#salesorderproducttaxes)
- [SalesOrderProductType](#salesorderproducttype)
- [SegmentIndexId](#segmentindexid)
- [SegmentIndexNumber](#segmentindexnumber)
- [SellerAccountId](#selleraccountid)
- [ShippingCostAmountCurrency](#shippingcostamountcurrency)
- [ShippingTaxAmountCurrency](#shippingtaxamountcurrency)
- [SpecialUnitPriceAmount](#specialunitpriceamount)
- [SubscriptionRenewalMonthQuantity](#subscriptionrenewalmonthquantity)
- [SubscriptionTermQuantity](#subscriptiontermquantity)
- [SubscriptionTermUnitId](#subscriptiontermunitid)
- [TotalAdjustmentAmount](#totaladjustmentamount)
- [TotalAdjustmentTaxAmount](#totaladjustmenttaxamount)
- [TotalDistributedAdjustmentAmount](#totaldistributedadjustmentamount)
- [TotalDistributedAdjustmentTaxAmount](#totaldistributedadjustmenttaxamount)
- [TotalDistributedTaxAmount](#totaldistributedtaxamount)
- [TotalLineAdjustmentAmount](#totallineadjustmentamount)
- [TotalLineAmount](#totallineamount)
- [TotalListPriceAmount](#totallistpriceamount)
- [TotalManualAdjustmentAmount](#totalmanualadjustmentamount)
- [TotalPriceAmount](#totalpriceamount)
- [TotalProductTaxAmount](#totalproducttaxamount)
- [TotalRecurringPriceAmount](#totalrecurringpriceamount)
- [TotalTaxAmount](#totaltaxamount)
- [TotalUnitPriceAmount](#totalunitpriceamount)
- [TotalWithTaxAdjustmentAmount](#totalwithtaxadjustmentamount)
- [TotalWithTaxAmount](#totalwithtaxamount)
- [TotalWithTaxDistAdjustmentAmount](#totalwithtaxdistadjustmentamount)
- [TotalWithTaxLineAdjustmentAmount](#totalwithtaxlineadjustmentamount)
- [TotalWithTaxLineAmount](#totalwithtaxlineamount)
- [UnitPriceAmount](#unitpriceamount)
- [UnitPriceAmountCurrency](#unitpriceamountcurrency)
- [UnitTaxAmount](#unittaxamount)
- [UnitTaxAmountCurrency](#unittaxamountcurrency)
- [WithTaxAdjustedLineAmount](#withtaxadjustedlineamount)

### AdjustedDeliveryTaxAmount

- **Field API Name:** `ssot__AdjustedDeliveryTaxAmount__c`
- **Data Type:** DOUBLE
- **Description:** Rollup of Sales Order Product Tax rows, where the product is delivery fee, after any adjustments on delivery fees.

### AdjustedSalesOrderProductAmount

- **Field API Name:** `ssot__AdjustedSalesOrderProductAmount__c`
- **Data Type:** DOUBLE
- **Description:** Total, including line adjustments but not order-lever adjustments or tax, of the OrderItemSummary. This is a calculated field.

### AllocatedQuantity

- **Field API Name:** `ssot__AllocatedQuantity__c`
- **Data Type:** DOUBLE
- **Description:** Allocated quantity on this order item summary. This quantity is associated with one or more FulfillmentOrderLineItems. If the OrderLifeCycleType field on the associated OrderSummary is set to UNMANAGED, then users with the Edit Unmanaged Order Summaries or B2B Commerce Integrator user permission can modify this field.

### AllocatedQuantityUOMId

- **Field API Name:** `ssot__AllocatedQuantityUOMId__c`
- **Data Type:** TEXT
- **Description:** The unit of measure for the quantity allocated.

### AvailableQuantity

- **Field API Name:** `ssot__AvailableQuantity__c`
- **Data Type:** DOUBLE
- **Description:** Quantity available to be allocated on this OrderItemSummary. This amount is equal to QuantityOrdered minus QuantityCanceled.

### BonusProductReasonType

- **Field API Name:** `ssot__BonusProductReasonType__c`
- **Data Type:** TEXT
- **Description:** The reason type which lead/related to bonus part being added in the order. Possible values are:  - Sales Order  - Sales Order Product Reward.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CommentText

- **Field API Name:** `ssot__CommentText__c`
- **Data Type:** TEXT
- **Description:** A message displayed to the customer during order creation.

### CreatedDate

- **Field API Name:** `ssot__CreatedDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time the record was originally created.

### CurrencyCode

- **Field API Name:** `ssot__CurrencyCode__c`
- **Data Type:** TEXT
- **Description:** ISO 4217 code identifying the currency used in the transaction or record.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DeliveryTaxAmount

- **Field API Name:** `ssot__DeliveryTaxAmount__c`
- **Data Type:** DOUBLE
- **Description:** Rollup of Sales Order Product Tax rows, where the product is delivery fee, before any adjustments on delivery fees.

### Description

- **Field API Name:** `ssot__Description__c`
- **Data Type:** TEXT
- **Description:** Required. Description of the OrderItemSummary. Maximum size is 255 characters.

### DiscountAmount

- **Field API Name:** `ssot__DiscountAmount__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the discount amount. Do not include currency symbols or commas.

### DiscountAmountCurrency

- **Field API Name:** `ssot__DiscountAmountCurrency__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the discount amount currency.

### ExternalRecordId

- **Field API Name:** `ssot__ExternalRecordId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### ExternalSourceId

- **Field API Name:** `ssot__ExternalSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### GiftOrderMessageText

- **Field API Name:** `ssot__GiftOrderMessageText__c`
- **Data Type:** TEXT
- **Description:** The message on the gift.

### GiftRecipientTelephoneNumber

- **Field API Name:** `ssot__GiftRecipientTelephoneNumber__c`
- **Data Type:** TEXT
- **Description:** Telephone number of the gift recipient.

### GrossUnitPriceAmount

- **Field API Name:** `ssot__GrossUnitPriceAmount__c`
- **Data Type:** DOUBLE
- **Description:** Unit price, including tax, of the OrderItemSummary. This value is equal to UnitPrice + the amount of tax on the UnitPrice. If th eOrderLifeCycleType field on the associated OrderSummary is set to UNMANAGED, then users with the Edit Unmanaged Order Summaries or B2B Commerce Integrator user permission can modify this field.

### HandlingCostAmountCurrency

- **Field API Name:** `ssot__HandlingCostAmountCurrency__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the handling cost amount currency.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this SalesOrderProduct record. Maximum size is 36 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsAutomaticallyRenewed

- **Field API Name:** `ssot__IsAutomaticallyRenewed__c`
- **Data Type:** TEXT
- **Description:** For a subscription-type product that can be automatically renewed, this setting indicates the order selection was for auto-renewal.

### IsBonusProduct

- **Field API Name:** `ssot__IsBonusProduct__c`
- **Data Type:** TEXT
- **Description:** Defines if the sales order item a bonus product. Bonus products are usually free products add to an order. Being bonus has implecations on returns and adjustments.

### IsBundleRoot

- **Field API Name:** `ssot__IsBundleRoot__c`
- **Data Type:** TEXT
- **Description:** Is the product the root-level of a bundled product?

### IsGift

- **Field API Name:** `ssot__IsGift__c`
- **Data Type:** TEXT
- **Description:** Is this is a gift.

### IsListedProduct

- **Field API Name:** `ssot__IsListedProduct__c`
- **Data Type:** TEXT
- **Description:** If true then represents that product exists in an authorization list and sold to specific Account i.e. Account on Sales Order.

### IsOutOfStock

- **Field API Name:** `ssot__IsOutOfStock__c`
- **Data Type:** BOOLEAN
- **Description:** Specifies whether the ordered product is out of stock.

### IsPromotionalProduct

- **Field API Name:** `ssot__IsPromotionalProduct__c`
- **Data Type:** TEXT
- **Description:** If true then represents the product is promotional product.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_OriginalOrderProductId

- **Field API Name:** `KQ_OriginalOrderProductId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for OriginalOrderProductId

### KQ_ProductId

- **Field API Name:** `KQ_ProductId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ProductId

### KQ_QuoteLineItemId

- **Field API Name:** `KQ_QuoteLineItemId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for QuoteLineItemId

### KQ_SalesModelId

- **Field API Name:** `KQ_SalesModelId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for SalesModelId

### KQ_SalesOrderDeliveryGroupId

- **Field API Name:** `KQ_SalesOrderDeliveryGroupId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for SalesOrderDeliveryGroupId

### KQ_SalesOrderId

- **Field API Name:** `KQ_SalesOrderId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for SalesOrderId

### KQ_SellerAccountId

- **Field API Name:** `KQ_SellerAccountId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for SellerAccountId

### LastModifiedDate

- **Field API Name:** `ssot__LastModifiedDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the last modification to this record.

### LineAdjustmentSubTotalAmount

- **Field API Name:** `ssot__LineAdjustmentSubTotalAmount__c`
- **Data Type:** DOUBLE
- **Description:** Calculated as: UnitPriceTotalAmount: TotalLineAdjustmentAmount.

### ListPriceAmount

- **Field API Name:** `ssot__ListPriceAmount__c`
- **Data Type:** DOUBLE
- **Description:** List price for the order product. Value is inherited from the associatedPriceBookEntryupon order product creation.

### ListPriceAmountCurrency

- **Field API Name:** `ssot__ListPriceAmountCurrency__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the list price amount currency.

### ListPriceQuantityUOMId

- **Field API Name:** `ssot__ListPriceQuantityUOMId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### ListPriceTermUOMId

- **Field API Name:** `ssot__ListPriceTermUOMId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The name of the sales order product record.

### OrderAdjustmentSubTotalAmount

- **Field API Name:** `ssot__OrderAdjustmentSubTotalAmount__c`
- **Data Type:** DOUBLE
- **Description:** Calculated as: TotalUnitPriceAmount: TotalDistributedAdjustmentAmount.

### OrderedQuantity

- **Field API Name:** `ssot__OrderedQuantity__c`
- **Data Type:** DOUBLE
- **Description:** Required. Number of units of this order product.

### OrderManualAdjustmentSubTotalAmount

- **Field API Name:** `ssot__OrderManualAdjustmentSubTotalAmount__c`
- **Data Type:** DOUBLE
- **Description:** Calculated as: TotalUnitPriceAmount: TotalDistributedAdjustmentAmount.

### OrderProductNumber

- **Field API Name:** `ssot__OrderProductNumber__c`
- **Data Type:** TEXT
- **Description:** Automatically generated number that identifies the order product.

### OriginalOrderProductId

- **Field API Name:** `ssot__OriginalOrderProductId__c`
- **Data Type:** TEXT
- **Description:** Required if is Reduction Order on the parent order is true. ID of the original order product being reduced.

### PricebookEntryId

- **Field API Name:** `ssot__PricebookEntryId__c`
- **Data Type:** TEXT
- **Description:** Required. ID of the pricebook entry associated with this OrderItemSummary. This field is a relationship field. Maximum size is 36 characters.

### ProductId

- **Field API Name:** `ssot__ProductId__c`
- **Data Type:** TEXT
- **Description:** Required. ID of the Product2 associated with this OrderItem. This field is a relationship field. Maximum size is 36 characters.

### ProductReturnQuantity

- **Field API Name:** `ssot__ProductReturnQuantity__c`
- **Data Type:** DOUBLE
- **Description:** Returned quantity on this OrderItemSummary. If the OrderLifeCycleType field on the associated OrderSummary is set to UNMANAGED, then users with the Edit Unmanaged Order Summaries or B2B Commerce Integrator user permission can modify this field.

### PromisedDate

- **Field API Name:** `ssot__PromisedDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the promised date.

### PromotionId

- **Field API Name:** `ssot__PromotionId__c`
- **Data Type:** TEXT
- **Description:** The reference Promotion record if the product is promotional product.

### ProvisioningDate

- **Field API Name:** `ssot__ProvisioningDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the provisioning date.

### QuantityFulfilled

- **Field API Name:** `ssot__QuantityFulfilled__c`
- **Data Type:** DOUBLE
- **Description:** Fulfilled quantity on this OrderItemSummary. This quantity can no longer be canceled. If the OrderLifeCycleType field on the associated OrderSummary is set to UNMANAGED, then users with the Edit Unmanaged Order Summaries or B2B Commerce Integrator user permission can modify this field.

### QuantityOrderedUOMId

- **Field API Name:** `ssot__QuantityOrderedUOMId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### QuoteLineItemId

- **Field API Name:** `ssot__QuoteLineItemId__c`
- **Data Type:** TEXT
- **Description:** ID of the associated quote line item. If this field is specified, the quote line item's QuoteId must match the QuoteId for the order product's parent order.

### RecommendedQuantity

- **Field API Name:** `ssot__RecommendedQuantity__c`
- **Data Type:** DOUBLE
- **Description:** The quantity recommended based of historical data by algorithm or given by relevant promotion.

### RecurringPriceAmount

- **Field API Name:** `ssot__RecurringPriceAmount__c`
- **Data Type:** DOUBLE
- **Description:** A charge that's  incurred by the buyer on a repeating basis.

### RequestedEndDate

- **Field API Name:** `ssot__RequestedEndDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the requested end date.

### RequestedStartDate

- **Field API Name:** `ssot__RequestedStartDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the requested start date.

### SalesModelId

- **Field API Name:** `ssot__SalesModelId__c`
- **Data Type:** TEXT
- **Description:** The ID of the related product selling model. The product selling model defines one method by which a product can be sold, for example, as a one-time sale, an evergreen subscription, or a termed subscription. This field is available with Subscription Management. This is a One to One (1:1) relationship field. SalesOrderProducts is the relationship name and Sales Model is the referenced object. Maximum size is 36 characters.

### SalesOrderDeliveryGroupId

- **Field API Name:** `ssot__SalesOrderDeliveryGroupId__c`
- **Data Type:** TEXT
- **Description:** Sales Order Delivery Group.

### SalesOrderId

- **Field API Name:** `ssot__SalesOrderId__c`
- **Data Type:** TEXT
- **Description:** Required. ID of the order that this order product is a child of. This field is a relationship field. Maximum size is 36 characters.

### SalesOrderProductAdjustedTaxAmount

- **Field API Name:** `ssot__SalesOrderProductAdjustedTaxAmount__c`
- **Data Type:** DOUBLE
- **Description:** TotalPriceAmount + TotalTaxAmount.

### SalesOrderProductIdentifications

- **Field API Name:** `ssot__SalesOrderProductIdentifications__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the sales order product identifications.

### SalesOrderProductNotes

- **Field API Name:** `ssot__SalesOrderProductNotes__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the sales order product notes.

### SalesOrderProductPriceAdjustments

- **Field API Name:** `ssot__SalesOrderProductPriceAdjustments__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the sales order product price adjustments.

### SalesOrderProductReasonId

- **Field API Name:** `ssot__SalesOrderProductReasonId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### SalesOrderProductRelatedProducts

- **Field API Name:** `ssot__SalesOrderProductRelatedProducts__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the sales order product related products.

### SalesOrderProductStatusId

- **Field API Name:** `ssot__SalesOrderProductStatusId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### SalesOrderProductSubType

- **Field API Name:** `ssot__SalesOrderProductSubType__c`
- **Data Type:** TEXT
- **Description:** Type code of the OrderItemSummary. Charge indicates that the OrderItemSummary represents a charge or fee. Product indicates that it represents any other type of product, service, or charge. A type code can be associated with one or more types. Possible values are: - Charge - Product If the OrderLifeCycleType field on the associated OrderSummary is set to UNMANAGED, then users with the Edit Unmanaged Order Summaries or B2B Commerce Integrator user permission can modify this field. Maximum size is 15 characters.

### SalesOrderProductTaxes

- **Field API Name:** `ssot__SalesOrderProductTaxes__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the sales order product taxes.

### SalesOrderProductType

- **Field API Name:** `ssot__SalesOrderProductType__c`
- **Data Type:** TEXT
- **Description:** Type of the OrderItemSummary. Delivery Charge indicates that the OrderItemSummary represents a delivery charge. Fee indicates that it represents another type of fee, such as a return fee. Order Product indicates that it represents any other type of product, service, or charge. Each type corresponds to one type code, shown here in parentheses. Possible values are: - Delivery Charge (Charge) - Fee (Charge) This value is available in API v56.0 and later. - Order Product (Product) If the OrderLifeCycleType field on the associated OrderSummary is set to UNMANAGED, then users with the Edit Unmanaged Order Summaries or B2B Commerce Integrator user permission can modify this field. Maximum size is 15 characters.

### SegmentIndexId

- **Field API Name:** `ssot__SegmentIndexId__c`
- **Data Type:** DOUBLE
- **Description:** Used with Segment Indexes for pricing subscriptions. A Segment Index is unique to a customer's purchase of a product that uses segment pricing, and is used to group the segmements together.

### SegmentIndexNumber

- **Field API Name:** `ssot__SegmentIndexNumber__c`
- **Data Type:** DOUBLE
- **Description:** Used for pricing subscriptions, where sub-periods of the overall subscription are priced differently, and the pricing changes in a structured way over a series of segments, which are identified by numerically increasing Segment Numbers.

### SellerAccountId

- **Field API Name:** `ssot__SellerAccountId__c`
- **Data Type:** TEXT
- **Description:** Lookup to the Seller Account assigne to this order product. This is normally be used only in marketplace configurations, where the ecommerce site provides a customer with access to products that are sold by multiple other entities.

### ShippingCostAmountCurrency

- **Field API Name:** `ssot__ShippingCostAmountCurrency__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the shipping cost amount currency.

### ShippingTaxAmountCurrency

- **Field API Name:** `ssot__ShippingTaxAmountCurrency__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the shipping tax amount currency.

### SpecialUnitPriceAmount

- **Field API Name:** `ssot__SpecialUnitPriceAmount__c`
- **Data Type:** DOUBLE
- **Description:** The reduced price for an item that's  used for the item value calculation if specified.

### SubscriptionRenewalMonthQuantity

- **Field API Name:** `ssot__SubscriptionRenewalMonthQuantity__c`
- **Data Type:** DOUBLE
- **Description:** Determines how often a new order is placed, in months, if this Order Item is a subscription.

### SubscriptionTermQuantity

- **Field API Name:** `ssot__SubscriptionTermQuantity__c`
- **Data Type:** DOUBLE
- **Description:** Quantity of the Subscription Unit Term Unit of Measure.

### SubscriptionTermUnitId

- **Field API Name:** `ssot__SubscriptionTermUnitId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### TotalAdjustmentAmount

- **Field API Name:** `ssot__TotalAdjustmentAmount__c`
- **Data Type:** DOUBLE
- **Description:** Total of all price adjustments applied to this OrderItemSummary. This is a calculated field.

### TotalAdjustmentTaxAmount

- **Field API Name:** `ssot__TotalAdjustmentTaxAmount__c`
- **Data Type:** DOUBLE
- **Description:** Tax on the TotalAdjustmentAmount. This is a calculated field.

### TotalDistributedAdjustmentAmount

- **Field API Name:** `ssot__TotalDistributedAdjustmentAmount__c`
- **Data Type:** DOUBLE
- **Description:** Total of all order-level price adjustments applied to this OrderItemSummary. This value includes OrderItemAdjustmentLineSummaries that belong to OrderAdjustmentGroupSummaries of type Header. This is a calculated field.

### TotalDistributedAdjustmentTaxAmount

- **Field API Name:** `ssot__TotalDistributedAdjustmentTaxAmount__c`
- **Data Type:** DOUBLE
- **Description:** The sum of all taxes computed on order-level adjustments that are prorated to SalesOrderProduct (excludes taxes on SalesOrderProduct-level adjustments).

### TotalDistributedTaxAmount

- **Field API Name:** `ssot__TotalDistributedTaxAmount__c`
- **Data Type:** DOUBLE
- **Description:** Total line level taxes on distributed adjustments.

### TotalLineAdjustmentAmount

- **Field API Name:** `ssot__TotalLineAdjustmentAmount__c`
- **Data Type:** DOUBLE
- **Description:** Total of all non-order-level price adjustments applied to this OrderItemSummary. This value includes OrderItemAdjustmentLineSummaries that don’t belong to an OrderAdjustmentGroupSummary, or that belong to an OrderAdjustmentGroupSummary of type SplitLine. This is a calculated field.

### TotalLineAmount

- **Field API Name:** `ssot__TotalLineAmount__c`
- **Data Type:** DOUBLE
- **Description:** Total, not including adjustments or tax, of the OrderItemSummary. If the OrderLifeCycleType field on the associated OrderSummary is set to UNMANAGED, then users with the Edit Unmanaged Order Summaries or B2B Commerce Integrator user permission can modify this field.

### TotalListPriceAmount

- **Field API Name:** `ssot__TotalListPriceAmount__c`
- **Data Type:** DOUBLE
- **Description:** The total list price amount for the sales order product.

### TotalManualAdjustmentAmount

- **Field API Name:** `ssot__TotalManualAdjustmentAmount__c`
- **Data Type:** DOUBLE
- **Description:** SalesOrderProductPriceAdjustment(SalesOrderProductPriceAdjustmentType == Manual): AdjustmentAmount.

### TotalPriceAmount

- **Field API Name:** `ssot__TotalPriceAmount__c`
- **Data Type:** DOUBLE
- **Description:** Required. Total, including line and order-level adjustments, but not tax, of the OrderItemSummary. This is a calculated field.

### TotalProductTaxAmount

- **Field API Name:** `ssot__TotalProductTaxAmount__c`
- **Data Type:** DOUBLE
- **Description:** Tax on the TotalLineAmount. This is a calculated field.

### TotalRecurringPriceAmount

- **Field API Name:** `ssot__TotalRecurringPriceAmount__c`
- **Data Type:** DOUBLE
- **Description:** For subscription products that have recurring charges, this total stores the total of recurring charges, when these are distinct from Product charges.

### TotalTaxAmount

- **Field API Name:** `ssot__TotalTaxAmount__c`
- **Data Type:** DOUBLE
- **Description:** Tax on the TotalPrice. This is a calculated field.

### TotalUnitPriceAmount

- **Field API Name:** `ssot__TotalUnitPriceAmount__c`
- **Data Type:** DOUBLE
- **Description:** The total unit price amount for the sales order product.

### TotalWithTaxAdjustmentAmount

- **Field API Name:** `ssot__TotalWithTaxAdjustmentAmount__c`
- **Data Type:** DOUBLE
- **Description:** Total amount of all price adjustments applied to this OrderItemSummary, inclusive of tax. This amount is equal to TotalAdjustmentAmount plus TotalAdjustmentTaxAmount.

### TotalWithTaxAmount

- **Field API Name:** `ssot__TotalWithTaxAmount__c`
- **Data Type:** DOUBLE
- **Description:** Total price of the OrderItemSummary, inclusive of tax. This amount is equal to TotalPrice + TotalTaxAmount. This is a calculated field.

### TotalWithTaxDistAdjustmentAmount

- **Field API Name:** `ssot__TotalWithTaxDistAdjustmentAmount__c`
- **Data Type:** DOUBLE
- **Description:** Total of all order-level price adjustments applied to this Sales Order Product This value includes OrderItemAdjustmentLineSummaries that belong to OrderAdjustmentGroupSummaries of type Header.

### TotalWithTaxLineAdjustmentAmount

- **Field API Name:** `ssot__TotalWithTaxLineAdjustmentAmount__c`
- **Data Type:** DOUBLE
- **Description:** Total of all non-order-level price adjustments applied to this Sales Order Product, inclusive of tax. This amount is equal to TotalLineAdjustmentAmount + TotalLineAdjustmentTaxAmount.

### TotalWithTaxLineAmount

- **Field API Name:** `ssot__TotalWithTaxLineAmount__c`
- **Data Type:** DOUBLE
- **Description:** Total unadjusted amount of the OrderItemSummary, inclusive of tax. This amount is equal to TotalLineAmount + TotalLineTaxAmount.

### UnitPriceAmount

- **Field API Name:** `ssot__UnitPriceAmount__c`
- **Data Type:** DOUBLE
- **Description:** The unit price after all price adjustments are applied. This field is available with Subscription Management.

### UnitPriceAmountCurrency

- **Field API Name:** `ssot__UnitPriceAmountCurrency__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the unit price amount currency.

### UnitTaxAmount

- **Field API Name:** `ssot__UnitTaxAmount__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the unit tax amount. Do not include currency symbols or commas.

### UnitTaxAmountCurrency

- **Field API Name:** `ssot__UnitTaxAmountCurrency__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the unit tax amount currency.

### WithTaxAdjustedLineAmount

- **Field API Name:** `ssot__WithTaxAdjustedLineAmount__c`
- **Data Type:** DOUBLE
- **Description:** Total price of the Sales Order Product, inclusive of adjustments and tax. This amount is equal to AdjustedLineAmount + TotalAdjustedLineTaxAmount.
