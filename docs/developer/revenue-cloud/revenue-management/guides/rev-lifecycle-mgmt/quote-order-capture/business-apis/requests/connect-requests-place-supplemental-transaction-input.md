---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b8910e25bbe709e6051b2caca6587a5a32df87271dd6fa36c658fed7a3158447
title: Supplemental Transaction Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/quote-order-capture/business-apis/requests/connect-requests-place-supplemental-transaction-input.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-requests-place-supplemental-transaction-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8425fb7ebba9ec21cfd1e2b5f5b2019d83e89b74572959117b16b791f9d6c1d9
products:
  - Revenue Cloud
---

# Supplemental Transaction Input

Input representation of the details of the request to create a supplemental order.

## JSON Example

This sample creates a supplemental order, which is a clone of the original order. The supplemental order is related to the original order.


```nolang
{
  "relatedSalesTransactionId": "801S70000001VKgIAM"
}
```

This sample overrides a field value of an order line item to supplement the order item with ID value as `802SG000003vZ15YAE`.


```nolang
{
    "relatedSalesTransactionId": "801S70000001VKgIAM",
    "pricingPref": "System",
    "supplementalGraph": {
        "graphId": "1",
        "records": [
            {
                "referenceId": "refOrder",
                "record": {
                    "attributes": {
                        "type": "Order",
                        "method": "PATCH",
                        "id": "801S70000001VKgIAM"
                    },
                    "EffectiveDate": "2025-03-01",
                    "QuoteId": "0Q0xx0000004DQ4CAM"
                }
            },
            {
                "referenceId": "refOrderItem",
                "record": {
                    "attributes": {
                        "type": "OrderItem",
                        "method": "PATCH",
                        "id": "802SG000003vZ15YAE"
                    },
                    "QuoteLineItemId": "0Q0xx0000004E2mYLK"
                }
            }
        ]
    }
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`pricingPref`|String|Pricing preference for this supplemental transaction or order ingestion process. If `pricingPref` value is defined as either `Force` or `System`, the supplemental order can have a different pricing from the original order.|Optional|64.0|
|`relatedSales​TransactionId`|String|Related or the original sales transaction upon which a supplemental transaction is created.|Required|64.0|
|`supplemental​Graph`|[Object Graph Input](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-requests-object-graph-input.md)|The sObject graph that represents a payload with the additional changes to be ingested. The attribute's HTTP method must be PATCH. The attribute ID must be the ID of the original order or order item that you want to supplement.|Optional|64.0|

Valid values are:

-   `Force`—Enforces pricing during the creation of sales transactions.
-   `Skip`—Skips pricing during the creation of sales transactions.
-   `System`—Determines whether a pricing calculation is required.

