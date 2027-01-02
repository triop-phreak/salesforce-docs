---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1f746456b79e77f129745d51204a785c2e6a9bfcda617648fc21e4b2f7bc8861
title: Actionable List Member Queues (GET) Resource
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/actionable-list-members/connect-resources-fetch-queues.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-resources-fetch-queues.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3328f4a5dd7d808af41e87228733d3a8daea5a4e88be5bf1349de29bb0ca5140
products:
  - Industry Solutions
---

# Actionable List Member Queues (GET) Resource

Fetch a list of queues that contain the actionable list member as a supported object.

## Resource



```nolang
/connect/sales-excellence/actionable-list-member/queues
```

## Resource Example



```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0connect/sales-excellence/actionable-list-members/queues?searchTerm=Queue1&nextPageCursor=0xsgtef
```

{yourInstance} is the domain name of your Salesforce instance.

## Available Version

59.0

## Requires Chatter

No

## HTTP Methods

GET

## Request Parameters for GET

| Parameter Name   | Type   | Description                             | Required or Optional | Available Version |
| ---------------- | ------ | --------------------------------------- | -------------------- | ----------------- |
| `nextPageCursor` | String | Cursor to fetch the next set of queues. | Optional             | 59.0              |
| `searchTerm`     | String | Search term to fetch the queues.        | Optional             | 59.0              |

## Response Body for GET

[Actionable List Member Queues](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-actionable-list-member-queues.md)
