---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 356cfdf4c18e299da8ec17948314d2aaa56852bed10ab81181f4420755f8b3f1
title: Context Nodes Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/context-service/requests/connect-requests-context-nodes-input.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-context-nodes-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2499a8aa73f0e188515c66a982ea1d0e206a9b6ed22928e4d54483558bcc9022
products:
  - Industry Solutions
---

# Context Nodes Input

Input representation of context node.

## JSON Example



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

## Properties

| Name             | Type                                                                        | Description                                                                                   | Required or Optional | Available Version |
| ---------------- | --------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------- | -------------------- | ----------------- |
| `attributes`     | [Context Attributes Input ](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-context-attributes-input.md)[] | List of context attributes.                                                                   | Optional             | 59.0              |
| `childNodes`     | [Context Nodes Input ](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-context-nodes-input.md)[]           | List of child context nodes.                                                                  | Optional             | 59.0              |
| `contextNodeId`  | String                                                                      | ID of the context node.                                                                       | Required             | 59.0              |
| `isTransposable` | Boolean                                                                     | Specifies if the context node is used for the transposable feature (`true`) or not (`false`). | Optional             | 59.0              |
| `name`           | String                                                                      | Name of the context node.                                                                     | Required             | 59.0              |
| `parentNodeId`   | String                                                                      | ID of (parent) context node.                                                                  | Optional             | 59.0              |
| `tags`           | [Context Tag Input ](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-context-tag-input.md)[]               | List of context tags.                                                                         | Optional             | 59.0              |
