---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d890cf275d29371f35a68ee3a25e79af37c5212ca24e9780a9145bab9442dc1e
title: Context Attribute Mappings Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/context-service/requests/connect-requests-context-attribute-mappings-input.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-context-attribute-mappings-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5275b145e5389164d7983535df82caaf59f221c047df40f38ebfb699361eadec
products:
  - Industry Solutions
---

# Context Attribute Mappings Input

Input representation of context attribute mapping.

## JSON Example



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

## Properties

| Name                        | Type                                                                                                    | Description                                 | Required or Optional | Available Version |
| --------------------------- | ------------------------------------------------------------------------------------------------------- | ------------------------------------------- | -------------------- | ----------------- |
| `contextAttributeId`        | String                                                                                                  | ID of the context attribute record.         | Required             | 59.0              |
| `contextAttributeMappingId` | String                                                                                                  | ID of the context attribute mapping record. | Required             | 59.0              |
| `contextInputAttributeName` | String                                                                                                  | Context input attribute name.               | Optional             | 59.0              |
| `hydrationDetails`          | [Context Attribute Hydration Details Input](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-context-attr-hydration-details-input.md)[] | List of context attribute hydration detail. | Optional             | 59.0              |
