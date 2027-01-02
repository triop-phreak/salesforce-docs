---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9ffdf4f42dbae0e26ae3691ecc307360494617223f14e7027a0ef96dd01d0929
title: Pricing Generic Response
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/pricing/business-apis/responses/connect-responses-pricing-generic-response.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-pricing-generic-response.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e847742a3bbb0e1edcb36e5c9903290c91faa2dd7d2df0391a581c1dfd58aa44
products:
  - Revenue Cloud
---

# Pricing Generic Response

Output representation of a pricing data sync request.

## JSON Example


```nolang

{
  "success": true
}

```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`error`|[Pricing Error Response](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-pricing-error-response.md)|Details from the pricing error response.|Small, 60.0|60.0|
|`success`|Boolean|Indicates whether the request is successful (`true`) or not (`false`).|Small, 60.0|60.0|

