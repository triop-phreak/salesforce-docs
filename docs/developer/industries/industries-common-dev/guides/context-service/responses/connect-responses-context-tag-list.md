---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a0078380c0d9d392afb74326a8a8b58d9360c11bf9b7d7e6cfe97da65ab743bf
title: Context Tag List Output
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/context-service/responses/connect-responses-context-tag-list.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-context-tag-list.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5bf9e927e7046cdb73ac4b87bb269282e78bb55153ddb53cf9fc005b8cdf7aed
products:
  - Industry Solutions
---

# Context Tag List Output

Output representation of list of context tags.

| Property Name         | Type                                                                         | Description                           | Filter Group and Version | Available Version |
| --------------------- | ---------------------------------------------------------------------------- | ------------------------------------- | ------------------------ | ----------------- |
| `contextDefinitionId` | String                                                                       | ID of the context definition created. | Small, 59.0              | 59.0              |
| `contextTagListId`    | String                                                                       | Unique ID. Required for LDS.          | Small, 59.0              | 59.0              |
| `contextTags`         | [Context Attribute Tag Output](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-context-attribute-tag.md)[] | List of context tags.                 | Small, 59.0              | 59.0              |
