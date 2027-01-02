---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6122124b6b1581a0d2f83ffa453f9557bcc9640b13885a55a5cc893f0335cbad
title: Context Attribute List Output
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/context-service/responses/connect-responses-context-attribute-list.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-context-attribute-list.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 02a2ab31e5a9fbfc75b3d173a9e151ebf8135fca397b1485a57a0eb3d0052c49
products:
  - Industry Solutions
---

# Context Attribute List Output

Output representation of list of context attributes.

| Property Name            | Type                                                                 | Description                 | Filter Group and Version | Available Version |
| ------------------------ | -------------------------------------------------------------------- | --------------------------- | ------------------------ | ----------------- |
| `attributes`             | [Context Attribute Output](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-context-attribute.md)[] | List of attributes.         | Small, 59.0              | 59.0              |
| `contextAttributeListId` | String                                                               | Unique ID. Required for LDS | Small, 59.0              | 59.0              |
| `contextNodeId`          | String                                                               | ID of context node.         | Small, 59.0              | 59.0              |
| `isSuccess`              | Boolean                                                              | Success                     | Small, 59.0              | 59.0              |
