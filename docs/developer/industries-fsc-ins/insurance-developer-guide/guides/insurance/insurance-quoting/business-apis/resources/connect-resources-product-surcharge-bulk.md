---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cfed61480d4e5d86ae72b45c175087320abba3d46ea71675da8cd1629dc0a337
title: Insurance Product Surcharge Bulk (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-quoting/business-apis/resources/connect-resources-product-surcharge-bulk.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-resources-product-surcharge-bulk.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: df07dd7562cff64b1031dd2233e81fed5be0947e3745b30f537627f7d0f8f90e
products:
  - Insurance
---

# Insurance Product Surcharge Bulk (POST)

Create one or more product surcharges to associate with a root product.

## Resource


```nolang
/connect/insurance/product-surcharges/bulk
```

## Resource Example

Replace `{yourInstance}` with the My Domain name of your Salesforce org.


```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/insurance/product-surcharges/bulk
```

## Available Version

63.0

## HTTP Methods

POST

## Request Body for POST


[Product Surcharge Bulk Post Input](https://developer.salesforce.com/docs/industries/insurance-developer-guide/requests/connect-requests-product-surcharge-bulk-post-input.md)

## Response Body for POST

[Product Surcharge List](https://developer.salesforce.com/docs/industries/insurance-developer-guide/responses/connect-responses-product-surcharge-list-output.md)

