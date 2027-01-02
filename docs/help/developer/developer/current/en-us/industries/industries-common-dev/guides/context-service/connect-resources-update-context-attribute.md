---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9c2d1ab15b0502374835b4e21fe3f1eace4272c420709a79b26a8c6e6b09e355
title: Context Attribute (PATCH)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/context-service/connect-resources-update-context-attribute.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-resources-update-context-attribute.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ba949de3694d4b8717d7f00d76aa01bbac48a61520f1218a6f00d5ba635059aa
products:
  - Industry Solutions
---

# Context Attribute (PATCH)

Update attributes of a context record.

## Resource



```nolang
/connect/contexts/attributes
```

## Example for PATCH



```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/contexts/attributes
```

{yourInstance} is the domain name of your Salesforce instance.

## Available Version

59.0

## Requires Chatter

No

## HTTP Methods

PATCH

## Request Body for PATCH

### JSON Example



```nolang
{
    "contextId": "3729ed60-d16d-41b8-8951-9ad4f6407ad2",
    "nodePathAndAttributes": [
        {
            "nodePath": {
                "dataPath": [
                    "TestOrder123"
                ]
            },
            "attributes": [
                {
                    "attributeName": "Status",
                    "attributeValue": "DISPATCHED"
                }
            ]
        }
    ]
}
```

### Properties

| Name                           | Type   | Description                                   | Required or Optional | Available Version |
| ------------------------------ | ------ | --------------------------------------------- | -------------------- | ----------------- |
| `updateContextAttributesInput` | Object | Input object for updating context attributes. | Required             | 59.0              |

## Response Body for PATCH

[Context Output](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-context-output.md)
