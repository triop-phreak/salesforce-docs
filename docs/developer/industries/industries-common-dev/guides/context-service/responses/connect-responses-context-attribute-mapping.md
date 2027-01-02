---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bdba16b2122ef797a9e4d43fbfb216104175119e92385bff445afa3b87c85917
title: Context Attribute Mapping
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/context-service/responses/connect-responses-context-attribute-mapping.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-context-attribute-mapping.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1b611309d369669792a91f54e2028909953a30fe7338b56b6f523628f80d2fce
products:
  - Industry Solutions
---

# Context Attribute Mapping

Output representation of the context attribute mapping.

| Property Name                           | Type                                 | Description                                                                             | Filter Group and Version | Available Version |
| --------------------------------------- | ------------------------------------ | --------------------------------------------------------------------------------------- | ------------------------ | ----------------- |
| contextAttr​ContextHydration​DetailList | Context Attribute Hydration Detail[] | List of the context attribute hydration records when context-to-context mappings exist. | Small, 61.0              | 61.0              |
| `context​AttrHydration​DetailList`      | Context Attribute Hydration Detail[] | Details of the context attribute hydration.                                             | Small, 59.0              | 59.0              |
| `context​AttributeId`                   | String                               | ID of the context attribute record.                                                     | Small, 59.0              | 59.0              |
| `contextAttribute​MappingId`            | String                               | ID of the context attribute mapping record.                                             | Small, 59.0              | 59.0              |
| `contextInput​AttributeName`            | String                               | Input attribute name.                                                                   | Small, 59.0              | 59.0              |
| `isSuccess`                             | Boolean                              | Indicates whether the operation is successful (`true`) or not (`false`).                | Small, 59.0              | 59.0              |
| `parentNode​MappingId`                  | String                               | ID of the parent context node mapping record.                                           | Small, 59.0              | 59.0              |
