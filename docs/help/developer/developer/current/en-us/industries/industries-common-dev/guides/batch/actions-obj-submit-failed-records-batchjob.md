---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6e3d2f66a486c71dc15192202d81cbf9b25425eb45cf123f5004445a0b875b40
title: Submit Failed Records Batch Job
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/batch/actions-obj-submit-failed-records-batchjob.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/actions-obj-submit-failed-records-batchjob.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b97f8096d13ea98a7ef19210ad25742a6c50018e48753857571920cc7c710b35
products:
  - Industry Solutions
---

# Submit Failed Records Batch Job

Run to resubmit an existing batch job with failed records for processing. This action executes the batch job asynchronously.

This object is available in API version 52.0 and later.

## Special Access Rules

To know the products and user permissions needed to access this action, See [Supported Editions and Permissions for Batch Management](https://help.salesforce.com/s/articleView?id=ind.concept_batch_management_editions.htm).

## Supported REST HTTP Methods

**URI:** `/services/data/vXX.X/actions/standard/submitFailedRecordsBatchJob`

Where `XX.X` is the latest API version.

**Formats:** JSON

**HTTP Methods:** GET, POST

**Authentication:** `Authorization: Bearer TOKEN`

Where `TOKEN` is a variable.

## Inputs

| Input              | Type   | Description                                          |
| ------------------ | ------ | ---------------------------------------------------- |
| `failedRecordIds`  | array  | The IDs of failed records in a batch job.            |
| `parentBatchJobId` | string | Required. The ID of a batch job with failed records. |

## Outputs

| Output       | Type   | Description                                                                                                                                                                |
| ------------ | ------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `batchJobId` | string | The ID of a batch job generated after the request is successful. This batch job ID is used to track the progress of the batch job in Monitor Workflow Services in the org. |
| `status`     | string | Indicates whether a batch job succeeded or failed.                                                                                                                         |

## Usage

**JSON Sample Request**



```nolang
{
   "inputs": [{
      "parentBatchJobId": "0mdRM0000004DXrYAM",
      "failedRecordIds": [
         "001RM000005AG0bYAG", "001RM000005AERZYA4", "001RM000005AG0WYAW"
      ]
   }]
}
```

**JSON Sample Response**



```nolang
[ {
   "actionName" : "submitFailedRecordsBatchJob",
   "errors" : null,
   "isSuccess" : true,
   "outputValues" : {
      "batchJobId" : "0mdRM0000004DZ9YAM"
   }
} ]
```
