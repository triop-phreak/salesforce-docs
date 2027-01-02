---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b4a21f2b447ea6199a56530f5164006c2b1eb1da48a25f803b5b95d76f917dff
title: Context Node (POST, PATCH)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/context-service/connect-resources-context-node.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-resources-context-node.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0fde78e2d16811cbe597a274e94dfdaab66902c52e86bab4c06310fd2b80946c
products:
  - Industry Solutions
---

# Context Node (POST, PATCH)

Create and update context node.

## Resource



```nolang
/connect/context-definitions/{contextDefinitionId}/context-nodes
```

The {contextDefinitionId} parameter is the ID of the context definition.

## Example for POST



```nolang
https://{yourInstance}.salesforce.com/services/data/v59.0/connect/context-definitions/{contextDefinitionId}/context-nodes
```

{yourInstance} is the domain name of your Salesforce instance.

## Example for PATCH



```nolang
https://{yourInstance}.salesforce.com/services/data/v59.0/connect/context-definitions/{contextDefinitionId}/context-nodes
```

## Available Version

59.0

## Requires Chatter

No

## HTTP Methods

POST, PATCH

## Request Body for POST

### JSON Example



```nolang
{
    "contextNodes": [
        {
            "name": "Node_0",
            "attributes": {
                "contextAttributes": [
                    {
                        "dataType": "STRING",
                        "fieldType": "INPUT",
                        "name": "Attribute_1"
                    }
                ]
            },
            "childNodes": {
                "contextNodes": [
                    {
                        "name": "Node_1",
                        "attributes": {
                            "contextAttributes": [
                                {
                                    "dataType": "NUMBER",
                                    "fieldType": "INPUT",
                                    "name": "Attribute_2"
                                }
                            ]
                        }
                    }
                ]
            }
        }
    ]
}
```

### Properties

| Name             | Type                                                                                 | Description                                                                                   | Required or Optional | Available Version |
| ---------------- | ------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------- | -------------------- | ----------------- |
| `attributes`     | [Context Attributes Input ](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/requests/connect-requests-context-attributes-input.md)[] | List of context attributes.                                                                   | Optional             | 59.0              |
| `childNodes`     | [Context Nodes Input ](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/requests/connect-requests-context-nodes-input.md)[]           | List of child context nodes.                                                                  | Optional             | 59.0              |
| `contextNodeId`  | String                                                                               | ID of the context node.                                                                       | Required             | 59.0              |
| `isTransposable` | Boolean                                                                              | Specifies if the context node is used for the transposable feature (`true`) or not (`false`). | Optional             | 59.0              |
| `name`           | String                                                                               | Name of the context node.                                                                     | Required             | 59.0              |
| `parentNodeId`   | String                                                                               | ID of (parent) context node.                                                                  | Optional             | 59.0              |
| `tags`           | [Context Tag Input ](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/requests/connect-requests-context-tag-input.md)[]               | List of context tags.                                                                         | Optional             | 59.0              |

## Response Body for POST

[Context Node List Output](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/responses/connect-responses-context-node-list.md)

## Request Body for PATCH

### JSON Example



```nolang
{
    "contextNodes": [
        {
            "name": "Node_0_patch",
            "contextNodeId": "11oxx000001G9D2AAK"
        }
    ]
}
```

## Response Body for PATCH

[Context Node List Output](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/responses/connect-responses-context-node-list.md)
