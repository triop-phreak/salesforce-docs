---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a7fef65fd6e3179671c228cdd5c8d4972b1e602dee250f39a395b48c39e43d87
title: Context Query Tags Leaner (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/context-service/resources/connect-resources-context-query-lean-tag.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-resources-context-query-lean-tag.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: dabb652d0a42cb2d2e5871471ddbccdfbe373c6f75bd85648efcefc81a5bbebb
products:
  - Industry Solutions
---

# Context Query Tags Leaner (POST)

Query tags and return a memory-optimized (leaner) result suitable for Apex and low-heap clients. Eliminate redundant metadata to reduce heap usage and payload size.

## Resource



```nolang
/connect/contexts/query-tags-leaner
```

## Resource Example



```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/contexts/query-tags-leaner
```

{yourInstance} is the domain name of your Salesforce instance.

## Available Version

68.0

## HTTP Methods

POST

## Request Body for POST

### JSON Example



```nolang
{
  "contextId": "0000000s07fm061002917633740427233ff03037a8fe48048696667781ec824c",
  "tags": [
    "Contact_FirstName",
    "Contact_Email"
  ]
}
```

### Properties

| Name        | Type     | Description                                                                                        | Required or Optional | Available Version |
| ----------- | -------- | -------------------------------------------------------------------------------------------------- | -------------------- | ----------------- |
| `contextId` | String   | ID of the context to query.                                                                        | Required             | 66.0              |
| `tags`      | String[] | List of tag names to query from the context. Tags can include both attribute-level and node-level. | Required             | 66.0              |

## Response Body for POST

[Leaner Query Tags Result](https://developer.salesforce.com/docs/industries/industries-common-dev/responses/connect-responses-leaner-query-tags-result.md)
