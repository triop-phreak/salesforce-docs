---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: eb5cc989280a35995055e9082bb0e43458d9a2d82bd10a3cd13394753d58c0d4
title: Importing Data When Using Salesforce B2C Commerce
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/order-management/guides/order-management/order-management-importing-data-using-b2c-commerce.md
canonical_url: https://developer.salesforce.com/docs/commerce/salesforce-order-management/guide/order-management-importing-data-using-b2c-commerce.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9de9d61659a2ab52b1f00ed81a7ca75086e99a447720509b9972d727cb2e83a4
products:
  - Salesforce Order Management
---

# Importing Data When Using Salesforce B2C Commerce

If you import data that’s used by the B2C Commerce integration, such as product or shopper data, keep it synchronized with your B2C Commerce data. Otherwise, the integration can’t recognize it.

For example, when the integration creates an OrderItem record, it searches for a Product2 record whose ProductCode or StockKeepingUnit matches the product ID in the order data. If you import catalog product data and the ProductCode and StockKeepingUnit values don’t match the product ID values in B2C Commerce, the integration can’t recognize those products. In that case, the integration can add the wrong products to orders or create duplicate Product2 records.

This table lists some of the data fields that the integration uses to look up records. If you import or create these objects, keep them synchronized with your B2C Commerce data.

|Order Management Object Field|B2C Commerce Data|
|-----------------------------|-----------------|
|OrderDeliveryMethod.ReferenceID|Shipping Method ID|
|Product2.ProductCode or Product2.StockKeepingUnit|Product ID|
|PaymentGateway.ReferenceID|Payment Processor ID|
|SalesChannel.SalesChannelName|Site ID or Domain ID|
|<ul><li>For a person account: Account.PersonEmail</li><li>For other accounts: Contact.Email field</li></ul>|Customer Email Address|
|Account.Name|<ul><li>For an individual shopper not using a person account: Customer Billing Address First Name and Last Name concatenated</li><li>For a business shopper: Customer Billing Address Company Name</li></ul>|

## The OrderSummary ExternalReferenceIdentifier Field

Starting in API version 55.0, the B2C Commerce integration uses the OrderSummary.ExternalReferenceIdentifier field to prevent duplicate orders. When an order is ingested from B2C Commerce, this field is set to _B2C realm ID_ + "\_" + _B2C instance ID_ + "@" + _B2C Commerce catalog/domain ID_ + "@" + _B2C Commerce order number_. If you create other orders in Salesforce, give them unique ExternalReferenceIdentifier values.

**note:** If you use High Scale Orders, the PendingOrderSummary.ExternalReferenceIdentifier field is also set.

**note:** In API version 55.0, the standard B2C Commerce integration set this value to "SFDC" + "@" + _nanotime_ + "@" + _UUID_ and High Scale Orders set it to the value used in later versions.

