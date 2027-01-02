---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 45e561c38fce2d8687d361e4ee1967db83f0cc5ead52d1398b0403401fb96823
title: Run Record Aggregation Batch Processing Definition Action
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/public-sector-dev/guides/psc-api/actions-obj-run-record-aggregation-batch-processing-definition.md
canonical_url: https://developer.salesforce.com/docs/industries/public-sector-dev/guide/actions-obj-run-record-aggregation-batch-processing-definition.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f9e443cf5279f9656d45acd0cc4e560e183451dd40387d70043956377039cdb7
products:
  - Public Sector
---

# Run Record Aggregation Batch Processing Definition Action

Runs a Data Processing Engine definition to process an asynchronous batch job that creates or updates record aggregation results.

This action is available in API version 59.0 and later.

## Special Access Rules

To access the Run Record Aggregation Batch Processing Definition action, you must have the Record Aggregation permission set license, and you must have the Record Aggregation Access permission.

## Supported REST HTTP Methods

**URI**: `/services/data/vXX.X/actions/standard/runRecordAggrBatchProcDef`

Where `XX.X` is the latest API version.

**Formats**: JSON

**HTTP Methods**: GET, POST

**Authentication**: `Authorization: Bearer TOKEN`

Where `TOKEN` is a variable.

## Inputs

|Input|Type|Description|
|-----|----|-----------|
|`executionReferenceId`|ID|Required.<br/>The ID of a record aggregation definition or a Data Processing Engine definition to run to refresh data aggregation.|

## Outputs

|Output|Type|Description|
|------|----|-----------|
|`accepted`|boolean|Indicates whether the specified Data Processing Engine definition was accepted for processing (`true`) or not (`false`).|
|`batchJobId`|string|The ID of the batch job that was created.|

## Example

**GET**

This example shows how to get the details of the Run Record Aggregation Batch Processing Definition action type.


```nolang
curl --include --request GET \
--header "Authorization: Authorization: Bearer 00DR...xyz" \
--header "Content-Type: application/json" \
"https://instance.salesforce.com/services/data/v59.0/actions/standard/runRecordAggrBatchProcDef"
```

**POST**

Here’s a request for the Run Record Aggregation Batch Processing Definition action.


```nolang
{
   "inputs":[
      {
         "executionReferenceId": "16ySB000000003FYAQ"
      }
   ]
}
```

Here’s a response for the Run Record Aggregation Batch Processing Definition action.


```nolang
[
  {
    "actionName": "runRecordAggrBatchProcDef",
    "errors": null,
    "isSuccess": true,
    "outputValues": {
      "batchJobId": "0mdSB0000000dSnYAI",
      "accepted": true
    },
    "version": 1
  }
]
```

