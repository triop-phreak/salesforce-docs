---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 82d0d634e86b9d321ab36d6f9e88021436334c13984355ba7f4bdde42bff7c37
title: Get All Jobs
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-int/references/ingestionapi/c360-a-api-get-all-jobs.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-int/references/data-cloud-ingestionapi-ref/c360-a-api-get-all-jobs.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 229dd5273816ae18da0b08fa50b7232a7267bf81218d28f161f2a06710f6c12e
products:
  - Data 360
---
# Get All Jobs

Retrieves all jobs in Data 360.

- URI

  - : `{instance_url}`/api/v1/ingest/jobs

    Use the `instance_url` from the Data 360 token exchange response. See [Get Started with Ingestion API](https://developer.salesforce.com/docs/data/data-cloud-int/references/data-cloud-ingestionapi-ref/c360-a-api-get-started.md).

- Available since release

  - : Data 360 v1.0, Salesforce v51.0

- Formats

  - : JSON

- HTTP methods

  - : GET

- Authentication

  - : `Authorization: Bearer {access_token}`

- Request

  - :
    ```nolang
    curl --location --request GET \
    'https://{instance_url}/api/v1/ingest/jobs' \
    --header 'Authorization: Bearer {access_token}'
    ```

- Request parameters

  - :
    |Parameter|Location|Required|Description|
    |---------|--------|--------|-----------|
    |offset|Query|No|The number of items to skip before starting to collect the result set. Must be 0 or greater. Defaults to `0`.|
    |limit|Query|No|The number of items to return. Must be between 1 and 100. Defaults to `20`.|
    |states|Query|No|Gets jobs in specific states. Valid states are `Open`, `UploadComplete`, `Failed`, `Aborted`, and `JobComplete`. The value can be a comma-delimited list. The default is `Open,UploadComplete,Failed,JobComplete,Aborted,InProgress`.|
    |orderBy|Query|No|The field used to order job definition results. Defaults to `lastUpdated`.|

- Response body

  - :
    ```nolang
    HTTP/1.1 200 OK
    {
      "data": [{
         "id": "4d5a4477-e27f-4bc1-a219-31e79407eade",
         "operation": "upsert",
         "object": "MyCdpObject",
         "sourceName": "my_api_connector",
         "createdById": "005R0000000sJ1hIAE",
         "createdDate": "2021-04-08T14:29:53.000Z",
         "systemModstamp": "2021-04-08T14:29:53.000Z",
         "state": "Open",
        "contentType": "CSV",
        "apiVersion": "v1",
        "contentUrl": "api/v1/ingest/jobs/4d5a4477-e27f-4bc1-a219-31e79407eade/batches",
        "retries": 0,
        "totalProcessingTime": 0
      }]
    }
    ```

    Other documented status codes are 401 (Unauthorized) and 500 (Internal Server Error).
