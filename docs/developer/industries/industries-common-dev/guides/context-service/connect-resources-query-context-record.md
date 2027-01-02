---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9920d42ddef49d612cf32f8c10c9a3f4a009e8df0b99643ee76198ef468d5f2c
title: Query Context Record (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/context-service/connect-resources-query-context-record.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-resources-query-context-record.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1828b362c2c66d965590b94e578e1c24c90c64d8c325435c031b41e52a795ca3
products:
  - Industry Solutions
---

# Query Context Record (POST)

Query a context record, with the option to retrieve child records.

## Resource



```nolang
/connect/contexts/query-record
```

## Examples



```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/contexts/query-record
```

{yourInstance} is the domain name of your Salesforce instance.



```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/contexts/query-record?children=false
```

## Available Version

59.0

## Requires Chatter

No

## HTTP Methods

POST

## Request Parameters for POST

| Parameter Name | Type    | Description                                                        | Required or Optional | Available Version |
| -------------- | ------- | ------------------------------------------------------------------ | -------------------- | ----------------- |
| `children`     | Boolean | Indicates whether to retrieve child records `true` or not `false`. | Optional             | 59.0              |

## Request Body for POST

### JSON Example



```nolang
{
  "contextId": "7bc695bc-f38b-4a94-8a95-0caa50f3da53"
}
```

### Properties

| Name                       | Type     | Description                             | Required or Optional | Available Version |
| -------------------------- | -------- | --------------------------------------- | -------------------- | ----------------- |
| `attributes`               | String[] | List of attributes to be retrieved.     | Optional             | 58.0              |
| `businessObjectTypeFilter` | String   | Filter based on a business object type. | Optional             | 58.0              |
| `contextId`                | String   | The ID of the context to be queried.    | Required             | 58.0              |
| `queryPath`                | String[] | Path to the parent node.                | Optional             | 58.0              |

## Response Body for POST

[Query Context Record Result](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-query-context-record-result.md)
