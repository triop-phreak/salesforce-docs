---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 64946778999b5f849b158503cd625032b403392051a850c55c4a585e431f847c
title: Write Through Tags (PATCH)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/context-service/connect-resources-write-through-tags.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-resources-write-through-tags.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1e3a2e9a3f831a21f503857fb00c305e7ae6f48c41bb9b949785e9e732644670
products:
  - Industry Solutions
---

# Write Through Tags (PATCH)

Update Context Attributes through tags.

## Resource



```nolang
/connect/contexts/write-through-tags
```

## Available Version

63.0

## HTTP Methods

PATCH

## Request Body for PATCH

### JSON Example



```nolang
{
    "contextId": "3ec8da809ebd6cef79f685239fb005e8c7cffa075a0d3d7b1d8d17ec22bxxxxd",
    "nodePathAndTagValues": [
        {
            "nodePath": {
                "dataPath": [
                    "001xx000003GbQSAA0"
                ]
            },
            "tagValues": [
                {
                    "tagName": "Name",
                    "tagValue": "updatedAccount"
                },
                {
                    "tagName": "City",
                    "tagValue": "Bangalore"
                }
            ]
        }
    ]
}
```

## Request Parameters for PATCH

| Parameter Name           | Type                                                                                              | Description                                       | Required or Optional | Available Version |
| ------------------------ | ------------------------------------------------------------------------------------------------- | ------------------------------------------------- | -------------------- | ----------------- |
| `contextId`              | String                                                                                            | ID of context which will get updated.             | Required             | 63.0              |
| `nodePath​And​TagValues` | [List\<Node​PathAndTag​ValuesInput​Representation>](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-node-path-and-tag-values.md) | Node path which needs to update with tag details. | Required             | 63.0              |

## Response Body for PATCH

[ContextOutputRepresentation](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-context-output.md)
