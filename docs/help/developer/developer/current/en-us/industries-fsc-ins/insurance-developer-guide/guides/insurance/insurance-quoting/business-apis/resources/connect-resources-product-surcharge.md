---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 76ee88f066767ebe57d0d5efe5f385c32dd13b0dad249cc5e2eb2f27ebd7f6f4
title: Insurance Product Surcharge (PATCH)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-quoting/business-apis/resources/connect-resources-product-surcharge.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-resources-product-surcharge.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5a41b44325f9cf148e968a5b84593037fa6b8e09fac30b19e15f8e2cf0140f31
products:
  - Insurance
---

# Insurance Product Surcharge (PATCH)

Update or fetch a product surcharge for a root product.

## Resource

`{productSurchargeId}` is a placeholder.


```nolang
/connect/insurance/product-surcharges/{productSurchargeId}
```

## Resource Example

Replace `{yourInstance}` with the My Domain name of your Salesforce org. `{productSurchargeId}` is a placeholder.


```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/insurance/product-surcharges/{productSurchargeId}
```

## Available Version

63.0

## HTTP Methods

PATCH

## Request Body for PATCH


[Product Surcharge Patch Input](https://developer.salesforce.com/docs/industries/insurance-developer-guide/requests/connect-requests-product-surcharge-patch-input.md)

## Response Body for PATCH

[Product Surcharge Patch](https://developer.salesforce.com/docs/industries/insurance-developer-guide/responses/connect-responses-product-surcharge-patch-output.md)

