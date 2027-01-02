---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4070f53533dfe1e7b91567fafd457f775f44c267579b56f5fb1e9390ce52532a
title: Batch Job Actions
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/batch/batch-mgt-actions-batch-job.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/batch-mgt-actions-batch-job.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f731e4749de2b7378ce4ee6fce3be3f6683af965eb997bf5d1bcb114fd403815
products:
  - Industry Solutions
---

# Batch Job Actions

Run an active Batch Management job definition. This action executes a defined Batch Management job asynchronously.

A Batch Management job processes a flow in manageable parts. For more information about running an active Batch Management jobs, see [Schedule a Batch Job](https://help.salesforce.com/articleView?id=task_schedule_batch_flow.htm) in Salesforce Help.

This object is available in API version 51.0 and later.

## Special Access Rules

To know the products and user permissions needed to access this action, See [Supported Editions and Permissions for Batch Management](https://help.salesforce.com/s/articleView?id=ind.concept_batch_management_editions.htm).

## Supported REST HTTP Methods

**URI:** `/services/data/vXX.X/actions/custom/batchJobAction`

Where `XX.X` is the latest API version.

**Formats:** JSON

**HTTP Methods:** GET, POST

**Authentication:** `Authorization: Bearer TOKEN`

Where `TOKEN` is a variable.

## Inputs

The batch job action uses the batch job definition ID and input variables to execute the job and generate a batch job ID. The input values vary according to the input variables in that flow.

## Outputs

| Output       | Type   | Description                                                                                                                                                   |
| ------------ | ------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `batchJobId` | string | ID of the batch job generated after the request is successful. This batch job ID is used to track the progress of the batch job in Monitor Workflow Services. |

## Usage

A request body is always required. The input values vary according to the input variables in that flow. If your batch job doesn't require any input variables, you still must send an empty JSON body.



```nolang
{
  "inputs": [{}]
}
```

**JSON Sample Request**



```nolang
{
   "noOfEmployees" : 900,
   "accountIndustry" : "Technology"
}
```

**JSON Sample Response**



```nolang
{
   "batchJobId": "0lMxx0000A000001EAA"
   "accepted": "true"
}
```
