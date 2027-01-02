---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1d0968728e6704592f5ef35c7a749a3631ca41515e6ec42755aff427e39170c3
title: Insurance Product Clause (PATCH)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-quoting/business-apis/resources/connect-resources-insurance-product-clause-update.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-resources-insurance-product-clause-update.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c6a22637cee667af58179ae7f0876b16079aa802820cf8f58e6c508d4e43ddf1
products:
  - Insurance
---

# Insurance Product Clause (PATCH)

Update an existing product clause for a root product.

## Resource

`{productClauseId}` is a placeholder.


```nolang
/connect/insurance/product-clauses/{productClauseId}
```

## Resource Example

Replace `{yourInstance}` with the My Domain name of your Salesforce org.


```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/insurance/product-clauses/0j4xx0000000001AAA
```

## Available Version

65.0

## HTTP Methods

PATCH

## Path Parameter for PATCH

|Parameter Name|Type|Description|Required or Optional|Available Version|
|--------------|----|-----------|--------------------|-----------------|
|`productClauseId`|String|ID of the product clause that must be updated.|Required|65.0|

## Request Body for PATCH


[Product Clause Update Input](https://developer.salesforce.com/docs/industries/insurance-developer-guide/requests/connect-requests-insurance-update-product-clause-input.md)

## Response Body for PATCH

[Product Clause Update Details](https://developer.salesforce.com/docs/industries/insurance-developer-guide/responses/connect-responses-insurance-update-product-clause-output.md)

