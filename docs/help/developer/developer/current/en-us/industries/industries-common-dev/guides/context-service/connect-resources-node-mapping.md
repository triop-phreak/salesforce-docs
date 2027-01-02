---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fe1ff29c55be5e1ca6d0630c797c138ca7ffcb97896b624e01768e5674f24ae9
title: Context Node Mapping (POST, PATCH)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/context-service/connect-resources-node-mapping.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-resources-node-mapping.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e4e0017e22d619a75eb2913778c8d8355abaa9da3882ab4845c194496f063285
products:
  - Industry Solutions
---

# Context Node Mapping (POST, PATCH)

Create and update context node mappings.

## Resource



```nolang
/connect/context-mappings/{contextMappingId}/context-node-mappings
```

The {contextMappingId} parameter is the ID of the context mapping.

## Example for POST



```nolang
https://{yourInstance}.salesforce.com/services/data/v59.0/connect/context-mappings/{contextMappingId}/context-node-mappings
```

{yourInstance} is the domain name of your Salesforce instance.

## Example for PATCH



```nolang
https://{yourInstance}.salesforce.com/services/data/v59.0/connect/context-mappings/{contextMappingId}/context-node-mappings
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
    "contextNodeMappings": [
        {
            "contextNodeId": "11oxx000001G31BAAS",
            "sObjectName": "Order"
        },
        {
            "contextNodeId": "11oxx000001G31CAAS",
            "sObjectName": "OrderItem"
        }
    ]
}
```

### Properties

| Name                   | Type                                                                                                | Description                                           | Required or Optional | Available Version |
| ---------------------- | --------------------------------------------------------------------------------------------------- | ----------------------------------------------------- | -------------------- | ----------------- |
| `attributeMappings`    | [Context Attribute Mappings Input](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/requests/connect-requests-context-attribute-mappings-input.md)[] | List of context attribute mappings.                   | Required             | 59.0              |
| `contextNodeId`        | String                                                                                              | Reference to context node.                            | Optional             | 59.0              |
| `contextNodeMappingId` | String                                                                                              | ID of this context node mapping. Required for update. | Required             | 59.0              |
| `sObjectName`          | String                                                                                              | SObject name.                                         | Optional             | 59.0              |

## Response Body for POST

[Context Node Mapping List Output](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/responses/connect-responses-context-node-mapping-list.md)

## Request Body for PATCH

### JSON Example



```nolang
{
    "contextNodeMappings": [
        {
            "contextNodeMappingId": "11bxx000000YZipAAG",
            "sObjectName": "Quote"
        },
        {
            "contextNodeMappingId": "11bxx000000YZiqAAG",
            "sObjectName": "QuoteItem"
        }
    ]
}
```

## Response Body for PATCH

[Context Node Mapping List Output](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/responses/connect-responses-context-node-mapping-list.md)
