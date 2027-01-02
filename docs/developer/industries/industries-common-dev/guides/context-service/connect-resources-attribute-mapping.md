---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 66a43379f5bc8502cdeaea0b58b6eb3b064c607a30a8a87bd505a31dc798052d
title: Context Attribute Mapping (POST, PATCH)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/context-service/connect-resources-attribute-mapping.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-resources-attribute-mapping.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9c728d61acae148da504ce61a1baccf315e0d91eb1b32e8aa47ba25bb427b531
products:
  - Industry Solutions
---

# Context Attribute Mapping (POST, PATCH)

Create context attribute mapping. Update context attribute mapping.

## Resource



```nolang
/connect/context-node-mappings/{contextNodeMappingId}/context-attribute-mappings
```

The {contextNodeMappingId} parameter is the ID of the context node mapping.

## Example for POST



```nolang
https://{yourInstance}.salesforce.com/services/data/v59.0/connect/context-node-mappings/{contextNodeMappingId}/context-attribute-mappings
```

{yourInstance} is the domain name of your Salesforce instance.

## Example for PATCH



```nolang
https://{yourInstance}.salesforce.com/services/data/v59.0/connect/context-node-mappings/{contextNodeMappingId}/context-attribute-mappings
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
    "contextAttributeMappings": [
        {
            "contextAttributeId": "11nxx000001hIgLAAU",
            "hydrationDetails": {
                "contextAttrHydrationDetails": [
                    {
                        "sObjectDomain": "Order",
                        "queryAttribute": "Status"
                    }
                ]
            }
        },
        {
            "contextAttributeId": "11nxx000001hKiFAAU",
            "hydrationDetails": {
                "contextAttrHydrationDetails": [
                    {
                        "sObjectDomain": "Order",
                        "queryAttribute": "Name"
                    }
                ]
            }
        }
    ]
}
```

This example shows a JSON sample when context-to-context mappings exist.



```nolang
{
  "contextMappings": [
    {
      "contextMappingId": "11jxx0000005UXnAAM",
      "contextNodeMappings": {
        "contextNodeMappings": [
          {
            "attributeMappings": {
              "contextAttributeMappings": [
                {
                  "hydrationDetails": {
                    "contextAttrContextHydrationDetails": [
                      {
                        "queryAttribute": "11nxx000001hGTFAA2",
                        "parentAttributeMappingId": "11Rxx00000058LcEAI"
                      }
                    ]
                  },
                  "contextAttributeId": "11nxx000001ihzFAAQ",
                  "contextInputAttributeName": "Node1A1"
                }
              ]
            },
            "contextNodeId": "11oxx000001HS0iAAG",
            "mappedContextNodeId": "11oxx000001G0mSAAS",
            "sObjectName": "Node1"
          }
        ]
      },
      "intents": [
        "ASSOCIATION",
        "HYDRATION",
        "PERSISTENCE",
        "TRANSLATION"
      ],
      "mappedContextDefinitionName": "11Oxx0000006PZ8EAM",
      "isDefault": false
    }
  ]
}
```

### Properties

| Name                        | Type                                                                                                             | Description                                 | Required or Optional | Available Version |
| --------------------------- | ---------------------------------------------------------------------------------------------------------------- | ------------------------------------------- | -------------------- | ----------------- |
| `contextAttributeId`        | String                                                                                                           | ID of the context attribute record.         | Required             | 59.0              |
| `contextAttributeMappingId` | String                                                                                                           | ID of the context attribute mapping record. | Required             | 59.0              |
| `contextInputAttributeName` | String                                                                                                           | Context input attribute name.               | Optional             | 59.0              |
| `hydrationDetails`          | [Context Attribute Hydration Details Input](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/requests/connect-requests-context-attr-hydration-details-input.md)[] | List of context attribute hydration detail. | Optional             | 59.0              |

## Response Body for POST

[Context Attribute Mapping List Output](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/responses/connect-responses-context-attribute-mapping-list.md)

## Request Body for PATCH

### JSON Example



```nolang
{
    "contextAttributeMappings": [
        {
            "contextAttributeId": "11nxx000001hIgLAAU",
            "hydrationDetails": {
                "contextAttrHydrationDetails": [
                    {
                        "sObjectDomain": "Order",
                        "queryAttribute": "Status"
                    }
                ]
            }
        },
        {
            "contextAttributeId": "11nxx000001hKiFAAU",
            "hydrationDetails": {
                "contextAttrHydrationDetails": [
                    {
                        "sObjectDomain": "Order",
                        "queryAttribute": "Name"
                    }
                ]
            }
        }
    ]
}
```

This example shows a JSON sample when context-to-context mappings exist.



```nolang
{
  "contextMappings": [
    {
      "contextMappingId": "11jxx0000005UXnAAM",
      "contextNodeMappings": {
        "contextNodeMappings": [
          {
            "attributeMappings": {
              "contextAttributeMappings": [
                {
                  "hydrationDetails": {
                    "contextAttrContextHydrationDetails": [
                      {
                        "queryAttribute": "11nxx000001hGTFAA2",
                        "parentAttributeMappingId": "11Rxx00000058LcEAI"
                      }
                    ]
                  },
                  "contextAttributeId": "11nxx000001ihzFAAQ",
                  "contextInputAttributeName": "Node1A1"
                }
              ]
            },
            "contextNodeId": "11oxx000001HS0iAAG",
            "mappedContextNodeId": "11oxx000001G0mSAAS",
            "sObjectName": "Node1"
          }
        ]
      },
      "intents": [
        "ASSOCIATION",
        "HYDRATION",
        "PERSISTENCE",
        "TRANSLATION"
      ],
      "mappedContextDefinitionName": "11Oxx0000006PZ8EAM",
      "isDefault": false
    }
  ]
}
```

### Properties

| Name                        | Type                                                                                                             | Description                                 | Required or Optional | Available Version |
| --------------------------- | ---------------------------------------------------------------------------------------------------------------- | ------------------------------------------- | -------------------- | ----------------- |
| `contextAttributeId`        | String                                                                                                           | ID of the context attribute record.         | Required             | 59.0              |
| `contextAttributeMappingId` | String                                                                                                           | ID of the context attribute mapping record. | Required             | 59.0              |
| `contextInputAttributeName` | String                                                                                                           | Context input attribute name.               | Optional             | 59.0              |
| `hydrationDetails`          | [Context Attribute Hydration Details Input](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/requests/connect-requests-context-attr-hydration-details-input.md)[] | List of context attribute hydration detail. | Optional             | 59.0              |

## Response Body for PATCH

[Context Attribute Mapping List](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/responses/connect-responses-context-attribute-mapping-list.md)
