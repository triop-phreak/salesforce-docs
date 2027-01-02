---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d91fb63c1f513f67cc74a5238c0345a823a08da2fc1076330ec4646ba6b86829
title: Usage Product Activation (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/usage-management/business-apis/resources/connect-resources-usage-product-activation.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-resources-usage-product-activation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 612cdcc5260583e1fe11af65bd5d97d857886021d3d2e24f7f29216d18907930
products:
  - Revenue Cloud
---

# Usage Product Activation (POST)

Activate a usage product and its related records, such as usage resources, grants, policies, and rate card entries, in a single request.

Keep these considerations in mind when you use this API.

-   In version 67.0, each request activates one product. If a request includes more than one product, the API returns the `MAX_LIMIT_EXCEEDED` error.
-   Each record in the request stays in Draft status until activation runs. If any record for the product fails to activate, the API rolls back all activations for that product.
-   The records activate in the order required by their dependencies, so a child record never activates before its parent.
-   Each request activates a maximum of 200 records, including the product and all of its associated child records. If the request exceeds 200 records, the API returns the `MAX_LIMIT_EXCEEDED` error.

## Resource


```nolang
/revenue/usage-management/usage-products/actions/activate
```

## Resource Example


```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/revenue/usage-management/usage-products/actions/activate
```

## Available Version

67.0

## HTTP Methods

POST

## Request Body for POST

**JSON Example**


```nolang
{
  "shouldValidateProductSetup": false,
  "activationRequests": [
    {
      "productId": "01txx0000006i2gAAA",
      "usageResourceIds": [
        "0hUxx000000001",
        "0hUxx000000002"
      ]
    }
  ]
}

```

**Properties**

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`activation​Requests`|[Usage Activation Request Input](https://developer.salesforce.com/docs/revenue/revenue-management/requests/connect-requests-usage-activation-request-input.md)[]|List of activation requests. Each entry identifies a product and the usage resources to activate for that product. This list accepts only one entry. If you include more, the API returns the `MAX_LIMIT_EXCEEDED` error.|Required|67.0|
|`shouldValidate​ProductSetup`|Boolean|Indicates whether to run product setup validation before activation (`true`) or not (`false`). The default value is `true`.|Optional|67.0|

## Response Body for POST

[Usage Product Activation](https://developer.salesforce.com/docs/revenue/revenue-management/responses/connect-responses-usage-activation-output.md)

