---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bb4c62807665717c4b5554262413103b12ec5c7c5df8e9ffe181df6935f262d4
title: Issue Contract From Quote Asynchronous (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-group-benefits/business-apis/resources/connect-resources-create-contract-from-quote.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-resources-create-contract-from-quote.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 78816b558cba578e341bd49b2f5adc25c64591144d572fcc7b4a910608fcda24
products:
  - Insurance
---

# Issue Contract From Quote Asynchronous (POST)

Create a group benefits contract from a quote. This API supports asynchronous operation for long-running conversions.

## Resource


```nolang
/connect/insurance/contracts
```

## Resource Example

Replace `{yourInstance}` with the My Domain name of your Salesforce org.


```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/insurance/contracts
```

## Available Version

65.0

## HTTP Methods

POST

## Request Body for POST


[Contract Creation Input](https://developer.salesforce.com/docs/industries/insurance-developer-guide/requests/connect-requests-insurance-contract-creation-input.md)

## Response Body for POST

[Contract Creation Response](https://developer.salesforce.com/docs/industries/insurance-developer-guide/responses/connect-responses-insurance-contract-creation-output.md)

