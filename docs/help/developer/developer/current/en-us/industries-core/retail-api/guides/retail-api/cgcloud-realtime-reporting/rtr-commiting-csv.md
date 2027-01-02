---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c86d7372a8583bd74c088a2e3c9dc2d16410de27b1f219c9243e51bd3a718f6a
title: Committing CSV Export
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/cgcloud-realtime-reporting/rtr-commiting-csv.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/rtr-commiting-csv.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2df12424691d8b2b7f223a7819ee3ac532c6042c0c545edc112bb12d330dccd5
products:
  - Consumer Goods
---

# Committing CSV Export

Use the Commit CSV Export API to commit a specific csvGuid and take the related CSV as a new baseline for future delta exports. This means after this commit, the next delta export contains only those records in the KPIs that have been either added, changed, or deleted from the previous committed state.

The current version of a metadata configuration is available in the response of Checking Job Status. For example: `"metaVersion": 8`. If the underlying RTR Report Configuration record in a Salesforce org changes, then the previous commit is no longer valid for a delta export. A full export is scheduled next time.

## Resource

`/services/apexrest/cgcloud/measures/export/{{csvguid}}/commit`

## Method

POST

## Path Parameters

|URL Parameter|Sample Value|Description|
|-------------|------------|-----------|
|`csvGuid`|3b549543-d420-401a-b424-29c7f3c75713|Enter the `csvGuid` value of the scheduled CSV export. This value is received as a response to the API request sent to Triggering CSV Exports API.|

## Request Parameters

|Parameter|Mandatory|Type|Description|
|---------|---------|----|-----------|
|`businessyear`|Yes|Integer|Enter the business year for which the CSV export must be triggered.|
|`metaname`|Yes|String|Enter the Internal Name of the RTR Report Configuration.|
|`salesorg`|Yes|String|Enter the Salesorg ID.|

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
{"csvGuid":"5a2cb107-bc1f-4995-a782-291ec3d62d55","commitdate":"Fri, 01 Aug 2025 13:02:28 GMT"}
```

