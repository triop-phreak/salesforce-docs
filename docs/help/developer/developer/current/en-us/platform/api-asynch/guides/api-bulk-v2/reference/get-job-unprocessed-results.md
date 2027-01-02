---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0d45f75a2e007723f6e435694d93f729db08018d3fdfe08444d0bb59fff87bee
title: Get Job Unprocessed Record Results
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-asynch/guides/api-bulk-v2/reference/get-job-unprocessed-results.md
canonical_url: https://developer.salesforce.com/docs/platform/api-asynch/guide/get-job-unprocessed-results.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0d0f296c5b34fc6303e9c9cc65cb82edb12f33567d84b9afb5d7dea906543511
products:
  - Salesforce Platform
---

# Get Job Unprocessed Record Results

Retrieves a list of unprocessed records for failed or aborted jobs.

**URI:** `/services/data/vXX.X/jobs/ingest/jobID/unprocessedrecords/`

**Availability:** This resource is available in API version 41.0 and later.

**Formats:** CSV

**HTTP Method:** GET

**Authentication:** `Authorization: Bearer token`

**Parameters:** None.

**Request Body**

None required.

**Response Body**

The response body is a CSV file that contains all the records that were not processed by the job.

A job that is interrupted or otherwise fails to complete can result in rows that aren’t processed. Unprocessed rows are not the same as failed rows. Failed rows are processed but encounter an error during processing.

Each row corresponds to an unprocessed record and contains this information.

| Property                                    | Type      | Description                                                                       |
| ------------------------------------------- | --------- | --------------------------------------------------------------------------------- |
| `Fields from the original CSV request data` | _various_ | Field data for the row that was provided in the original job data upload request. |

**Usage Notes**

- The order of records in the response is not guaranteed to match the ordering of records in the original job data.

- Results are not recorded for batches that exceed the daily batch allocation.
