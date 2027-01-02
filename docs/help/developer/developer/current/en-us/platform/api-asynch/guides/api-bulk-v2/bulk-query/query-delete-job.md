---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b4b69f46d850f3afad07f9382c4fc67ece270625235ab1893664c8759d518e59
title: Delete a Query Job
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-asynch/guides/api-bulk-v2/bulk-query/query-delete-job.md
canonical_url: https://developer.salesforce.com/docs/platform/api-asynch/guide/query-delete-job.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1a75dff48b0ef178f72b8c1ff104d5db7e2558f27df65b20d556ed06063e8d54
products:
  - Salesforce Platform
---

# Delete a Query Job

Deletes a query job. When a job is deleted, job data stored by Salesforce is deleted and job metadata information is removed. The job no longer displays in the Bulk Data Load Jobs page in Salesforce.

**note:** You can only delete a job if its state is `JobComplete`, `Aborted`, or `Failed`.

## Syntax

**URI:** `/services/data/vXX.X/jobs/query/queryJobId`

**Available since release:**

This resource is available in API version 47.0 and later.

**Formats:** None

**HTTP methods:** DELETE

**Authentication:** Authorization: Bearer token

**Request parameters:**

| Parameter    | Description                            | Required or Optional |
| ------------ | -------------------------------------- | -------------------- |
| `queryJobId` | The ID of the query job to be deleted. | Required             |

**Response Body**

If the method is successful, the status code is 204 (No Content) and there is no response body.

**Response Body - For an Unsuccessful Request**

If the request fails, the server returns a 400 (Bad Request) status, and the request body shows details of the error. For example:

```nolang
HTTP/1.1 400 Bad Request
[{
	"errorCode": "API_ERROR",
	"message": "Error encountered when deleting the job because the job is not terminated"
}]
```

## Example

This example deletes the job with ID `750R0000000zxnaIAA`.

```nolang
curl --include --request DELETE \
--header "Authorization: Bearer token \
--header "Content-Type: " \
https://instance.salesforce.com/services/data/vXX.X/jobs/query/750R0000000zxnaIAA
```

The response status is

```nolang
204 No Content
```
