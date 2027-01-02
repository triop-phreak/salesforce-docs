---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 701043d2238e6b071674dfb38e32b0b1a971450e86ac211f9fdcbbba3d79c746
title: Get Information About an Ingest Job
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-asynch/guides/api-bulk-v2/reference/get-job-info.md
canonical_url: https://developer.salesforce.com/docs/platform/api-asynch/guide/get-job-info.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d5bec177a48a1c02f1a216742bf31dcfcaafde1fd6c8cd3bcecfa9f0c97d0f27
products:
  - Salesforce Platform
---

# Get Information About an Ingest Job

Retrieves detailed information about a job.

**URI:** `/services/data/vXX.X/jobs/ingest/jobID`

**Availability:** This resource is available in API version 41.0 and later.

**Formats:** JSON

**HTTP Method:** GET

**Authentication:** `Authorization: Bearer token`

**Request parameters:**

| Parameter | Description        | Required or Optional |
| --------- | ------------------ | -------------------- |
| `jobId`   | The ID of the job. | Required             |

**Request Body**

None required.

**Response Body**

| Property                  | Type                | Description                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| ------------------------- | ------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `apexProcessingTime`      | long                | The number of milliseconds taken to process triggers and other processes related to the job data. This doesn't include the time used for processing asynchronous and batch Apex operations. If there are no triggers, the value is 0.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| `apiActiveProcessingTime` | long                | The number of milliseconds taken to actively process the job and includes `apexProcessingTime`, but doesn't include the time the job waited to be processed.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| `apiVersion`              | string              | The API version that the job was created in.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| `assignmentRuleId`        | string              | The ID of an assignment rule to run for a Case or a Lead.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| `columnDelimiter`         | ColumnDelimiterEnum | The column delimiter used for CSV job data. Values include:<ul><li>`BACKQUOTE`—backquote character (\`)</li><li>`CARET`—caret character (^)</li><li>`COMMA`—comma character (,) which is the default delimiter</li><li>`PIPE`—pipe character (\|)</li><li>`SEMICOLON`—semicolon character (;)</li><li>`TAB`—tab character</li></ul>                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| `concurrencyMode`         | ConcurrencyModeEnum | For future use. How the request was processed. Currently only parallel mode is supported. (When other modes are added, the mode will be chosen automatically by the API and will not be user configurable.)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| `contentType`             | ContentType         | The format of the data being processed. Only CSV is supported.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| `contentUrl`              | URL                 | The URL to use for [Upload Job Data](https://developer.salesforce.com/docs/platform/api-asynch/guide/upload-job-data.md#upload-job-data) requests for this job. Only valid if the job is in `Open` state.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| `createdById`             | string              | The ID of the user who created the job.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| `createdDate`             | dateTime            | The date and time in the UTC time zone when the job was created.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| `errorMessage`            | string              | The error message shown for jobs with errors. For more details, see [Errors](https://developer.salesforce.com/docs/platform/api-asynch/guide/bulk-api-2-0-errors.md) and [Status Codes and Error Responses](https://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/errorcodes.htm).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| `externalIdFieldName`     | string              | The name of the external ID field for an upsert.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| `id`                      | string              | Unique ID for this job.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| `jobType`                 | JobTypeEnum         | The job’s type. Values include:<ul><li>`BigObjectIngest`: BigObjects job</li><li>`Classic`: Bulk API 1.0 job</li><li>`V2Ingest`: Bulk API 2.0 job</li></ul>                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| `lineEnding`              | LineEndingEnum      | The line ending used for CSV job data. Values include:<ul><li>`LF`—linefeed character</li><li>`CRLF`—carriage return character followed by a linefeed character</li></ul>                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| `numberRecordsFailed`     | long                | The number of records that were not processed successfully in this job. This property is of type int in API version 46.0 and earlier.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| `numberRecordsProcessed`  | long                | The number of records already processed. This property is of type int in API version 46.0 and earlier.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| `object`                  | string              | The object type for the data being processed.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| `operation`               | OperationEnum       | The processing operation for the job. Values include:<ul><li>`insert`</li><li>`delete`</li><li>`hardDelete`</li><li>`update`</li><li>`upsert`</li></ul>                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| `retries`                 | int                 | The number of times that Salesforce attempted to save the results of an operation. The repeated attempts are due to a problem, such as a lock contention.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| `state`                   | JobStateEnum        | The current state of processing for the job. Values include:<ul><li>`Open`: The job has been created, and job data can be uploaded to the job.</li><li>`UploadComplete`: No new data can be added to this job. You can’t edit or save this job, as Salesforce is processing it.</li><li>`InProgress`: The job is being processed by Salesforce. This includes automatically optimized chunking of job data and processing of job operations.</li><li>`JobComplete`: The job was processed by Salesforce.</li><li>`Aborted`: The job has been aborted. You can abort a job if you created it or if you have the “Manage Data Integrations” permission.</li><li>`Failed`: Some records in the job failed. Job data that was successfully processed isn’t rolled back.</li></ul> |
| `systemModstamp`          | dateTime            | Date and time in the UTC time zone when the job finished.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| `totalProcessingTime`     | long                | The number of milliseconds taken to process the job.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |

**Response Body - For an Unsuccessful Request**

If the request fails, the server returns a non-200 status, and the request body shows details of the error. For example, if the [job has been deleted](https://developer.salesforce.com/docs/platform/api-asynch/guide/delete-job.md#delete-a-job) the status is 404 (Not Found) and the response body is:

```nolang
[{
	"errorCode": "NOT_FOUND",
	"message": "The requested resource does not exist"
}]
```

For details about error codes and messages, see [Errors](https://developer.salesforce.com/docs/platform/api-asynch/guide/bulk-api-2-0-errors.md).

## Example

This example gets information about the job with ID `7506g00000DhRA2AAN`:

```nolang
curl --include --request GET \
--header "Authorization: Bearer token" \
"https://instance.salesforce.com/services/data/vXX.X/jobs/query/7506g00000DhRA2AAN
```

The response is:

```nolang
{
  "id" : "7506g00000DhRA2AAN",
  "operation" : "insert",
  "object" : "Account",
  "createdById" : "0056g000005HQPyAAO",
  "createdDate" : "2018-12-18T22:51:36.000+0000",
  "systemModstamp" : "2018-12-18T22:51:58.000+0000",
  "state" : "Open",
  "concurrencyMode" : "Parallel",
  "contentType" : "CSV",
  "apiVersion" : 68.0,
  "jobType" : "V2Ingest",
  "contentUrl" : "services/data/v68.0/jobs/ingest/7506g00000DhRA2AAN/batches",
  "lineEnding" : "LF",
  "columnDelimiter" : "COMMA",
  "retries" : 0,
  "totalProcessingTime" : 0,
  "apiActiveProcessingTime" : 0,
  "apexProcessingTime" : 0
}
```
