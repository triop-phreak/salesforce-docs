---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 48380af2210227b0c10c747fa9c24a344689779856e456692727393c286a705e
title: Get Data Graph Data By Lookup
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-action/guides/api-action/objects/actions-obj-get-data-graph.md
canonical_url: https://developer.salesforce.com/docs/platform/api-action/guide/actions-obj-get-data-graph.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 31f9562cb1c9b8e437d3d5a6ec9d6badcff9f25a2f24afe9b6b5a2724a2146ab
products:
  - Salesforce Platform
---

# Get Data Graph Data By Lookup

Get data of a data graph in Data Cloud by data graph API name, data space name, and lookup key.

This resource is available in API version 63.0 and later.

## Supported REST HTTP Methods

**URI:** `/services/data/v63.0/actions/standard/cdpGetDataGraphByLookup`

**Formats:** JSON, XML

**HTTP Methods:** POST

**Authentication:** `Authorization: Bearer token`

## Request Parameters

|Input|Type|Description|
|-----|----|-----------|
|dataGraphApiName|string|API name of the data graph to query.|
|`lookupKey`|string|The lookup key used to query the data graph.|
|dataSpaceApiName|string|API name of the data space.|

## Example

**Example Request Body**

```nolanglanguage-json
{
   {
  "inputs": [
    {
      "dataspaceApiName": "default",
      "dataGraphApiName": "DGTest",
      "lookupKey": "ssot__ContactPointAddress__dlm.ssot__Id__c=003SB000001a3GtYAI"
    }
  ]
}

```

**Example Response Body**

```nolanglanguage-json
{
   [
  {
    "actionName": "cdpGetDataGraphByLookup",
    "errors": null,
    "invocationId": null,
    "isSuccess": true,
    "outcome": null,
    "outputValues": {
      "data": [
        "{\"ssot__Id__c\":\"1008703904\",\"ssot__BirthDate__c\":\"2021-12-20T07:53:46.832Z\", ...}]}",
        "{\"ssot__Id__c\":\"1008703907\",\"ssot__BirthDate__c\":\"2021-12-20T07:53:46.832Z\", ...}]}"
      ]
    },
    "sortOrder": -1,
    "version": 1
  }
]
```

