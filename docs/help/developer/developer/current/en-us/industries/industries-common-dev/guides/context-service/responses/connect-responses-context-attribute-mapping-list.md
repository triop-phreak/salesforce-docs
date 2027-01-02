---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 486c2a079bcf9fd55c97efab3aa068377532649a0baf868506ec064fa3c86dae
title: Context Attribute Mapping List
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/context-service/responses/connect-responses-context-attribute-mapping-list.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-context-attribute-mapping-list.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 404153498f600dca7d97116b8d7369793687d7f0e0feaf5642c4c3f4aab3c12a
products:
  - Industry Solutions
---

# Context Attribute Mapping List

Output representation of list of context attribute mappings.

| Property Name                   | Type                                                                          | Description                                                            | Filter Group and Version | Available Version |
| ------------------------------- | ----------------------------------------------------------------------------- | ---------------------------------------------------------------------- | ------------------------ | ----------------- |
| `contextAttributeMappingListId` | String                                                                        | Unique ID. Required for LDS.                                           | Small, 59.0              | 59.0              |
| `contextAttributeMappings`      | [Context Attribute Mapping](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-context-attribute-mapping.md)[] | List of context attribute mappings.                                    | Small, 59.0              | 59.0              |
| `isSuccess`                     | Boolean                                                                       | Indicates whether the request is successful (`true`) or not (`false`). | Small, 59.0              | 59.0              |
