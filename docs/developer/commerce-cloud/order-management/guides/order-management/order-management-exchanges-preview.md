---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 27509bb6da8857ba8754e77f8e4dabbb9b225298d637ce6bc322e5cc225da3cd
title: Preview Cart for an Exchange Order
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/order-management/guides/order-management/order-management-exchanges-preview.md
canonical_url: https://developer.salesforce.com/docs/commerce/salesforce-order-management/guide/order-management-exchanges-preview.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c3ca4e633ed84403fed9015f4f7fa5804e62be1cded7e029694fa3aa89e58f39
products:
  - Salesforce Order Management
---

# Preview Cart for an Exchange Order

Before submitting an exchange request, we recommend previewing the balance state for the exchange order. Previewing can help you determine what functions are necessary, especially for uneven exchanges.

|Required Editions|
|-----------------|
|Available in: **Enterprise**, **Unlimited**, and **Developer** Editions|

There are three outcomes of an uneven exchange.

-   Additional funds are needed because the web cart’s total amount is larger than the return order amount being returned: `WebCart.GrandTotalAmount`() \> `ReturnOrder.GrandTotalAmoun`t()
-   A refund is needed because where the total amount being refunded is greater than the web cart total: `WebCart.GrandTotalAmount() `\< `ReturnOrder.GrandTotalAmount()`
-   The exchange is an even exchange, where the totals equal each other: `WebCart.GrandTotalAmount()` =` ReturnOrder.GrandTotalAmount()`

To preview the cart, set the `orderSummaryId` (`mainOrderSummaryId`), `exchangeCartId`, and `referenceId` (`returnOrderId`) to be neither null nor empty. They must have valid Salesforce IDs and must represent a valid entity.

The `ReferenceId` must be type `ReturnOrder`. The return order `StatusCategory` must be activated. `ReturnOrderId` (`ReferenceId`) must belong to `MainOrderSummaryId`.

The minimum cart must contain at least one product and delivery group. Make sure that the cart belongs to the same account as the `OrderSummary` `OrderSummary.Account` equals `cart.Account`.

The preview response might look like this example.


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
  "orderSummaryId": "1OsSB000000UdWz0AK",
  "success": true
  }
 
```

**See Also**  


-   [API Framework for Exchanges with RMA Returns](https://developer.salesforce.com/docs/commerce/salesforce-order-management/guide/order-management-exchanges-playbook.md)
-   [*Salesforce Help*: Exchanges with RMA Returns Overview](https://help.salesforce.com/s/articleView?id=commerce.om_exchanges_rma_overview.htm&type=5)

