---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3d773811dcec83099ad58b5dc0d477afd2e7abe1c3ac578b7612ddf3a9028ea5
title: Dynamic Data Gap Percentage Calculation Output
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/netzero-cloud-dev-guide/guides/netzero/responses/netzero-connect-response-datagap-dynamic-percent-calc.md
canonical_url: https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/netzero-connect-response-datagap-dynamic-percent-calc.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0b88ee9e6fabd7ed767ebf718d16ab93966253f59e260fa68719b3e8dc9431da
products:
  - Net Zero
---

# Dynamic Data Gap Percentage Calculation Output

Output representation of Dynamic Data Gap Percentage Calculation endpoint.

## JSON Example


```nolang
{
  "gaps": [
    {
      "id": "string",
      "details": {
        "methods": [
          {
            "dataGapComputationMethod": "string",
            "dataGapValue": "string"
          }
        ]
      }
    }
  ]
}

```

## Properties

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`gaps`|String[]|An array that contains details about calculated data gaps. Each element in the array represents a single data gap.|64.0|
|`id`|String|A string identifier for the data gap, for example, the ID of Stationary asset envr src.|64.0|
|`details`|Object|An object that provides additional information about the data gap.|64.0|
|`methods`|String[]|An array of methods used to compute the data gap.|64.0|
|`dataGapComputationMethod`|String|The method used to calculate the data gap.|64.0|
|`dataGapValue`|Integer|The calculated value of the data gap.|64.0|

