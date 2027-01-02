---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a2a399837562ca59a468078210a42bbd825b9386a963e7e1942ecbb4cfa24fa7
title: Context Definition Interface Metadata List
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/context-service/responses/connect-responses-context-definition-interface-metadata-list.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-context-definition-interface-metadata-list.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d6535529508dbff6f18a995f6dc4726a138ba13c0981a464c24953d2f834660e
products:
  - Industry Solutions
---

# Context Definition Interface Metadata List

Output representation of the metadata list associated with the context definition interfaces.

## JSON Example



```nolang
{
  "contextDefinitionInterfaceMetadataList": [
    {
      "createdBy": "Automated Process",
      "createdDate": "2024-05-15T00:00:00.000Z",
      "description": "Test Interface",
      "developerName": "TestBaseInterface",
      "interfaceName": "TestBaseInterface",
      "lastModifiedBy": "Automated Process",
      "parentInterfaces": [
        "TestBaseInterface1"
      ],
      "version": "62.1"
    }
  ],
  "contextDefinitionInterfaceMetadataListId": "43db7f18-9dd7-40a2-9a34-a2b3a1cff9e5",
  "isSuccess": true
}
```

## Properties

| Property Name                                | Type                                                                                                  | Description                                                                                                                  | Filter Group and Version | Available Version |
| -------------------------------------------- | ----------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------- | ------------------------ | ----------------- |
| `contextDefinition​Interface​MetadataList`   | [Context Definition Interface Metadata](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-context-definition-interface-metadata.md)[] | List of metadata associated with the context definition interfaces.                                                          | Small, 62.0              | 62.0              |
| `contextDefinition​Interface​MetadataListId` | String                                                                                                | Unique ID of the metadata list associated with the context definition interfaces. Required for Lightning Data Service (LDS). | Small, 62.0              | 62.0              |
| `isSuccess`                                  | Boolean                                                                                               | Indicates whether the operation is successful (`true`) or not (`false`).                                                     | Small, 62.0              | 62.0              |
