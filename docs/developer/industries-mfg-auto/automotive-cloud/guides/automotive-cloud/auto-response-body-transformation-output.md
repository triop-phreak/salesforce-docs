---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e0b64b6bf1e1c98d6978a4ea77c24230a56505a9f99613dfb66a44de6be19f2a
title: Transformation Output
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-mfg-auto/automotive-cloud/guides/automotive-cloud/auto-response-body-transformation-output.md
canonical_url: https://developer.salesforce.com/docs/industries/automotive-cloud/guide/auto-response-body-transformation-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 604ed1fbeaa467fc40c2de531cf5b768e1dc75364eb83bd3eae9cad23255dcc1
products:
  - Automotive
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

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`outputObjectDetails`|[Object Details Output](https://developer.salesforce.com/docs/industries/automotive-cloud/guide/auto-connect-responses-output-object-detail.md)[]|Provides information on the input and output IDs, error details, and the status of the transformation.|Small, 55.0|55.0|
|`status`|String|The status of the transformation request.|Small, 55.0|55.0|

