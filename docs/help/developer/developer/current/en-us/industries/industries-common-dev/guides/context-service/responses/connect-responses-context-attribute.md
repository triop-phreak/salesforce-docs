---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 17d783b64d30b7dcd85836972381b83e3ac14650396b71b07d5d3ffd30ca5c79
title: Context Attribute Output
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/context-service/responses/connect-responses-context-attribute.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-context-attribute.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 48b7071ee688df2713ec2cfe29e748e7f678ea318814fbed7f8f2307d4e1d1b9
products:
  - Industry Solutions
---

# Context Attribute Output

Output representation of the context attribute.

| Property Name        | Type                                                                  | Description                                                              | Filter Group and Version | Available Version |
| -------------------- | --------------------------------------------------------------------- | ------------------------------------------------------------------------ | ------------------------ | ----------------- |
| `attributeTags`      | [Context Attribute Tag](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-context-attribute-tag.md)[] | List of context attribute tags.                                          | Small, 59.0              | 59.0              |
| `contextAttributeId` | String                                                                | ID of this context attribute.                                            | Small, 59.0              | 59.0              |
| `dataType`           | String                                                                | Data type of the context attribute.                                      | Small, 59.0              | 59.0              |
| `domainSet`          | String                                                                | Comma separated node names referenced by this attribute.                 | Small, 59.0              | 59.0              |
| `fieldType`          | String                                                                | Field type of the attribute.                                             | Small, 59.0              | 59.0              |
| `isKey`              | Boolean                                                               | Specifies if it used for transposable feature (`true`) or not (`false`). | Small, 59.0              | 59.0              |
| `isSuccess`          | Boolean                                                               | Specifies if the operation is success (`true`) or not (`false`).         | Small, 59.0              | 59.0              |
| `isValue`            | Boolean                                                               | Specifies if it used for transposable (`true`) or not (`false`).         | Small, 59.0              | 59.0              |
| `name`               | String                                                                | Name of the attribute.                                                   | Small, 59.0              | 59.0              |
| `parentNodeId`       | String                                                                | ID of (parent) context node.                                             | Small, 59.0              | 59.0              |
