---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: dd16bd7221e396170ef5edc40fabc6a913f58418e7ab277dd4177e71c2b32b3b
title: Insurance Product Clause Generation (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-quoting/business-apis/resources/connect-resources-insurance-product-clauses-generate.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-resources-insurance-product-clauses-generate.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4ceef6563874b97e38197ae03005428852f68c06bbbca27ab5893eff5e5df93b
products:
  - Insurance
---

# Insurance Product Clause Generation (POST)

Generate product clauses based on quote and context information.

## Resource


```nolang
/connect/insurance/product-clauses/clause-generation
```

## Resource Example

Replace `{yourInstance}` with the My Domain name of your Salesforce org.


```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/insurance/product-clauses/clause-generation
```

## Available Version

65.0

## HTTP Methods

POST

## Request Body for POST


[Product Clause Generation Input](https://developer.salesforce.com/docs/industries/insurance-developer-guide/requests/connect-requests-insurance-clause-generation-input.md)

## Response Body for POST

[Product Clause Generation Details](https://developer.salesforce.com/docs/industries/insurance-developer-guide/responses/connect-responses-insurance-clause-generation-output.md)

