---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b376d31a1bf14576e68d88abcb44d0db47336f8e7741f788b4f098f21e8c5112
title: Context Definition List
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/context-service/responses/connect-responses-context-definition-list.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-context-definition-list.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 49a13ead87727312cb1643b52f9ba83885e5aacd4aa81f8ea2a5bbbaab0d7c88
products:
  - Industry Solutions
---

# Context Definition List

Output representation of list of context definitions.

| Property Name             | Type                                                                             | Description                                                   | Filter Group and Version | Available Version |
| ------------------------- | -------------------------------------------------------------------------------- | ------------------------------------------------------------- | ------------------------ | ----------------- |
| `contextDefinitionList`   | [Context Definition Information](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-context-definition-info.md)[] | List of context definitions.                                  | Small, 59.0              | 59.0              |
| `contextDefinitionListId` | String                                                                           | Unique ID. Required for LDS.                                  | Small, 59.0              | 59.0              |
| `isSuccess`               | Boolean                                                                          | Specifies if the output is success (`true`) or not (`false`). | Small, 59.0              | 59.0              |
