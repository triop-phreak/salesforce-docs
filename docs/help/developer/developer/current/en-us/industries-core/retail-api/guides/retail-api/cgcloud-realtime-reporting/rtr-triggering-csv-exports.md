---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 816e076a211fb831c976fa5495070f091388e86789371414a2f14c5d39f878e9
title: Triggering CSV Exports
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/cgcloud-realtime-reporting/rtr-triggering-csv-exports.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/rtr-triggering-csv-exports.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 86ec804c7da1840ed5a89b887532072c60dac9b4dcff45f20e5e9f8b42130a7e
products:
  - Consumer Goods
---

# Triggering CSV Exports

Use the Triggering CSV Exports API to trigger CSV exports simultaneously. The CSV exports are generated asynchronously.

**note:** Account Plan measure exports include data from weekly account and promotion writebacks. For promotion writebacks, if a product moves to a new category and promotions reference both the old and new categories, the export shows separate rows for each category for the same product and measure code.

## Resource

/services/apexrest/cgcloud/measures/export/schedule

## Method

POST

## Request Parameters

|Parameter|Mandatory|Type|Description|
|---------|---------|----|-----------|
|`businessyear`|Yes only if `calendaryear` is not provided as an input.|Integer|Enter the business year for which the CSV export must be triggered. It is used when the write-back datasource is exported.|
|`calendaryear`|Yes only if `businessyear` is not provided as an input.|Integer|Enter the calendar year for which the CSV export must be triggered. It is used for inbound integration data sources.|
|`metaname`|Yes|String|Enter the Internal Name of the RTR Report Configuration.|
|`salesorg`|Yes|String|Enter the Salesorg name.|

## Sample Request Body


```nolang
{
    "salesorg": "0001",
    "metaname": "IntegrationExportPromotion",
    "businessyear": 2024
}

```

## Sample Response Body


```nolang
{
  "csvGuid": "94f49a3f-37bc-4794-8051-123456789"
}
```

