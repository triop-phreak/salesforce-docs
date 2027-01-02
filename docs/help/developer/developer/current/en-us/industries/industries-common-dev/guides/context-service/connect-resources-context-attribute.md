---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8afec9e9c3563b5c89878b9414b1087c6d480f2c1a1cac18b5020e93b0458e43
title: Context Attribute (POST, PATCH)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/context-service/connect-resources-context-attribute.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-resources-context-attribute.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 418518a73ca8f1918b42e26a6a66fb1ea589aca7ad3095a71ecb53daa11bfe36
products:
  - Industry Solutions
---

# Context Attribute (POST, PATCH)

Create a list of context attributes.

## Resource



```nolang
/connect/context-nodes/{contextNodeId}/context-attributes
```

The {contextNodeId} parameter is the ID of the context node.

## Example for POST



```nolang
https://{yourInstance}.salesforce.com/services/data/v59.0/connect/context-nodes/{contextNodeId}/context-attributes
```

{yourInstance} is the domain name of your Salesforce instance.

## Example for PATCH



```nolang
https://{yourInstance}.salesforce.com/services/data/v59.0/connect/context-nodes/{contextNodeId}/context-attributes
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
    "contextAttributes": [
        {
            "dataType": "STRING",
            "fieldType": "INPUT",
            "name": "Attribute_5",
            "tags": {
                "contextTags": [
                    {
                        "name": "Attribute_5_Tag"
                    }
                ]
            }
        },
        {
            "dataType": "NUMBER",
            "fieldType": "OUTPUT",
            "name": "Attribute_6"
        }
    ]
}
```

### Properties

| Name                 | Type                                                                  | Description                                                              | Required or Optional | Available Version |
| -------------------- | --------------------------------------------------------------------- | ------------------------------------------------------------------------ | -------------------- | ----------------- |
| `contextAttributeId` | String                                                                | ID of the attribute.                                                     | Required             | 59.0              |
| `dataType`           | String                                                                | Data type of the attribute.                                              | Required             | 59.0              |
| `domainSet`          | String                                                                | Comma separated node names referenced by this attribute.                 | Optional             | 59.0              |
| `fieldType`          | String                                                                | Field type of the attribute.                                             | Required             | 59.0              |
| `isKey`              | Boolean                                                               | Specifies if it used for transposable feature (`true`) or not (`false`). | Optional             | 59.0              |
| `isValue`            | Boolean                                                               | Specifies if it used for transposable feature (`true`) or not (`false`). | Optional             | 59.0              |
| `name`               | String                                                                | Name of the attribute.                                                   | Required             | 59.0              |
| `tags`               | [Context Tag Input](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/requests/connect-requests-context-tag-input.md)[] | List of tags for the attribute.                                          | Optional             | 59.0              |

## Response Body for POST

[Context Attribute List](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/responses/connect-responses-context-attribute-list.md)

## Request Body for PATCH

### JSON Example



```nolang
{
    "contextAttributes": [
        {
            "name": "Attribute_5_Updated",
            "contextAttributeId": "11nxx000001hOvRAAU"
        },
        {
            "name": "Attribute_6_Updated",
            "contextAttributeId": "11nxx000001hOvSAAU"
        }
    ]
}
```

## Response Body for PATCH

[Context Attribute List](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/responses/connect-responses-context-attribute-list.md)
