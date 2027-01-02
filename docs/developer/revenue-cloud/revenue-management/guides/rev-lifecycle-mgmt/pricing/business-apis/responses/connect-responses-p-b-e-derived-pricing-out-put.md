---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 50e55c35e4308434f848109c987b2e5c8626fd1b96192f94c87abb33765bd9f8
title: PBE Derived Pricing
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/pricing/business-apis/responses/connect-responses-p-b-e-derived-pricing-out-put.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-p-b-e-derived-pricing-out-put.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f0ca4b029549efa0fea29d4adf479e8d6698c0882f3aa0fa8e58ab08813ff39d
products:
  - Revenue Cloud
---

# PBE Derived Pricing

Output representation of the response that includes the source product for the Price Book Entry (PBE) derived pricing.

## JSON Example


```nolang
{
"productId":"01txx0000006i2SAAQ",
"pricebookEntryId":"01uxx0000008yYcAAI",
"effectiveFrom":"2020-01-01T22:53:20.000Z",
"effectiveTo":"2021-01-01T22:53:20.000Z"
}
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`error`|[Pricing Error Response](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-pricing-error-response.md)[]|Displays the error while processing the request.|Small, 61.0|61.0|
|`isSuccess`|Boolean|Indicates whether the request is successful (`true`) or not (`false`).|Small, 61.0|61.0|
|`source​ProceductId`|String|ID of the source product.|Small, 61.0|61.0|

