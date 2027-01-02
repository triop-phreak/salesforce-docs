---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a38f572f61da8db04f8f3aec478b788d0fe7902b66404e1b4df78355b5aba6fb
title: Order
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-execution-platform/references/base-data-model-mapping-order.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/base-data-model-mapping-order.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8cd989657b3a388e7cc353ee13863a140c4cfc4e45d2785bf09e780bd8d301bf
products:
  - Consumer Goods
---
# Order

## Existing fields

|Field|Usage|Required for Functionality|
|---|---|---|
|`AccountId`|References the customer that places the order. Finds the orders of a customer, copies orders, attaches signatures, and builds historic product lists.|Yes|
|`CompanyAuthorizedById`|Identifies the user who is responsible for the order. Appears in the order overview and works as a filter there.|Yes|
|`GrandTotalAmount`|Stores the gross total of the order. Appears on the receipt and supports search in the order overview.|Yes|
|`LastPricedDate`|Stores the time of the most recent price calculation.||
|`OrderedDate`|Stores the date when the order is placed.||
|`OrderManagementReferenceIdentifier`|Stores the order reference that the customer uses.||
|`OrderReferenceNumber`|Stores the human-readable order number. Supports search in the order overview.||
|`StatusCode`|Stores the order status, such as Draft or Released. Works as a filter in the overview and picks orders for historic products.|Yes|
|`TotalAdjProductAmtWithTax`|Stores the total of the adjusted product amounts, including tax.||
|`TotalRoundedLineAmount`|Stores the rounded sum of the order lines. Appears as the merchandise value on the receipt.||

## New fields

|Field|Usage|Required for Functionality|
|---|---|---|
|`AppliedDiscount`|Stores the discount percentage that applies to the whole order.||
|`BillRecipientAccountId`|References the customer who receives the invoice.||
|`DeliveryDate`|Stores the requested delivery date. Supports search in the overview, is editable on the header tab, is validated on entry, and serves as the pricing date when the order type specifies it.|Yes|
|`DeliveryRecipientAccountId`|References the customer who receives the delivery, which is the ship-to customer. Appears on the order and picks delivery-specific settings.||
|`DocReleaseTime`|Stores the time when the order is released.||
|`DocumentTransactionType`|Stores the transaction type of the order document. Appears read-only on the header tab and supports search in the overview.|Yes|
|`DocumentType`|Stores the document type of the order. Appears read-only on the header tabs.|Yes|
|`EffectivePricingDate`|Stores the date that the system uses to calculate prices for the order.||
|`FulfillmentAccountId`|References the wholesaler or broker who fulfills the order.||
|`InvoiceIdentifier`|Stores the invoice number that is linked to the order.||
|`IsReleasedOnMobile`|Indicates that the order is released from the mobile device.||
|`OrderSpecId`|References the order type, which is the Order Specification that the order is based on. Filters the overview and the historic products by order type.|Yes|
|`PayerAccountId`|References the customer who pays for the order.||
|`VisitId`|References the visit during which the sales representative takes the order.|Yes|
