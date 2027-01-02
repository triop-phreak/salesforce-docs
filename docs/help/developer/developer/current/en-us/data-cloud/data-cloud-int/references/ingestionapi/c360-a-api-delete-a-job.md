---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bfd2d246429fc3cea164cf50daab32dea3937c46cfff8feda6d9293d3cba4237
title: Delete a Job
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-int/references/ingestionapi/c360-a-api-delete-a-job.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-int/references/data-cloud-ingestionapi-ref/c360-a-api-delete-a-job.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e7d31469ecd5907e6ab5c1e5ec5bb1727a71e6e1558ef486a888d5f5aff9c824
products:
  - Data 360
---
# Delete a Job

Deletes the job for the specified job ID. The stored files are removed and the data stream load mode is patched.

- URI

  - : `{instance_url}`/api/v1/ingest/jobs/{id}

    Use the `instance_url` from the Data 360 token exchange response. See [Get Started with Ingestion API](https://developer.salesforce.com/docs/data/data-cloud-int/references/data-cloud-ingestionapi-ref/c360-a-api-get-started.md).

- Available since release

  - : Data 360 v1.0, Salesforce v51.0

- Formats

  - : JSON

- HTTP methods

  - : DELETE

- Authentication

  - : `Authorization: Bearer {access_token}`

- Request body

  - : None required.

- Request parameters

  - :
    |Parameter|Location|Required|Description|
    |---------|--------|--------|-----------|
    |id|Path|Yes|The job ID returned in the response body from the [Create a Job](https://developer.salesforce.com/docs/data/data-cloud-int/references/data-cloud-ingestionapi-ref/c360-a-api-create-a-job.md) request.|

- Response body

  - : Returns a status code of 204 (No Content), which indicates that the job was successfully deleted.

## Example

```nolang
curl --location --request DELETE \
'https://{instance_url}/api/v1/ingest/jobs/{id}' \
--header 'Authorization: Bearer {access_token}'

HTTP/1.1 204 No Content
```

Other documented status codes are 400 (Bad Request), 401 (Unauthorized), 404 (Not Found), and 500 (Internal Server Error).

## Usage Notes

When a job is deleted, job data stored by Salesforce is also deleted and job metadata information is removed. You can no longer discover the job in [Get Job Info](https://developer.salesforce.com/docs/data/data-cloud-int/references/data-cloud-ingestionapi-ref/c360-a-api-get-job-info.md) or [Get All Jobs](https://developer.salesforce.com/docs/data/data-cloud-int/references/data-cloud-ingestionapi-ref/c360-a-api-get-all-jobs.md).
