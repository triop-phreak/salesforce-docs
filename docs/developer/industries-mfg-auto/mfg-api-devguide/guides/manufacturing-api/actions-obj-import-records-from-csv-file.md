---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e7dd613d461e7413dc2dfb11a99e5ea18834e2481dd6d5dbf52a50edf300beca
title: Import Records from CSV File Action
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-mfg-auto/mfg-api-devguide/guides/manufacturing-api/actions-obj-import-records-from-csv-file.md
canonical_url: https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/actions-obj-import-records-from-csv-file.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4ddb9462275dcc828b7fc1349f861e3666719d70afe3b6c30bc3a8a90df13b92
products:
  - Manufacturing
---

# Import Records from CSV File Action

Import and convert data from an uploaded CSV file into records of the target object.

This action is available in API version 55.0 and later.

## Special Access Rules

To access the Import Records from CSV File action, enable the Import CSV for Advanced Account Forecasting system permission with the Manufacturing Advanced Account Forecast permission set, or enable the Manufacturing Program Based Business permission set.

## Supported REST HTTP Methods

**URI:** `/services/data/v55.0/actions/standard/importRecordsFromCsvFile`

**Formats:** JSON, XML

**HTTP Methods:** GET, HEAD, POST

**Authentication:** `Authorization: Bearer token`

## Inputs

|Input|Type|Description|
|-----|----|-----------|
|`externalIdFieldName`|string|Required.<br/>The name of the target object field that contains the external ID. The external ID is used to identify the records with the upsert operation to the processed CSV file's data.<br/>Note: The `externalIdFieldName` input is optional if the `operationType` input is insert.|
|`operationType`|string|Required.<br/>The type of operation to be performed on the CSV file. Valid values are:<br/> <ul><li>`upsert`</li><li>`insert`</li></ul>|
|`receivedDocumentId`|string|Required.<br/>The ID of the received document record to be converted.|
|`targetObjectApiName`|string|Required.<br/>The API name of the object that’s used to convert the CSV file data into records.|

## Outputs

None.

## Example

**GET**

This example shows how to get the details of the Import Records from CSV File action type.


```nolang
curl --include --request GET \
--header "Authorization: Authorization: Bearer 00DR...xyz" \
--header "Content-Type: application/json" \
"https://instance.salesforce.com/services/data/v55.0/actions/standard/importRecordsFromCsvFile"
```

**POST**

Here’s a request for the Import Records from CSV File action.


```nolang
{
   "inputs":[{
      "receivedDocumentId" : "0ioT10000000043IAA",
      “targetObjectApiName” : "MfgProgramForecastFact",
      "operationType" : "upsert",
      "externalIdFieldName" : "ExternalId__c"
   }]
}
```

Here’s a response for the Import Records from CSV File action.


```nolang
[
   {
      "actionName" : "importRecordsFromCsvFile",
      "errors" : null,
      "isSuccess" : true
   }]
```

