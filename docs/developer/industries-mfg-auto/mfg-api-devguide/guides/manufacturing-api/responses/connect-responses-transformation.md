---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f033647537f496b02575fe2c68f0b33f4c8b6c2663673a24a404928a7d93c720
title: Transformation Output
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-mfg-auto/mfg-api-devguide/guides/manufacturing-api/responses/connect-responses-transformation.md
canonical_url: https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/connect-responses-transformation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 694ce46610b7f3f429fc6ffa1b66114879b8662404361e182e8ac3cc927dc8dd
products:
  - Manufacturing
---

# Transformation Output

Represents the details of the transformation from source object to target object.

## JSON Example


```nolang
{
  "outputObjectDetails": [
    {
      "outputId": "Y_id1",
      "inputIds": [
        "X_id1",
        "X_id2"
      ]
    }
  ], 
  "errorDetails": [
    {
      "inputIds": [
        "X_id3",
        "X_id4"
      ],
      "errorReason": "Mandatory field1 missing value"
    }
  ],
  "Status" : ""
}
```

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`outputObjectDetails`|[Object Details Output](https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/connect-responses-output-object-detail.md)[]|Provides information on the input and output IDs, error details, and the status of the transformation.|Small, 55.0|55.0|
|`status`|String|The status of the transformation request.|Small, 55.0|55.0|

