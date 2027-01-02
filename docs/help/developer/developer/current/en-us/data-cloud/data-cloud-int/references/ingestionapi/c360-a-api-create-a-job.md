---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8796d9c47c85593b134bc443ac58a2152376799bab185a94dea69bf79e80a7d2
title: Create a Job
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-int/references/ingestionapi/c360-a-api-create-a-job.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-int/references/data-cloud-ingestionapi-ref/c360-a-api-create-a-job.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 717cc3278cf7f8763b2814c4c3a4f2d788a8cbc26ca8d1f04d0c837351c26513
products:
  - Data 360
---
# Create a Job

Creates a job that represents the bulk operation for loading data into the Data 360 org.

Creating a [data stream](https://help.salesforce.com/s/articleView?id=data.c360_a_data_ingestion.htm&type=5) in Data 360 is a prerequisite for creating a job. After you create a job, it’s ready to accept data through the [Upload Job Data](https://developer.salesforce.com/docs/data/data-cloud-int/references/data-cloud-ingestionapi-ref/c360-a-api-upload-job-data.md) request.

- URI

  - : `{instance_url}`/api/v1/ingest/jobs

    Use the `instance_url` from the Data 360 token exchange response. See [Get Started with Ingestion API](https://developer.salesforce.com/docs/data/data-cloud-int/references/data-cloud-ingestionapi-ref/c360-a-api-get-started.html).

- Available since release

  - : Data 360 v1.0, Salesforce v51.0

- Formats

  - : JSON

- HTTP methods

  - : POST

- Authentication

  - : `Authorization: Bearer {access_token}`

- Request body

  - :

    ```nolang
    {
      "object":"my_object",
      "sourceName":"my_api_connector",
      "operation":"upsert"
    }
    ```

**note:** All three fields are required. The `operation` value must be `upsert` or `delete`.

- Request parameters

  - :
    |Parameter|Location|Required|Description|
    |---------|--------|--------|-----------|
    |Content-Type|Header|Yes|`application/json`|
    |object|Request body|Yes|The name of the object defined in the Ingestion API connector schema and configured for ingestion in a data stream. A job can process records for only one object.|
    |sourceName|Request body|Yes|The name of the Ingestion API connector.|
    |operation|Request body|Yes|The processing operation for the job. Valid values are _upsert_ and _delete_.|

- Response

  - : The JSON response body returns a property called `id` that corresponds to the job ID. The state is set to `Open`, which signals that the job has been created and data can be added to the job. Retain the job ID for subsequent steps. The `Location` response header contains the URI of the created job.

    ```nolang
    HTTP/1.1 201 Created
    Location: /api/v1/ingest/jobs/4d5a4477-e27f-4bc1-a219-31e79407eade
    {
      "id": "4d5a4477-e27f-4bc1-a219-31e79407eade",
      "operation": "upsert",
      "object": "my_object",
      "sourceName": "my_api_connector",
      "createdById": "005R0000000sJ1hIAE",
      "createdDate": "2021-04-05T13:35:31.000Z",
      "systemModstamp": "2021-04-05T13:35:31.000Z",
      "state": "Open",
      "contentType": "CSV",
      "apiVersion": "v1",
      "contentUrl": "api/v1/ingest/jobs/4d5a4477-e27f-4bc1-a219-31e79407eade/batches",
      "retries": 0,
      "totalProcessingTime": 0
    }
    ```

    The `Location` response header contains the URI of the created job. Other documented status codes are 400 (Bad Request), 401 (Unauthorized), 404 (Not Found), and 500 (Internal Server Error).
