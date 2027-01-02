---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cbb507d33e46c78772b3889b0d42e775f56c1c09858e8eed2873fafd790a38f6
title: Pricing Process Execution Details for Line Items
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/pricing/business-apis/responses/connect-responses-process-execution-line-item-details-get-output.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-process-execution-line-item-details-get-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b05843ab11a61c458c902ed18b2085e57945e1762c504fd9c9a4d726caf8119b
products:
  - Revenue Cloud
---

# Pricing Process Execution Details for Line Items

Output representation of the pricing process execution details for the line items along with the error details and response generation status.

## JSON Example


```nolang

 {
  "error": {},
  "isSuccess": true,
  "lineItemDetailsList": [
    {
      "lineItemId": "LineItem1",
      "status": "Success"
    },
    {
      "lineItemId": "LineItem2",
      "status": "Success"
    },
    {
      "lineItemId": "LineItem3",
      "status": "Failure"
    }
  ]
}
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`error`|[Pricing Error Response](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-pricing-error-response.md)|Error encountered during the processing of the API request.|Small, 63.0|63.0|
|`isSuccess`|Boolean|Indicates whether the response was generated successfully (`true`) or not (`false`).|Small, 63.0|63.0|
|`lineItemDetails​List`|[Line Item Details Response](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-process-execution-line-item-details-response.md) []|List of the line items for which the pricing process is executed.|Small, 63.0|63.0|

