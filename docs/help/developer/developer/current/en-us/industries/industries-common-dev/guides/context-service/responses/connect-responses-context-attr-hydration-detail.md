---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7bed33222633fb15d0c95157c69dfa82010a1eb45d19a708cc6ebc881ab7c93f
title: Context Attribute Hydration Detail
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/context-service/responses/connect-responses-context-attr-hydration-detail.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-context-attr-hydration-detail.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6c726806b4f4432c3fc51897d504c24626500fd41b6cad251602d44643e503e0
products:
  - Industry Solutions
---

# Context Attribute Hydration Detail

Output representation of context attribute hydration detail.

| Property Name                  | Type                                                                                 | Description                                                              | Filter Group and Version | Available Version |
| ------------------------------ | ------------------------------------------------------------------------------------ | ------------------------------------------------------------------------ | ------------------------ | ----------------- |
| `childDetails`                 | [Context Attribute Hydration Detail](#context-attribute-hydration-detail)[]          | List of parent context attribute hydration detail.                       | Small, 59.0              | 59.0              |
| `contextAttrHydrationDetailId` | String                                                                               | ID of this context attribute hydration detail record.                    | Small, 59.0              | 59.0              |
| `isSuccess`                    | Boolean                                                                              | Indicates whether the operation is successful (`true`) or not (`false`). | Small, 59.0              | 59.0              |
| `mappedAttributeDataTypeInfo`  | [Mapped Attribute Data Type](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-mapped-attribute-data-type-info.md)[] | Data type of the attribute mapped field.                                 | Small, 59.0              | 59.0              |
| `parentMappingAttributeId`     | String                                                                               | ID of the parent context attribute mapping record.                       | Small, 59.0              | 59.0              |
| `queryAttribute`               | String                                                                               | Query attribute.                                                         | Small, 59.0              | 59.0              |
| `sObjectDomain`                | String                                                                               | sObject domain.                                                          | Small, 59.0              | 59.0              |
