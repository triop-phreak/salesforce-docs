---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: de3266152fff15a4a458c41396c3fb99b921856008dbc06143c3c73ed5d8eff5
title: Upload Job Data
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-int/references/ingestionapi/c360-a-api-upload-job-data.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-int/references/data-cloud-ingestionapi-ref/c360-a-api-upload-job-data.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5dc0e598624c7a0fe2bf92087ec157d48a0a7fecc20ae71259628806aac15bb8
products:
  - Data 360
---
# Upload Job Data

Uploads CSV data for the job to process. After all of the data has been uploaded, close the job to indicate the data is ready to be processed.

- URI

  - : `{instance_url}`/api/v1/ingest/jobs/{id}/batches

    Use the `instance_url` from the Data 360 token exchange response. See [Get Started with Ingestion API](https://developer.salesforce.com/docs/data/data-cloud-int/references/data-cloud-ingestionapi-ref/c360-a-api-get-started.md).

- Available since release

  - : Data 360 v1.0, Salesforce v51.0

- Formats

  - : CSV

- HTTP methods

  - : PUT

- Authentication

  - : `Authorization: Bearer {access_token}`

- Request body

  - : Required. Include the CSV file with record data as binary data using the `text/csv` media type.

    ```nolang
    curl --location --request PUT \
    'https://{instance_url}/api/v1/ingest/jobs/{id}/batches' \
    --header 'Content-Type: text/csv' \
    --header 'Authorization: Bearer {access_token}' \
    --data-binary @type_name-1.csv

    HTTP/1.1 202 Accepted
    ```

- Request parameters

  - :
    |Parameter|Location|Required|Description|
    |---------|--------|--------|-----------|
    |Content-Type|Header|Yes|`text/csv`|
    |id|Path|Yes|The job ID returned in the response body from the [Create a Job](https://developer.salesforce.com/docs/data/data-cloud-int/references/data-cloud-ingestionapi-ref/c360-a-api-create-a-job.md) request.|

- Response body

  - : A `202 Accepted` response indicates that the job data was accepted. The response body is:

    ```json
    {
      "accepted": true
    }
    ```

    Other documented status codes are 204 (No Content), 400 (Bad Request), 401 (Unauthorized), 404 (Not Found), and 500 (Internal Server Error).

## CSV File Layouts for Each Operation

**For Upserts**: Create a CSV file that has a header row matching the fields in the data stream you defined.

**For Deletes**: Create a CSV file without headers. Each row corresponds to raw data and can contain up to two columns. In the first column, provide the primary key value for each record to delete. A second column is required for profile-type data or another category where a record-version column is configured for the data stream. In that case, the second column must contain a datetime value later than the original record so that the deletion request supersedes the original upsert request.

## Profile or Other Category Example

```nolang
"f3f7b60d-d8c3-423b-8ee2-4b4d79cfb449","2023-10-26T02:51:28.939Z"
"375907b0-d381-435a-9995-82c6ae995348","2023-10-26T02:51:28.939Z"
"77d07844-eacb-4c81-a5c5-76e35e10e447","2023-10-26T02:51:28.939Z"
"05be4dc0-acc0-4721-93e6-ffa933db6458","2023-10-26T02:51:28.939Z"
"39cd5169-c12c-458f-8e08-dd51c6b06d4e","2023-10-26T02:51:28.939Z"
```

## Engagement Category Example

```nolang
"0cbd70f6-3abb-45b0-af78-0535c3849049"
"1b9c134b-7525-4554-bac4-ca660f647458"
"402a1fa1-00fa-40ee-afeb-7a6f9241d518"
"37813397-0427-4f24-b473-10bf22bd0f6e"
"9d20dcd5-a073-42e0-bf85-c30a7d36d1de"
"c1a0014b-6d90-4e16-ada6-aace2d797d2b"
"ede4ef8e-acb6-4b08-90ca-93f318fddef7"
"b5167c8a-bf4f-452d-884f-a8e85e7b59f8"
"4eb81189-86be-4336-8773-207a9f8827ef"
```
