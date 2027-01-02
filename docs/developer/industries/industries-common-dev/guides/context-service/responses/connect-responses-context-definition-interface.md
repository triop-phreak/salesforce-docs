---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b01aee562e1630210a5fefe6015b41415a52fe60669c95aaa245597c6f14ba30
title: Context Definition Interface
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/context-service/responses/connect-responses-context-definition-interface.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-context-definition-interface.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c55cc54ec8398db125cbd8a87f9f744f6d59bd937bebf374dec54e652d7fe99d
products:
  - Industry Solutions
---

# Context Definition Interface

Output representation of the details of the context definition interface.

## JSON Example



```nolang
{
  "contextDefinitionInterfaceMetadata": {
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
  },
  "contextDefinitionInterfaceNodeTagList": [
    {
      "attributeTags": [
        {
          "dataType": "STRING",
          "isMappingRequired": true,
          "isNodeTag": false,
          "tagName": "id_attr_tag"
        }
      ],
      "childNodeTags": [
        {
          "attributeTags": [
            {
              "dataType": "STRING",
              "isMappingRequired": false,
              "isNodeTag": false,
              "tagName": "contactId_attr_tag"
            },
            {
              "dataType": "STRING",
              "isMappingRequired": true,
              "isNodeTag": false,
              "tagName": "contactName_attr_tag"
            }
          ],
          "childNodeTags": [],
          "isMappingRequired": false,
          "isNodeTag": true,
          "tagName": "Contact_node_tag"
        }
      ],
      "isMappingRequired": true,
      "isNodeTag": true,
      "tagName": "Account_node_tag"
    }
  ],
  "isSuccess": true
}
```

## Properties

| Property Name                             | Type                                                                                                  | Description                                                              | Filter Group and Version | Available Version |
| ----------------------------------------- | ----------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------ | ------------------------ | ----------------- |
| `contextDefinition​InterfaceMetadata`     | [Context Definition Interface Metadata](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-context-definition-interface-metadata.md)   | Metadata details associated with the context definition interface.       | Small, 62.0              | 62.0              |
| `contextDefinition​Interface​NodeTagList` | [Context Definition Interface Node Tag](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-context-definition-interface-node-tag.md)[] | List of tags associated with the context definition interface.           | Small, 62.0              | 62.0              |
| `isSuccess`                               | Boolean                                                                                               | Indicates whether the operation is successful (`true`) or not (`false`). | Small, 62.0              | 62.0              |
