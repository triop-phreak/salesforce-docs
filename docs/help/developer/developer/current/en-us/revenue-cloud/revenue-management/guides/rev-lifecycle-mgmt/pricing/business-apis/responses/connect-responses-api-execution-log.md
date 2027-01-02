---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 950706e0a6f4ec91bc969a561f020072aaeb5ad91d0613ba9983de4a014dc55e
title: API Execution Log Response
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/pricing/business-apis/responses/connect-responses-api-execution-log.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-api-execution-log.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7ef1be9e55037ecfcc268ea13f0e3c8076741daac2e53f401f2948c78afd5a20
products:
  - Revenue Cloud
---

# API Execution Log Response

Output representation of the execution log of a pricing waterfall request.

## JSON Example


```nolang

{
  "message": {The Pricing API execution was successful.},
  "pricingElement": {
    "adjustments": [
      {
        "adjustmentType": null,
        "adjustmentValue": null
      }
    ],
    "name": "List Price",
    "elementType": "ListPrice"
  }
}
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`message`|String []|Message of the API execution.|Small, 63.0|63.0|
|`pricingElement`|[Adjustment Details](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-adjustment-detail.md)|Details of the price adjustment of a pricing element.|Small, 63.0|63.0|

