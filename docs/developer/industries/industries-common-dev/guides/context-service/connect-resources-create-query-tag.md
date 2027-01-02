---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 03d0743057d579d65aa79c6cd1b141510bbe959d9a4ea273f973c0eb4c96126d
title: Query Tags (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/context-service/connect-resources-create-query-tag.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-resources-create-query-tag.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c2ca1d1d72dd8c8f28029bd84955e175ecc9849bce0d0f8b3a21e1794191dcb9
products:
  - Industry Solutions
---

# Query Tags (POST)

Create query tags within a defined context

## Resource



```nolang
/connect/contexts/query-tags
```

## Example



```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/contexts/query-tags
```

{yourInstance} is the domain name of your Salesforce instance.

## Available Version

59.0

## Requires Chatter

No

## HTTP Methods

POST

## Request Body for POST

### JSON Example



```nolang
{
  "contextId": "3729ed60-d16d-41b8-8951-9ad4f6407ad2",
  "tags": [
    "Order"
  ]
}
```

### Properties

| Name        | Type     | Description                                           | Required or Optional | Available Version |
| ----------- | -------- | ----------------------------------------------------- | -------------------- | ----------------- |
| `contextId` | String   | ID of the context record.                             | Required             | 59.0              |
| `tags`      | String[] | List of query tags to be queried within this context. | Required             | 59.0              |

## Response Body for POST

[Query Tags Result](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-query-tags-result.md)
