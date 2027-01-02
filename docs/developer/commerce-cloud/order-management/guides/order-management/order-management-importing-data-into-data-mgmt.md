---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 393935beb120750d3d05068ef91706be14d678eb04a18897e179ed92b2740135
title: Importing Data into Order Management
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/order-management/guides/order-management/order-management-importing-data-into-data-mgmt.md
canonical_url: https://developer.salesforce.com/docs/commerce/salesforce-order-management/guide/order-management-importing-data-into-data-mgmt.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 363a9ad744e6ce411a356564edd31bb8ad4ced2b38962deb31492ae41e64835c
products:
  - Salesforce Order Management
---

# Importing Data into Order Management

In Order Management, each order is represented by an OrderSummary record and a set of supporting records, such as OrderItemSummaries and OrderDeliveryGroupSummaries. When you import order data, you create the Order record and supporting records, including OrderItems and OrderDeliveryGroups. Then process the order with the Create Order Summary flow core action or API to create the OrderSummary and its supporting records.

**note:** Don’t directly create OrderSummary records. Always run the flow core action or call the API.

To import large amounts of order data, use Bulk API 2.0. See the [Bulk API 2.0 Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.api_asynch.meta/api_asynch/asynch_api_intro.htm).

If you’re importing small amounts of order data, you can make composite REST API requests. A composite API call can include up to 200 records. That limit applies to all objects, not only the orders. For example, an order with 5 items and an order-level adjustment that applies to each of them includes at least 11 records: 1 order, 5 order items, and 5 order item adjustments. For more information, see [Composite Resources](https://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/resources_composite.htm) in the *REST API Developer Guide*.

When making API calls to import data, keep in mind that they count toward your API limits. You can request a temporary increase for importing historical orders by opening a case with Salesforce Customer Support. Allow at least 2 weeks for Support to arrange the increase.

## Managed Orders and Unmanaged Orders

The OrderSummary field OrderLifecycleType specifies whether the order is managed with Order Management features. The default value is Managed. You can configure the Create Order Summary action or API request to set the OrderLifecycleType field to `Managed` or `Unmanaged` when it creates a record, but you can’t change it later.

Examples of orders that use the unmanaged lifecycle type include historical orders and orders managed by an external system.

For information about the differences between managed and unmanaged order lifecycles, see [Order Lifecycle Management](https://help.salesforce.com/articleView?id=om_order_lifecycle_management.htm).

## Data Requirements for Object Management Import

When importing storefront data, the order in which you create records is important because of the relationships between objects. For example, an OrderItem record requires a Product2, a PriceBookEntry, and an Order. So you can’t create an OrderItem record until those three related records exist.

For each imported order, create records in this order.

1.  Shopper data

    -   Account
    -   Contact (not required if the account record type is Person Account)
2.  SalesChannel
3.  Product2
4.  PriceBookEntry (unless using Optional Price Books)
5.  Payment data (depending on the type of payment)

    -   AlternativePaymentMethod
    -   CardPaymentMethod
    -   DigitalWallet
    -   GtwyProvPaymentMethodType
    -   PaymentGatewayProvider
    -   PaymentGateway
6.  OrderDeliveryMethod (optional)
7.  Order

    The records created before the Order record aren’t specific to one order. When creating them, check for duplicates. For information on configuring automatic identification and handling duplicate records, see [Manage Duplicate Records](https://help.salesforce.com/s/articleView?id=sales.managing_duplicates_overview.htm&type=5).

8.  OrderItem (at least one)
9.  OrderItemAdjustmentLineItem (optional)
10. OrderItemTaxLineItem (optional)
11. OrderDeliveryGroup (at least one)
12. PaymentGroup (optional)
13. PaymentAuthorization (optional)
14. Payment (optional)

In addition to the normally required fields, Order Management requires values for other fields for some objects. When creating a record for the objects in this table, define values for all the listed fields.

|Object|Required Fields|
|------|---------------|
|Account|<ul><li>AccountNumber</li><li>BillingCity</li><li>BillingCountry</li><li>BillingCountryCode</li><li>BillingState</li><li>BillingStreet</li><li>FirstName (if a Person Account)</li><li>IsPersonAccount</li><li>LastName (if a Person Account)</li><li>Name (if not a Person Account)</li></ul>|
|SalesChannel|<ul><li>SalesChannelName</li></ul>|
|Product2|<ul><li>Description</li><li>IsActive</li><li>Name</li><li>ProductCode</li><li>StockKeepingUnit</li></ul>|
|CardPaymentMethod|<ul><li>AccountId</li><li>CardCategory</li><li>CardHolderName</li><li>CardType</li><li>ExpiryMonth</li><li>ExpiryYear</li><li>InputCardNumber</li><li>ProcessingMode</li><li>Status</li></ul>|
|Order|<ul><li>AccountId</li><li>BillingCity</li><li>BillingCountry</li><li>BillingCountryCode</li><li>BillingEmailAddress</li><li>BillingState</li><li>BillingStreet</li><li>EffectiveDate</li><li>Name</li><li>OrderedDate</li><li>OrderReferenceNumber</li><li>SalesChannelId</li><li>Status (Set this field to **Draft** for a new record, and change it to **Active** before creating the OrderSummary.)</li></ul>|
|OrderItem|<ul><li>Description</li><li>GrossUnitPrice</li><li>OrderDeliveryGroupId</li><li>OrderId</li><li>PricebookEntryId</li><li>Product2id</li><li>Quantity</li><li>TotalLineAmount</li><li>Type</li><li>UnitPrice</li></ul>|
|OrderItemAdjustmentLineItem|<ul><li>Amount</li><li>Description</li><li>Name</li><li>OrderItemId</li></ul>|
|OrderItemTaxLineItem|<ul><li>Amount</li><li>Description</li><li>Name</li><li>OrderItemAdjustmentLineItemId (if applicable)</li><li>OrderItemId</li><li>Rate</li><li>TaxEffectiveDate</li><li>Type</li></ul>|
|OrderDeliveryGroup|<ul><li>DeliverToCity</li><li>DeliverToCountry</li><li>DeliverToName</li><li>DeliverToPostalCode</li><li>DeliverToState</li><li>DeliverToStreet</li><li>EmailAddress</li><li>OrderDeliveryMethodId</li><li>OrderId</li></ul>|
|PaymentGroup|<ul><li>SourceObjectId</li></ul>|
|PaymentAuthorization|<ul><li>AccountId</li><li>Amount</li><li>PaymentGatewayId</li><li>PaymentGroupId</li><li>PaymentMethodId</li><li>ProcessingMode</li><li>Status</li></ul>|
|Payment|<ul><li>AccountId</li><li>Amount</li><li>Date</li><li>Email</li><li>PaymentGatewayId</li><li>PaymentGroupId</li><li>PaymentMethodId</li><li>Phone</li><li>ProcessingMode</li><li>Status</li><li>Type</li></ul>|

