---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c4c1b364145202ef9590495bfc57088c31d91efe210f9e844dd610f65db4c843
title: Get Data Graph Metadata
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-action/guides/api-action/objects/action-obj-get-data-graph-metadata.md
canonical_url: https://developer.salesforce.com/docs/platform/api-action/guide/action-obj-get-data-graph-metadata.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c361cba7dcdedfe57633b1b954832c5e2806b24616d03476c31f29c500aea41c
products:
  - Salesforce Platform
---

# Get Data Graph Metadata

Get metadata of a data graph in Data Cloud by data graph API name and data space name. If the data space name isn't provided, the API uses the default value.

This resource is available in API version 64.0 and later.

## Supported REST HTTP Methods

**URI:** `/services/data/v64.0/actions/standard/cdpGetDataGraphMetadata`

**Formats:** JSON, XML

**HTTP Methods:** POST

**Authentication:** `Authorization: Bearer token`

## Request Parameters

|Input|Type|Description|
|-----|----|-----------|
|dataGraphApiName|string|API name of the data graph to query.|
|dataSpaceApiName|string|API name of the data space.|

## Example

**Example Request Body**

```nolanglanguage-json
{
   {
  "inputs": [
    {
      "dataspaceApiName": "default",
      "dataGraphApiName": "DGTest"
    }
  ]
}

```

**Example Response Body**

```nolanglanguage-json
[
  {
    "actionName": "cdpGetDataGraphMetadata",
    "errors": null,
    "invocationId": null,
    "isSuccess": true,
    "outcome": null,
    "outputValues": {
      "dataGraphMetadata": [
        "{\"createdBy\":\"005SB000000wYK5YAM\",\"createdDate\":\"Fri Apr 04 06:55:04 GMT 2025\",\"dataspaceName\":\"AMER\",\"description\":null,\"id\":\"0g7SB000000Ku2rYAC\",\"label\":\"Data Graph Demo\",\"modifiedBy\":null,\"modifiedDate\":null,\"name\":\"Data_Graph_Demo\",\"cacheDurationInDays\":null,\"dayZeroMappingDevName\":null,\"dayZeroTransformDevName\":null,...}"
      ]
    },
    "sortOrder": -1,
    "version": 1
  }
]

```

