---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e8863dc8fb57a9c8ee6126a45f45af9534d55c822fea8db121e91f1fe7b6647d
title: Synchronous Record Validation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-int/references/ingestionapi/c360-a-api-synchronous-record-validation.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-int/references/data-cloud-ingestionapi-ref/c360-a-api-synchronous-record-validation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b7e1e1da1199529131adc1bee08fb795aa0cf7d63db71b478ba9ed7bb6537d47
products:
  - Data 360
---
# Synchronous Record Validation

Validate the structure of records for a Data 360 object in development mode.

This endpoint synchronously validates the request payload before you ingest records. It checks whether the payload conforms to the schema for creating or fully replacing records; it does not ingest the records. For requests that fail validation, the API response provides details to help you fix the request payload.

- URI

  - : `{instance_url}`/api/v1/ingest/sources/{name}/{object-name}/actions/test

    Use the `instance_url` from the Data 360 token exchange response. See [Get Started with Ingestion API](https://developer.salesforce.com/docs/data/data-cloud-int/references/data-cloud-ingestionapi-ref/c360-a-api-get-started.md).

- Available since release

  - : Data 360 v1.0, Salesforce v51.0

- Formats

  - : JSON

- HTTP methods

  - : POST

- Authentication

  - : `Authorization: Bearer {access_token}`

- Request body

  - : Required. Use `application/json` and include a `data` array containing the records to validate.

    ```nolang
    curl --location --request POST 'https://{instance_url}/api/v1/ingest/sources/{name}/{object-name}/actions/test' \
    --header 'Authorization: Bearer {access_token}' \
    --header 'Content-Type: application/json' \
    --data-raw '{
    "data": [
    {"id": "f19cae7e-5cdb-41ce-92ba-539afea04f9d","contact_name": "Joe Smith","created_date": "2021-07-22T08:57:08.118Z","tax_exempt": false,"ship_address": "9818 Main","total": 77506,"tax_rate": 84,"modified_date": "2021-07-05T09:31:44.457Z"},{"id": "48c8b6a6-8179-4a15-ba19-ec5c8206ce28","contact_name": "Tina Smith","created_date":"2021-07-08T22:57:02.008Z","tax_exempt": false,"ship_address": "245 Main","total": 16986,"tax_rate": 61,"modified_date": "2021-07-03T06:20:52.886Z"}

    ]
    }
    '
    ```

**note:** All fields defined in the schema must be present in the request payload. This condition holds regardless of whether the Value Required is set to true or not. If there’s no data available for a certain field on a record, send in a blank value.

- Request parameters

  - :
    |Parameter|Location|Required|Description|
    |---------|--------|--------|-----------|
    |Content-Type|Header|Yes|`application/json`|
    |name|Path|Yes|Name of the Ingestion API connector.|
    |object-name|Path|Yes|Name of the object configured in the Ingestion API connector.|

- Response body

  - :

    ```nolang
    {
           "timestamp": "2021-08-20T16:34:26.047666Z",
           "error": "Bad Request",
           "message": "Bad Request: JSON is properly formatted but has a mismatch with Schema.",
           "path": "uri=/api/v1/ingest/sources/ecomm/Orders/actions/test",
           "tenantId": "{tenantId}",
           "internalErrorCode": "COMMON_ERROR_GENERIC",
           "details": {
                  "validationReport": [{
                         "record": "{\"contact_name\":\"Joe Smith\",\"total\":77506,\"tax_exempt\":false,\"id\":\"f19cae7e-5cdb-41ce-92ba-539afea04f9d\",\"created_date\":\"2021-07-22T08:57:08.118Z\",\"ship_address\":\"9818 Main\",\"modified_date\":\"2021-07-05T09:31:44.457Z\",\"tax_rate\":84}",
                         "causingExceptions": ["#/id: expected type: Number, found: String"]
                  }, {
                         "record": "{\"contact_name\":\"Tina Smith\",\"total\":16986,\"tax_exempt\":false,\"id\":\"48c8b6a6-8179-4a15-ba19-ec5c8206ce28\",\"created_date\":\"2021-07-08T22:57:02.008Z\",\"ship_address\":\"245 Main\",\"modified_date\":\"2021-07-03T06:20:52.886Z\",\"tax_rate\":61}",
                         "causingExceptions": ["#/id: expected type: Number, found: String"]
                  }]
           }
    }

    ```

    For a valid request, the endpoint returns `202 Accepted` with `{"accepted": true}`. A passing payload is validated but not persisted. If the request body fails validation, examine the `validationReport` in the response body to identify the records and reasons for failure. Other documented status codes are 204 (No Content), 400 (Bad Request), 401 (Unauthorized), 404 (Not Found), and 500 (Internal Server Error).
