---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 476bb07ce23c39cf4a7c3d6a8072d265a490ead2558b38ccae7e54a28301ff8d
title: Context Node Mappings Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/context-service/requests/connect-requests-context-node-mappings-input.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-context-node-mappings-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 975c6f8ae667f77e60c7a78e5d5d1c8ede13f890e3fe73045420cfa6c89afa9a
products:
  - Industry Solutions
---

# Context Node Mappings Input

Input representation of context node mapping.

## JSON Example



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

## Properties

| Name                   | Type                                                                                       | Description                                           | Required or Optional | Available Version |
| ---------------------- | ------------------------------------------------------------------------------------------ | ----------------------------------------------------- | -------------------- | ----------------- |
| `attributeMappings`    | [Context Attribute Mappings Input](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-context-attribute-mappings-input.md)[] | List of context attribute mappings.                   | Required             | 59.0              |
| `contextNodeId`        | String                                                                                     | Reference to context node.                            | Optional             | 59.0              |
| `contextNodeMappingId` | String                                                                                     | ID of this context node mapping. Required for update. | Required             | 59.0              |
| `sObjectName`          | String                                                                                     | SObject name.                                         | Optional             | 59.0              |
