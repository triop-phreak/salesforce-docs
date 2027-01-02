---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8bb9dabcf6ab433c51e384d9be352890ed1eed64af1246525c78b00fb56c2a71
title: Context Node Mapping List Output
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/context-service/responses/connect-responses-context-node-mapping-list.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-context-node-mapping-list.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c8474c81af73fc4cdf469f588485141b5f8fc361450983d21158b40604849175
products:
  - Industry Solutions
---

# Context Node Mapping List Output

Output representation of list of context node mappings.

| Property Name              | Type                                                                       | Description                                                      | Filter Group and Version | Available Version |
| -------------------------- | -------------------------------------------------------------------------- | ---------------------------------------------------------------- | ------------------------ | ----------------- |
| `contextNodeMappingListId` | String                                                                     | Unique ID. Required for LDS.                                     | Small, 59.0              | 59.0              |
| `contextNodeMappings`      | [Context Node Mapping Output[]](connect-responses-context-node-mapping.md) | List of context node mappings                                    | Small, 59.0              | 59.0              |
| `isSuccess`                | Boolean                                                                    | Specifies if the operation is success (`true`) or not (`false`). | Small, 59.0              | 59.0              |
