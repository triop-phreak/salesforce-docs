---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5c1fd295423130c036b848e81a5fff07e029eab2bb9757808948a998c7eb018c
title: Abort Export Process
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/resources/connect-resources-abort-export.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/connect-resources-abort-export.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3f64669c314f29b7c079aa84e034d9438be352e3000b65a70d3f1bf09cabcf5b
products:
  - Consumer Goods
---

# Abort Export Process

Uses the POST method to set the state of a CSV export process to Aborted.

When a CSV export process is running for a longer duration than expected, it consumes resources and blocks the scheduling of new exports. Abort Export API unblocks the scheduling by aborting the export process. It takes csvGuid as the path parameter and IntegrationMetaName as the query parameter.

## Resource

`/measures/export/abort/{{csvGuid}}?integrationmetaname=<integration_meta_name>`

-   `CSV_GUID`: Enter the ID of the CSV export that needs to be aborted.

## Resource Example

[https://pumpkinspice.salesforce.com/services/apexrest/cgcloud/measures/export/abort/ad95ce25-365b-43c0-8c79-e0e01ab0505a?integrationmetaname=integrationExportPromotion](https://pumpkinspice.salesforce.com/services/apexrest/cgcloud/measures/export/abort/ad95ce25-365b-43c0-8c79-e0e01ab0505a?integrationmetaname=integrationExportPromotion)

## Available Version

65.0 and later

## HTTP Method

POST

-   **[Abort Export Process Input](https://developer.salesforce.com/docs/industries/retail-api/requests/connect-requests-abort-export.md)**  


    Query parameters for Abort Export Process API.

-   **[Abort Export Process Output](https://developer.salesforce.com/docs/industries/retail-api/responses/connect-response-abort-export.md)**  


    Response body for Abort Export Process API.


## Query Parameters

|Parameter|Type|Description|Required or Optional|Available Version|
|---------|----|-----------|--------------------|-----------------|
|`integrationmetaname`|String|Enter the name of the export configuration.|Required|65.0|

## Response


```nolang
{
"message":"Abort Export is scheduled successfully."
}
```

