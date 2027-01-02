---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b80f8736a0b5f93a093c1ccb2c22d6abf90c3647f66b6d799f7460b7595f70ba
title: Context Attribute Tag Output
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/context-service/responses/connect-responses-context-attribute-tag.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-context-attribute-tag.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3b01b687e711d0a866824b9a27405569c6ce67751c231c97430fdcf5a69a8b23
products:
  - Industry Solutions
---

# Context Attribute Tag Output

Output representation of context attribute tag.

| Property Name        | Type    | Description                                                          | Filter Group and Version | Available Version |
| -------------------- | ------- | -------------------------------------------------------------------- | ------------------------ | ----------------- |
| `contextAttributeId` | String  | ID of (parent) context attribute.                                    | Small, 59.0              | 59.0              |
| `contextTagId`       | String  | ID of this context tag.                                              | Small, 59.0              | 59.0              |
| `dynamic`            | Boolean | Indicates if the attribute tag is dynamic (`true`) or not (`false`). | Small, 59.0              | 59.0              |
| `name`               | String  | Name of the context attribute tag.                                   | Small, 59.0              | 59.0              |
