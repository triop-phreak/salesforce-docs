---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6244f7aa8e72731852f3ea0acc891efa4526218b84148980c6fbea6507f8bcb0
title: Issue Contract From Quote (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-group-benefits/business-apis/resources/connect-resources-issue-contract.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-resources-issue-contract.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3ca722fae7c8b17161b22c58d3e4a916f16c50fc9963e631d51b9838ac27a2ba
products:
  - Insurance
---

# Issue Contract From Quote (POST)

Create a contract from a quote synchronously, along with contract group plans and attributes, based on the quote configuration for new business.

## Resource


```nolang
/connect/insurance/contracts/actions/issue
```

## Resource Example

Replace `{yourInstance}` with the My Domain name of your Salesforce org.


```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/insurance/contracts/actions/issue
```

## Available Version

68.0

## HTTP Methods

POST

## Request Body for POST


[Insurance Issue Contract Input](https://developer.salesforce.com/docs/industries/insurance-developer-guide/requests/connect-requests-insurance-issue-contract-input.md)

## Response Body for POST

[Issue Contract Response](https://developer.salesforce.com/docs/industries/insurance-developer-guide/responses/connect-responses-insurance-issue-contract.md)

