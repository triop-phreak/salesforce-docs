---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 50482cd12e73d965ec90759c781e4edcfaebd614425a9068d478dd6c8c0844d1
title: Sales Transaction
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/quote-order-capture/business-apis/responses/connect-responses-place-sales-transaction-output.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-place-sales-transaction-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3795b3a3e5dd9040779e3a5e800a1088817ee6fce00fa22730e043affa133fbe
products:
  - Revenue Cloud
---

# Sales Transaction

Output representation of the request to create a sales transaction.

## JSON Example


```nolang
{
  "contextDetails": {
    "contextId": "e055bb18-d4e8-41c3-881e-0132b9561708",
    "isBuiltInTransaction": true
  },
  "errorResponse": {
    "errorCode": "INVALID_API_INPUT",
    "message": "Include record type and method in the request and try again.",
    "referenceId": "refQuoteItem2"
  },
  "isSuccess": true,
  "salesTransactionId": "0Q0xx0000004CNYCA2",
  "statusUrl": null,
  "trackerId": null
}
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`contextDetails`|[Sales Transaction Context](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-sales-transaction-context-output.md)|Details of the context that’s created for the sales transaction.|Small, 63.0|63.0|
|`errorResponse`|[Sales Transaction Error Response](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-place-sales-transaction-error-response.md)[]|Details of the error if the operation fails.|Small, 63.0|63.0|
|`isSuccess`|Boolean|Indicates if the operation is successful (`true`) or not (`false`).|Small, 63.0|63.0|
|`salesTransactionId`|String|ID of the sales transaction, such as a quote or an order.|Small, 63.0|63.0|
|`statusUrl`|String|URL to check the status of the operation.|Small, 63.0|63.0|
|`trackerId`|String|Unique identifier assigned to a specific operation or request that's used for tracking and referencing the operation.|Small, 63.0|63.0|

The **Calculation Status** field for a quote or an order shows an intermediate status as `Saving` during the creation of a sales transaction. If the pricing calculation fails, then the **Calculation Status** field shows the `Pricing Calculation Failed` status. See [Quote standard object](https://developer.salesforce.com/docs/atlas.en-us.254.0.object_reference.meta/object_reference/sforce_api_objects_quote.htm) for a list of applicable calculation status values.

