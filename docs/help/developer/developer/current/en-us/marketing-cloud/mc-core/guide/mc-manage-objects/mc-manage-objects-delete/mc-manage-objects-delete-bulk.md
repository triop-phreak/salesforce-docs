---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 39073b7d24e4756c7fc548e6d7c0dcffa5f7c96a4d6822c31e3700d68a76a666
title: Delete Multiple Records in Marketing Cloud Next Using Bulk API 2.0
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mc-core/guide/mc-manage-objects/mc-manage-objects-delete/mc-manage-objects-delete-bulk.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud-growth/guide/mc-manage-objects-delete-bulk.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 251ff3e7645c5ae1dd543c0f758a540685a886d3adcaaef01c3eee5de2b9ace9
products:
  - Marketing Cloud Next
---
# Delete Multiple Records in Marketing Cloud Next Using Bulk API 2.0

Use Bulk API 2.0 to delete thousands of records asynchronously.

This table shows the relevant record types that you can delete using Bulk API 2.0.

| Record Type     | API Name        |
| --------------- | --------------- |
| Contact records | `Contact`       |
| Lead records    | `Lead`          |
| Campaigns       | `Campaign`      |
| Segments        | `MarketSegment` |
| Flows           | `FlowRecord`    |

## Prerequisite

Before you send a request to Bulk API 2.0, obtain a bearer token. For more information, see [Connect to REST-based APIs](https://developer.salesforce.com/docs/marketing/mc-connect-apis/mc-connect-apis-rest.md).

## Step 1: Prepare the CSV File

To delete records in bulk, you must first create a CSV file that lists the IDs of the records you want to delete. Bulk deletion requests can include only the `Id` field. This behavior is different from other requests in Bulk API 2.0.

The first line of the CSV file must contain the text `Id`. Each line after that contains the ID of each record that you want to delete, as shown in this example.

```
Id
0031Q00000jxYzNQAU
0031Q00000jxYzOQAU
0031Q00000jxYzPQAU
0031Q00000jxYzQQAU
0031Q00000jxYzRQAU
```

## Step 2: Create a Bulk Ingestion Job

To begin the process of deleting records in bulk, create a bulk ingestion job. Issue a POST request to the `/services/data/{apiVersion}/jobs/ingest` endpoint. The body of the request must contain at least two properties: `object` and `operation`. The value of the `object` property must match the API name of the record type that you’re deleting. The value of the `operation` property must be `delete`.

This example shows a request to create a job that deletes Contacts in bulk.

```json
POST /services/data/{apiVersion}/jobs/ingest HTTP/1.1
Host: YOUR_SUBDOMAIN.my.salesforce.com
Content-Type: application/json
Authorization: Bearer YOUR_BEARER_TOKEN

{
    "object": "Contact",
    "operation": "delete"
}
```

If the request is successful, the response includes an `id` value. This value is the job ID, which you use in subsequent operations.

```json
{
    "id": "7501Q00001CfAXbQAN",
    "operation": "delete",
    "object": "Contact",
    ...
}
```

## Step 3: Upload the Data

To upload data, send a PUT request to the `/services/data/{apiVersion}/jobs/ingest/JOB_ID/batches` endpoint, where `JOB_ID` is your ingestion job ID. Include your data in CSV format in the body of the request. For best results, limit the size of the data to 100 MB.

For general considerations related to uploading data using Bulk API 2.0, see [Upload Job Data](https://developer.salesforce.com/docs/atlas.en-us.api_asynch.meta/api_asynch/upload_job_data.htm) in the _Bulk API 2.0 and Bulk API Developer Guide_.

## Step 4: Change the Status of the Ingestion Job

When you finish uploading data, change the status of the job to `UploadComplete`. This step tells the system to start processing the uploaded data. You can change the status by sending a PATCH request to the `/services/data/{apiVersion}/jobs/ingest/{jobId}` endpoint. The body of the request must be a JSON object with a single property named `state` with a value of `uploadComplete`.

```json
PATCH /services/data/{apiVersion}/jobs/ingest/JOB_ID HTTP/1.1
Host: YOUR_SUBDOMAIN.my.salesforce.com
Content-Type: application/json
Authorization: Bearer YOUR_BEARER_TOKEN

{
	"state":"uploadComplete"
}
```

To end an ingestion job without processing any records, change the value of `state` to `aborted`.

## Step 5: Check the Status of the Job

Check the status of the ingestion job by sending a GET request to the `/services/data/{apiVersion}/jobs/ingest/JOB_ID` endpoint, where `JOB_ID` is the job ID for the ingestion job. If the request is successful, the response includes a `status` property, which describes the current state of the job.
