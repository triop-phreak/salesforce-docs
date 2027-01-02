---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 689280e6b6807808f0f99db1acdd397d3580eb6dc3d68f3bf68d5a25d64cc043
title: Close or Abort a Job
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-int/references/ingestionapi/c360-a-api-close-or-abort-a-job.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-int/references/data-cloud-ingestionapi-ref/c360-a-api-close-or-abort-a-job.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6e18450592899c60bdf50111f7f56d69df6a837f6187da2979da838fba912c92
products:
  - Data 360
---
# Close or Abort a Job

Close a job by updating the job state to _UploadComplete_. When you close a job, the uploaded data is enqueued for processing. To abort a job, update the job state to _Aborted_. If you abort a job, the job doesn’t get queued or processed. Any data uploaded as part of the aborted job is deleted.

Any open bulk jobs older than seven days, with state as _Open_ or _UploadComplete_ are deleted from the queue. After a job is closed or aborted, you can’t add more job data.

- URI

  - : `{instance_url}`/api/v1/ingest/jobs/{id}

    Use the `instance_url` from the Data 360 token exchange response. See [Get Started with Ingestion API](https://developer.salesforce.com/docs/data/data-cloud-int/references/data-cloud-ingestionapi-ref/c360-a-api-get-started.md).

- Available since release

  - : Data 360 v1.0, Salesforce v51.0

- Formats

  - : JSON

- HTTP methods

  - : PATCH

- Authentication

  - : `Authorization: Bearer {access_token}`

- Request body

  - :
    ```nolang
    {
      "state" : "UploadComplete"
    }
    ```

- Request parameters

  - :
    |Parameter|Location|Required|Description|
    |---------|--------|--------|-----------|
    |Content-Type|Header|Yes|`application/json`|
    |id|Path|Yes|The job ID returned in the response body from the [Create a Job](https://developer.salesforce.com/docs/data/data-cloud-int/references/data-cloud-ingestionapi-ref/c360-a-api-create-a-job.md) request.|
    |state|Request body|Yes|The state to update the job to. Use _UploadComplete_ to close a job, or _Aborted_ to abort a job. A job cannot be aborted once it is set to _UploadComplete_.|

- Response body

  - :
    ```nolang
    {
       "id": "7505e000001NLkPAAW",
       "operation": "upsert",
       "object": "Contact",
       "sourceName": "my_api_connector",
       "createdById": "0055e000003PfMYAA0",
      "createdDate": "2021-06-10T13:25:40.000Z",
      "systemModstamp": "2021-06-10T13:25:40.000Z",
       "state": "UploadComplete",
       "contentType": "CSV",
       "apiVersion": "v1",
       "contentUrl": "api/v1/ingest/jobs/7505e000001NLkPAAW/batches",
       "retries": 0,
       "totalProcessingTime": 0
    }
    ```

## Example

```nolang
curl --location --request PATCH \
'https://{instance_url}/api/v1/ingest/jobs/{id}' \
--header 'Content-Type: application/json' \
--header 'Authorization: Bearer {access_token}' \
--data-raw '{
  "state":"UploadComplete"
}'
< HTTP/1.1 200 OK
< Content-Type: application/json;charset=UTF-8
< Transfer-Encoding: chunked
<
{"id":"7505e000001NLkPAAW","operation":"upsert","object":"Contact","sourceName":"my_api_connector","createdById":"0055e000003PfMYAA0","createdDate":"2021-06-10T13:25:40.000Z","systemModstamp":"2021-06-10T13:25:40.000Z","state":"UploadComplete","contentType":"CSV","apiVersion":"v1","contentUrl":"api/v1/ingest/jobs/7505e000001NLkPAAW/batches","retries":0,"totalProcessingTime":0}
```

Other documented status codes are 400 (Bad Request), 401 (Unauthorized), 404 (Not Found), 409 (Conflict), and 500 (Internal Server Error).
