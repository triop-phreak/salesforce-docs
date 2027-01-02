---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8bd4d885016964425090d3b928a432b21a626df13675cf46652d907593bd59fc
title: Import Status Output
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/responses/connect-responses-ingest-promotion-output.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/connect-responses-ingest-promotion-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 45df9f6872861bc2e4db6a5a47accbb0766a964f567879d7a899a54f9d8d1fcb
products:
  - Consumer Goods
---

# Import Status Output

Represents the details of the ingest promotions import status.

## JSON Example


```nolang
{
    "txid": "201d590c-6cbd-4705-8bc6-acbdec5f9bb1",
    "details:[
        {
            "status": "Calculated",
            "nrOfItems": 25
        },
        {
            "status": "ToBeCalculated",
            "nrOfItems": 50
        },
        {
            "status": "Written",
            "nrOfItems": 50
        },
        {
            "status": "Error",
            "error": "ValidationError",
            "nrOfItems": 25
            "sample": ["aX01000000000001", "aX01000000000002", "aX01000000000005", "aX01000000000006", "aX01000000000007", "aX01000000000008", "aX01000000000009", "aX01000000000010", "aX01000000000011", "aX01000000000012"]
        },
        {
            "status": "Error",
            "error": "TransformationError",
            "nrOfItems": 5,
            "sample": ["aX01000000000003", "aX01000000000004", "aX01000000000013", "aX01000000000014", "aX01000000000015" ]
        },
        {
            "status": "Initial",
            "nrOfItems": 325
        }
    ]
}
```

## Properties

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`txid`|String|The transaction ID of the import workflow.|55|
|`details`|List\<ImportStatus>|Indicates the state of the promotions.|55|
|`status`|String|Indicates the import status.<br/>Possible values are:<br/><ul><li>`Calculated`</li><li>`ToBeCalculated`</li><li>`Written`</li><li>`Initial`</li><li>`Error`</li></ul>|55|
|`nrOfItems`|Integer|Indicates the number of promotions that exist in the given status.|55|
|`sample`|List\<String>|The list of the first 10 CUD records IDs.|55|
|`error`|String|Indicates the type of error if any, that occurs during the import.|55|

