---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fd23bc29260b34bf6320db5e42fb89739ca32858f30c228edf8b02f9666976cc
title: Get Job Info
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-int/references/ingestionapi/c360-a-api-get-job-info.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-int/references/data-cloud-ingestionapi-ref/c360-a-api-get-job-info.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4d18c4d3aa7870fd01177e8a51b1ae7e59c31cd6c69cead619509f9e0186ffb8
products:
  - Data 360
---
# Get Job Info

Retrieves detailed information about the specified job.

- URI

  - : `{instance_url}`/api/v1/ingest/jobs/{id}

    Use the `instance_url` from the Data 360 token exchange response. See [Get Started with Ingestion API](https://developer.salesforce.com/docs/data/data-cloud-int/references/data-cloud-ingestionapi-ref/c360-a-api-get-started.md).

- Available since release

  - : Data 360 v1.0, Salesforce v51.0

- Formats

  - : JSON

- HTTP methods

  - : GET

- Authentication

  - : `Authorization: Bearer {access_token}`

- Request body

  - :

    ```nolang
    curl --location --request GET \
    'https://{instance_url}/api/v1/ingest/jobs/4d5a4477-e27f-4bc1-a219-31e79407eade' \
    --header 'Authorization: Bearer {access_token}'
    ```

- Request parameters

  - :
    |Parameter|Location|Required|Description|
    |---------|--------|--------|-----------|
    |id|Path|Yes|The job ID returned in the response body from the [Create a Job](https://developer.salesforce.com/docs/data/data-cloud-int/references/data-cloud-ingestionapi-ref/c360-a-api-create-a-job.md) request.|

- Response body

  - :

    ```nolang
    HTTP/1.1 200 OK
    {
      "id": "4d5a4477-e27f-4bc1-a219-31e79407eade",
      "operation": "upsert",
      "object": "runners__c",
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
    }
    ```

    Other documented status codes are 401 (Unauthorized), 404 (Not Found), and 500 (Internal Server Error).
