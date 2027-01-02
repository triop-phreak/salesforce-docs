---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0d86ad0a461e65a6039c2041be54c1360d815e05880d6c85eb828fa66ae7750a
title: Dynamic Data Gap Percentage Calculation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/netzero-cloud-dev-guide/guides/netzero/resources/netzero-connect-resource-datagap-dynamic-percent-calc.md
canonical_url: https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/netzero-connect-resource-datagap-dynamic-percent-calc.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 73f06598d128c0db17b463c3ca5cda757b6e03c0928259cd47f7c230b09de077
products:
  - Net Zero
---

# Dynamic Data Gap Percentage Calculation

Calculate the list of data gaps for stationary assets for a dynamic date range.

## Special Access Rules

Manage Data Gaps setting should be enabled in the Salesforce Organization.

## Resource

`/services/data/vXX.X/connect/sustainability/dgf/compute-datagap/DATA_SOURCE_TYPE`

-   `DATA_SOURCE_TYPE`:

## Resource Example

`https://yourInstance.salesforce.com/services/data/vXX.X/connect/sustainability/dgf/compute-datagap/DATA_SOURCE_TYPE`

## Available Version

64.0

## HTTP Methods

POST

## Request Body for POST

### JSON Example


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

### Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`filters`|[Filter Input](https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/requests/connect-request-filter-input.md)[]|List of filters to filter the output records. Each filter item is a key-value pair that contains the name and its value.<br/>Possible name is:<br/><ul><li>`FuelType`</li></ul>|Required|55.0|
|`dataGapTypeVaues`|String[]|An array of values specifying the types of data gaps to include in the computation. Each entry includes the parameter _value_ which is the value of the data gap type.|Optional|64.0|
|`dataGapSourceIds`|String[]|An array of identifiers for data gap sources. Each entry includes _id_ which is the identifier of a data gap source like stationaryAsset environmental source.|Required|64.0|
|`dataGapComputationMethods`|String[]|An array of computation methods used for data gap calculation. Each entry includes _computationMethod_ which is the method used for computation. For example, Average.|Required|64.0|

## Response Body for POST

[Dynamic Data Gap Percentage Calculation Output](https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/responses/netzero-connect-response-datagap-dynamic-percent-calc.md)

