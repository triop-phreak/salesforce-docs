---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 250a3396c03b0bc3d247dfec61fc6a874f8cf6194c67489791b0bca56088bd95
title: Context Definition Interface Attribute Tag
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/context-service/responses/connect-responses-context-definition-interface-attribute-tag.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-context-definition-interface-attribute-tag.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0a6f5ac44c1b0b012a0867706f672723604595019428ad02032acb9c1b0c82cd
products:
  - Industry Solutions
---

# Context Definition Interface Attribute Tag

Output representation of the attribute tags associated with the context definition interface.

## JSON Example



```nolang
{
  "attributeTags": [
    {
      "dataType": "REFERENCE",
      "isMappingRequired": false,
      "isNodeTag": false,
      "domainName": "Account",
      "tagName": "AccountRef_attr_tag"
    }
  ]
}
```

## Properties

| Property Name       | Type    | Description                                                                                             | Filter Group and Version | Available Version |
| ------------------- | ------- | ------------------------------------------------------------------------------------------------------- | ------------------------ | ----------------- |
| `dataType`          | String  | Data type of the attribute associated with the context definition interface.                            | Small, 62.0              | 62.0              |
| `domainName`        | String  | Domain name of the attribute associated with the context definition interface.                          | Small, 62.0              | 62.0              |
| `isMappingRequired` | Boolean | Indicates whether the attribute tag must be mapped in the context definition (`true`) or not (`false`). | Small, 62.0              | 62.0              |
| `isNodeTag`         | Boolean | Indicates whether the attribute tag is a node tag (`true`) or not (`false`).                            | Small, 62.0              | 62.0              |
| `isOptional`        | Boolean | Indicates whether validation must be done for the attribute tag (`true`) or not (`false`).              | Small, 62.0              | 62.0              |
| `isSuccess`         | Boolean | Indicates whether the operation is successful (`true`) or not (`false`).                                | Small, 62.0              | 62.0              |
| `tagName`           | String  | Name of the attribute tag.                                                                              | Small, 62.0              | 62.0              |
