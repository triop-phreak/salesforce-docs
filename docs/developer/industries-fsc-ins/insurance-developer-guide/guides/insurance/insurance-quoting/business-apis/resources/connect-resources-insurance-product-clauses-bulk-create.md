---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cb0f2e5902cb1e384c7725c6b307a2e3bc2a8ae2ebcfe58fc71eadcc0323636e
title: Insurance Product Clause Bulk (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-quoting/business-apis/resources/connect-resources-insurance-product-clauses-bulk-create.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-resources-insurance-product-clauses-bulk-create.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 11da36e5e5ab01766c90e2c72414575a4ab537faa79771ced417842ef05eddf1
products:
  - Insurance
---

# Insurance Product Clause Bulk (POST)

Create one or multiple product clauses at once.

## Resource


```nolang
/connect/insurance/product-clauses/bulk
```

## Resource Example

Replace `{yourInstance}` with the My Domain name of your Salesforce org.


```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/insurance/product-clauses/bulk
```

## Available Version

65.0

## HTTP Methods

POST

## Request Body for POST


[Bulk Product Clause Input](https://developer.salesforce.com/docs/industries/insurance-developer-guide/requests/connect-requests-insurance-bulk-create-product-clause-input.md)

## Response Body for POST

[Product Clause Creation Details](https://developer.salesforce.com/docs/industries/insurance-developer-guide/responses/connect-responses-insurance-create-product-clause-list-output.md)

