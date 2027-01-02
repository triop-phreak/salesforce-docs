---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 62296404f80e2c498d7d83432604db0554fb35b3c8b37f80b5a77ec613874758
title: Renew Contract (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-group-benefits/business-apis/resources/connect-resources-renew-contract.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-resources-renew-contract.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 50d819cce0f5c0b02fac993e37c4134dbe6eebd4affd05bdcc64d41a0ae9c6d5
products:
  - Insurance
---

# Renew Contract (POST)

Create a renewed insurance contract from a renewal quote, carrying forward the applicable contract details and line items for the next coverage term.

## Resource


```nolang
/connect/insurance/contracts/actions/renew
```

## Resource Example

Replace `{yourInstance}` with the My Domain name of your Salesforce org.


```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/insurance/contracts/actions/renew
```

## Available Version

68.0

## HTTP Methods

POST

## Request Body for POST


[Insurance Contract Renewal Input](https://developer.salesforce.com/docs/industries/insurance-developer-guide/requests/connect-requests-insurance-contract-renewal-input.md)

## Response Body for POST

[Contract Renewal Response](https://developer.salesforce.com/docs/industries/insurance-developer-guide/responses/connect-responses-insurance-contract-renewal.md)

