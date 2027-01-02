---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4667c1602aa1db7d9a327db5c831d543141390ef8bf15ae52596453415c3293e
title: Context Mapping (POST, PATCH)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/context-service/connect-resources-context-mapping.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-resources-context-mapping.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8aba50f2c8d4fc150fb0bc9f12e8aa8908428be15bea9a0dfc7e924462100bd4
products:
  - Industry Solutions
---

# Context Mapping (POST, PATCH)

Create and update context mappings.

## Resource



```nolang
/connect/context-definitions/{contextDefinitionId}/context-mappings
```

The {contextDefinitionId} parameter is the ID of the context definition.

## Example for POST



```nolang
https://{yourInstance}.salesforce.com/services/data/v59.0/connect/context-definitions/{contextDefinitionId}/context-mappings
```

{yourInstance} is the domain name of your Salesforce instance.

## Example for PATCH



```nolang
https://{yourInstance}.salesforce.com/services/data/v59.0/connect/context-definitions/{contextDefinitionId}/context-mappings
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
  "contextMappings": [
    {
      "name": "ExampleMapping",
      "description": "Example Mapping Description",
      "isDefault": true,
      "intents": [
        "ASSOCIATION",
        "HYDRATION",
        "PERSISTENCE",
        "TRANSLATION"
      ]
    }
  ],
  "generateInputMappings": false,
  "generateSObjectMappings": false
}
```

### Properties

| Name                  | Type                          | Description                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | Required or Optional | Available Version |
| --------------------- | ----------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------- | ----------------- |
| `contextMappingId`    | String                        | ID of this context mapping. Required for update.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    | Required             | 59.0              |
| `contextNodeMappings` | Context Node Mappings Input[] | List of context node mappings.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | Optional             | 59.0              |
| `description`         | String                        | Description of context mapping.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     | Optional             | 59.0              |
| `isDefault`           | Boolean                       | Indicates whether to make a default mapping for the context definition (`true`) or not (`false`).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   | Optional             | 59.0              |
| `intents`             | List\<String>                 | Purpose that's used to identify the type of required context mapping.<br>Valid values are:<br><ul><li>`HYDRATION`—To load cache from a data source.</li><li>`PERSISTENCE`—To load the sink objects from cache. Sink objects are the final destinations for the processed data.</li><li>`ASSOCIATION`—To create a mapping without validating database relationships, attaching context structure nodes and their attributes with data source nodes and their attributes.</li><li>`TRANSLATION`—To transform the data loaded in the cache to another representation defined by the mapping.</li></ul> | Optional             | 61.0              |
| `name`                | String                        | Name of the context mapping.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        | Required             | 59.0              |

## Response Body for POST

[Context Mapping List Output](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/responses/connect-responses-context-mapping-list.md)

## Request Body for PATCH

### JSON Example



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
                      "contextAttrHydrationDetails": []
                    },
                    "contextAttributeId": "11nxx000001ihzFAAQ",
                    "contextInputAttributeName": "Node1A1"
                  }
                ]
              },
              "contextNodeId": "11oxx000001HS0iAAG",
              "sObjectName": "Node1"
            }
          ]
        }
      }
    ]
  }
```

## Response Body for PATCH

[Context Mapping List Output](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/responses/connect-responses-context-mapping-list.md)
