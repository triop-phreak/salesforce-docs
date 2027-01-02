---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ccfd340ed7aadd4a47bdf9cf1496c1334a68ee75842e4447973a97bc86474969
title: Context Node
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/context-service/responses/connect-responses-context-node.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-context-node.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1c5162ba30d24799c58a6007acda23cf85d880baa75f90b00258bffe0044f1dc
products:
  - Industry Solutions
---

# Context Node

Output representation of the details of context nodes.

## JSON Example



```nolang
{
  "contextNodes": [
    {
      "attributes": [],
      "baseReference": "11oxx000001G1DTPP88",
      "canonicalNodeId": "11oxx000001G1CGAA0",
      "childNodes": [],
      "contextDefinitionVersionId": "11pxx0000004UvYAAU",
      "contextNodeId": "11oxx000001G3xEAAS",
      "displayName": "Mobile_Contact_AccountSibRef",
      "isSuccess": true,
      "isTransposable": false,
      "name": "Mobile_Contact_AccountSibRef",
      "parentNodeId": "11oxx000001G1AeAAK",
      "tags": []
    }
  ]
}
```

## Properties

| Property Name                 | Type                                                                         | Description                                                                                               | Filter Group and Version | Available Version |
| ----------------------------- | ---------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------- | ------------------------ | ----------------- |
| `attributes`                  | [Context Attribute List](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-context-attribute-list.md)[]      | List of attributes.                                                                                       | Small, 59.0              | 59.0              |
| `baseReference`               | String                                                                       | Identifies the context node ID of the parent context definition that this context node is inherited from. | Small, 60.0              | 60.0              |
| `canonicalNodeId`             | String                                                                       | ID of the canonical node that’s used as a reference to create this context node.                          | Small, 61.0              | 61.0              |
| `childNodes`                  | [Context Node Output](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-context-node.md)[]                   | List of child context nodes.                                                                              | Small, 59.0              | 59.0              |
| `contextDefinition​VersionID` | String                                                                       | ID of context definition version.                                                                         | Small, 59.0              | 59.0              |
| `contextNodeID`               | String                                                                       | ID of this context node.                                                                                  | Small, 59.0              | 59.0              |
| `displayName`                 | String                                                                       | Name of the context node that appears on the UI.                                                          | Small, 61.0              | 61.0              |
| `isSuccess`                   | Boolean                                                                      | Specifies if the operation is successful (`true`) or not (`false`).                                       | Small, 59.0              | 59.0              |
| `isTransposable`              | Boolean                                                                      | Specifies if the context node is used for the transposable feature (`true`) or not (`false`).             | Small, 59.0              | 59.0              |
| `name`                        | String                                                                       | Name of the context node.                                                                                 | Small, 59.0              | 59.0              |
| `parentNodeId`                | String                                                                       | ID of (parent) context node.                                                                              | Small, 59.0              | 59.0              |
| `tags`                        | [Context Attribute Tag Output](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-context-attribute-tag.md)[] | List of tags.                                                                                             | Small, 59.0              | 59.0              |
