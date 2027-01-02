---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ac0233d21939a6c6e2bef9834505df35c9283dc571d7c0de704941f5b2a0e8e5
title: Dynamic Data Gap Percentage Calculation Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/netzero-cloud-dev-guide/guides/netzero/requests/netzero-connect-request-datagap-dynamic-percent-calc.md
canonical_url: https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/netzero-connect-request-datagap-dynamic-percent-calc.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 332a1392a9d4198fe4e52baa04449f382d474423abd8cfe2586d4a51280a6c5e
products:
  - Net Zero
---

# Dynamic Data Gap Percentage Calculation Input

Input representation of Dynamic Data Gap Percentage Calculation endpoint.

## JSON Example


```nolang
{
  "filters": [
    {
      "item": "string",
      "value": "string"
    }
  ],
  "dataGapTypeVaues": [
    {
      "value": "string"
    }
  ],
  "dataGapSourceIds": [
    {
      "id": "string"
    }
  ],
  "dataGapComputationMethods": [
    {
      "computationMethod": "string"
    }
  ]
}

```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`filters`|[Filter Input](https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/connect-request-filter-input.md)[]|List of filters to filter the output records. Each filter item is a key-value pair that contains the name and its value.<br/>Possible name is:<br/><ul><li>`FuelType`</li></ul>|Required|55.0|
|`dataGapTypeVaues`|String[]|An array of values specifying the types of data gaps to include in the computation. Each entry includes the parameter _value_ which is the value of the data gap type.|Optional|64.0|
|`dataGapSourceIds`|String[]|An array of identifiers for data gap sources. Each entry includes _id_ which is the identifier of a data gap source like stationaryAsset environmental source.|Required|64.0|
|`dataGapComputationMethods`|String[]|An array of computation methods used for data gap calculation. Each entry includes _computationMethod_ which is the method used for computation. For example, Average.|Required|64.0|

