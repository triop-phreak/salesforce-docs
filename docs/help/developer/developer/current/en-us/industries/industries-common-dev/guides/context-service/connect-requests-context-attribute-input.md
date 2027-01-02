---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a6fb5f70a2a43eb4ad7d4993d7bb9002f63f5011cbb1ab1103e720df96a47833
title: Context Attribute Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/context-service/connect-requests-context-attribute-input.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-context-attribute-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ac8e97129b69e68075b64eb7d414a012b9363cd8b102eba14a36c83b86253e5f
products:
  - Industry Solutions
---

# Context Attribute Input

Input representation for updating context attribute.

## JSON Example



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

## Properties

| Name                           | Type   | Description                                   | Required or Optional | Available Version |
| ------------------------------ | ------ | --------------------------------------------- | -------------------- | ----------------- |
| `updateContextAttributesInput` | Object | Input object for updating context attributes. | Required             | 59.0              |
