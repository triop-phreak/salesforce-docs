---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e7bbc9c89df73741297afd4fc277454cf1bd45ed4b3546f7f418d99e17d4ae36
title: Upsert Records
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-int/references/ingestionapi/c360-a-api-insert-records.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-int/references/data-cloud-ingestionapi-ref/c360-a-api-insert-records.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 74a9612542f917fab7654c76947acd1280964e0075548e64ed19effee2fbe853
products:
  - Data 360
---
# Upsert Records

Load new records and update existing records in a Data 360 object.

- URI

  - : `{instance_url}`/api/v1/ingest/sources/{name}/{object-name}

    Use the `instance_url` from the Data 360 token exchange response. See [Get Started with Ingestion API](https://developer.salesforce.com/docs/data/data-cloud-int/references/data-cloud-ingestionapi-ref/c360-a-api-get-started.md).

- Available since release

  - : Data 360 v1.0, Salesforce v51.0

- Formats

  - : JSON

- HTTP methods

  - : POST

- Authentication

  - : `Authorization: Bearer {access_token}`

**Request body**

The request body is required and must use `application/json`. It must contain a `data` array. Each item in the array must contain fields defined for the object in the Ingestion API connector schema.

**note:** You can perform partial updates on records. To update a previously ingested record using streaming Ingestion API, include the record’s Primary Key in your request, provide a value for the Record Modified field, and specify the fields that need updating. Data 360 updates only the fields included in the payload and leaves the other fields unchanged as long as the value of the Record Modified field is more recent than the current value.
To enable Partial Record Updates for a data stream, select Partial from the Refresh Mode menu available when creating a Data Stream of type Profile or Other.

```nolang
curl --location --request POST
'https://{instance_url}/api/v1/ingest/sources/ntotest/exercises_734a9fa2' \
--header 'Authorization: Bearer {access_token}' \
--header 'Content-Type: application/json' \
--data-raw '{
"data": [
{"maid":1,"first_name":"Rachel","last_name":"Rodriquez","email":"rachel@nto.com","gender":"Female","city":"New York City","state":"NY","created":"2020-04-27T02:48:33Z"}
]
}
'
```

- Request parameters

  - :
    |Parameter|Location|Required|Description|
    |---------|---------|--------|-----------|
    |Content-Type|Header|Yes|`application/json`|
    |name|Path|Yes|Name of the Ingestion API connector.|
    |object-name|Path|Yes|Name of the object configured in the Ingestion API connector.|

- Response body

  - :

    ```nolang
    {
    "accepted": true
    }

    ```

    Returns a status code of 202 (Accepted), which indicates that the request is accepted and gets processed asynchronously.

    Other documented status codes are 204 (No Content), 400 (Bad Request), 401 (Unauthorized), 404 (Not Found), and 500 (Internal Server Error).

**note:** For more information on status codes, refer to **Status Codes and Error Responses** section in [Get Started with Ingestion API](https://developer.salesforce.com/docs/data/data-cloud-int/references/data-cloud-ingestionapi-ref/c360-a-api-get-started.md).
