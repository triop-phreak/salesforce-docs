---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9143ff8e1df71914cd0393f3cfc07bb2e94cf17b8b56e155c401bcefff5a1156
title: Query Tags Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/context-service/connect-requests-query-tags-input.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-query-tags-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 02631e8f62f3ea8672e51463986b29b47e133bcf6f3c5d8d67d4b4f42ed14903
products:
  - Industry Solutions
---

# Query Tags Input

Input representation of query tags to be created with a defined context.

## JSON Example



```nolang
{
  "contextId": "3729ed60-d16d-41b8-8951-9ad4f6407ad2",
  "tags": [
    "Order"
  ]
}
```

## Properties

| Name        | Type     | Description                                           | Required or Optional | Available Version |
| ----------- | -------- | ----------------------------------------------------- | -------------------- | ----------------- |
| `contextId` | String   | ID of the context record.                             | Required             | 59.0              |
| `tags`      | String[] | List of query tags to be queried within this context. | Required             | 59.0              |
