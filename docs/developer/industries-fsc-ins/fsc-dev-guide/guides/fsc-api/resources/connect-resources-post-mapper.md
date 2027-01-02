---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0c9f2d3d74d407f5d63e3edec5ff6798048f84814fd0b1c36a43adafe68b1692
title: Application Mapper
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/resources/connect-resources-post-mapper.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-resources-post-mapper.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 389a79fb7e32843530d07c5346a9e616b60489b6219559ad074eab0b50c1662d
products:
  - Financial Services
---

# Application Mapper

Create financial accounts and related records from a residential loan application.

## Resource


```nolang
/connect/financialservices/mapper
```

## Available Version

49.0

## Requires Chatter

No

## HTTP Methods

POST

## Request Body for POST


[Mapper Input Representation](https://developer.salesforce.com/docs/industries/fsc-dev-guide/requests/connect-requests-entity-mapper-input.md)

## Response Example

### JSON Example


```nolang
{
  "result": {
    "assetsAndLiabilities": [
      "a03B000000735LwIAI",
      "a03B000000735LxIAI",
      "a03B000000735LyIAI"
    ],
    "customerProperties": [
      "0b8B0000000GnjdIAC"
    ],
    "errors": [],
    "financialAccounts": [
      "a0EB000000227WtMAI",
      "a0EB000000227WuMAI",
      "a0EB000000227WvMAI"
    ],
    "personAccounts": [
      "001B000001K8Zx5IAF"
    ],
    "status": "SUCCESS"
  }
}
```

## Response Body for POST

[Mapper Result Representation](https://developer.salesforce.com/docs/industries/fsc-dev-guide/responses/connect-responses-entity-mapper-result-representation.md)

