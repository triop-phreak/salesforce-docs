---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3798cadb8c7d65904d771eaba425dc787360b432100574ef1d2fbcd753f62e91
title: Context Definition Interface Node Tag
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/context-service/responses/connect-responses-context-definition-interface-node-tag.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-context-definition-interface-node-tag.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 82df699d8bdace2c17c3ea74844853dbd7d08d824d0a9397ec21a553e1b4bf6a
products:
  - Industry Solutions
---

# Context Definition Interface Node Tag

Output representation of the tags associated with the context definition interface.

## JSON Example



```nolang
{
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
  ]
}
```

## Properties

| Property Name       | Type                                                                                                            | Description                                                                                            | Filter Group and Version | Available Version |
| ------------------- | --------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------ | ------------------------ | ----------------- |
| `attributeTags`     | [Context Definition Interface Attribute Tag](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-context-definition-interface-attribute-tag.md)[] | List of attribute tags associated with the context definition interface.                               | Small, 62.0              | 62.0              |
| `childNodeTags`     | [Context Definition Interface Node Tag](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-context-definition-interface-node-tag.md)[]           | List of child node tags associated with the context definition interface.                              | Small, 62.0              | 62.0              |
| `isMappingRequired` | Boolean                                                                                                         | Indicates whether the context tags must be mapped in the context definition (`true`) or not (`false`). | Small, 62.0              | 62.0              |
| `isNodeTag`         | Boolean                                                                                                         | Indicates whether the context tag is a node tag (`true`) or not (`false`).                             | Small, 62.0              | 62.0              |
| `isOptional`        | Boolean                                                                                                         | Indicates whether validation must be done for the context tag (`true`) or not (`false`).               | Small, 62.0              | 62.0              |
| `tagName`           | String                                                                                                          | Name of the context tag.                                                                               | Small, 62.0              | 62.0              |
