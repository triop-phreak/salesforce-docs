---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 82bddb61869aeacaba47cdb3b24b0570c462279e80ed5161465eaf539e447e19
title: Submit Cart for an Exchange Order
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/order-management/guides/order-management/order-management-exchanges-submit.md
canonical_url: https://developer.salesforce.com/docs/commerce/salesforce-order-management/guide/order-management-exchanges-submit.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 69dd9302ca1fe7a9d68c39f9d4e3be530963d1436afdcf9ef80891563ab347c9
products:
  - Salesforce Order Management
---

# Submit Cart for an Exchange Order

After you’ve previewed the cart, it’s almost time to submit the exchange. There are a few considerations to keep in mind while creating the submit for the exchange.

|Required Editions|
|-----------------|
|Available in: **Enterprise**, **Unlimited**, and **Developer** Editions|

Before creating your submit order, validate that `orderSummaryId` (`MainOrderSummaryId`), `exchangeCartId`, and `referenceId`:

-   Aren’t null or empty
-   Are valid Salesforce IDs
-   Represent a valid entity

The `referenceId` must be type `ReturnOrder`. Make sure the `ReturnOrder’s` `StatusCategory` is Activated or Pending.

Make sure the `ReturnOrderId` belongs to the `MainOrderSummaryId`.

The cart for an exchange needs at least one product and at least one delivery group. The cart must belong to the same account as the `OrderSummary`. Make sure the `OrderSummary.Account `equals the `cart.Account`.

## Input Fields for the Submit Cart to Exchange Order API Representation

|Name|Type|Description|Required or Optional|
|----|----|-----------|--------------------|
|`mainOrderSummaryId`|String|ID of the main Order Summary.|Required|
|`exchangeCartId`|String|ID of the cart used for adding items to the exchange order.|Required|
|`referenceId`|String|Polymorphic Reference ID, which must be related to the main Order Summary. Only Return Order ID is supported.|Required|
|`paymentInfoList`|`PaymentInfoInputRepresentationList`|List of payment information if additional funds are needed for the new exchange order.<ul><li>`PaymentInfoInputRepresentation`<ul><li>String `paymentAuthorizationId`</li><li>Array[String] `paymentIds`</li><li>String `paymentMethodId`(optional)</li><li>String `lastPaymentGatewayLogId`(optional)</li><li>String `name`(optional)</li></ul></li></ul>|Optional|
|`paymentInfoItems`|Array[`PaymentInfoInputRepresentation`]|List of payment information if additional funds are needed for the new exchange order.|Optional|
|`SequenceOrderPaymentSummaryInputList`|Sequence|Ordered list of `OrderPaymentSummaries` and the reserved balance amounts to apply them to. <ul><li>Array[`SequenceOrderPaymentSummaryInputRepresentation`] sequences</li><li>String `orderPaymentSummaryId` (required)</li><li>Number amount, which uses the total Order Payment Summary balance if it’s zero or not specified.</li><li>Order Number: If the exchange is created in the order number specified, it creates an exchange with random guide as the order number</li></ul>|Optional|

## Example

The submit response might look like this example.


```nolang
{
  "changeBalances": {
  "grandTotalAmount": -47.49,
  "totalAdjDeliveryAmtWithTax": 12.94
  "totalAdjDistAmountWithTax": 0,
  "totalAdjProductAmtWithTax": -60.44,
  "totalAdjustedDeliveryAmount": 11.99,
  "totalAdjustedDeliveryTaxAmount": 0.95,
  "totalAdjustedProductAmount": -55.96,
  "totalAdjustedProductTaxAmount": -4.48,
  "totalAdjustmentDistributedAmount": 0,
  "totalAdjustmentDistributedTaxAmount": 0,
  "totalAmount": -43.97,
  "totalExcessFundsAmount": 47.49,
  "totalFeeAmount": 0,
  "totalFeeTaxAmount": 0,
  "totalRefundableAmount": 47.49,
  "totalRequiredFundsAmount": 0,
  "totalTaxAmount": -3.52
  },
  "errors": [],
  "exchangeOrderSummaryId": "1OsSB000000UdYb",
  "orderSummaryId": "1OsSB000000UdWz0AK",
  "success": true
  }
 
```

**See Also**  


-   [API Framework for Exchanges with RMA Returns](https://developer.salesforce.com/docs/commerce/salesforce-order-management/guide/order-management-exchanges-playbook.md)
-   [*Salesforce Help*: Exchanges with RMA Returns Overview](https://help.salesforce.com/s/articleView?id=commerce.om_exchanges_rma_overview.htm&type=5)

