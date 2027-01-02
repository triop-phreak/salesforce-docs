---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fccd65cc816af4a0fe15c2e26784b38a32229c1753315280e29d8d93f2119ecf
title: Delete Records
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-int/references/ingestionapi/c360-a-api-delete-records.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-int/references/data-cloud-ingestionapi-ref/c360-a-api-delete-records.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 81ea50df2a75368c861ca524e7f99e93113d2f411a3a27c2f5799feea32284c3
products:
  - Data 360
---
# Delete Records

Delete records from a Data 360 object by specifying their primary key values.

**note:** You can delete up to 200 records using the delete operation. To delete more than 200 records in a request, use bulk ingestion operations. For more information, see [Delete operation in an Upload Job](https://developer.salesforce.com/docs/data/data-cloud-int/references/data-cloud-ingestionapi-ref/c360-a-api-upload-job-data.md).
If you configured the data stream to have a Record Modified Field, the record is deleted only if the value of that field is earlier than the current timestamp.

- URI

  - : `{instance_url}`/api/v1/ingest/sources/{name}/{object-name}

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

  - : Optional. To provide record IDs in the request body, use `application/json` and include an `ids` array. You can also provide IDs with the `ids` query parameter.

    ```nolang
    curl --location --request DELETE 'https://{instance_url}/api/v1/ingest/sources/{name}/{object-name}?ids=001xx000003DGb2AAG,003xx000004TmiQAAS' \
    --header 'Authorization: Bearer {access_token}'
    ```

    Alternatively, provide the IDs in the request body.

    ```nolang
    curl --location --request DELETE 'https://{instance_url}/api/v1/ingest/sources/{name}/{object-name}' \
    --header 'Authorization: Bearer {access_token}' \
    --header 'Content-Type: application/json' \
    --data-raw '{"ids": ["001xx000003DGb2AAG", "003xx000004TmiQAAS"]}'
    ```

- Request parameters

  - :

    | Parameter   | Location     | Required                 | Description                                                                                                                             |
    | ----------- | ------------ | ------------------------ | --------------------------------------------------------------------------------------------------------------------------------------- |
    | name        | Path         | Yes                      | Name of the Ingestion API connector.                                                                                                     |
    | object-name | Path         | Yes                      | Name of the object configured in the Ingestion API connector.                                                                             |
    | ids         | Query        | No                       | The primary keys of the object to delete. Provide a comma-separated list.                                                               |
    | Content-Type| Header       | If body is used          | `application/json`                                                                                                                       |
    | ids         | Request body | Required if body is used | The primary keys of the object to delete. Provide them as an array of strings, for example `{"ids": ["001xx000003DGb2AAG"]}`.          |

- Response body

  - :

    ```nolang
    {
    "accepted": true
    }

    ```

    Returns a status code of 202 (Accepted), which indicates that the request is accepted and it gets processed asynchronously.

    Other documented status codes are 400 (Bad Request), 401 (Unauthorized), 404 (Not Found), and 500 (Internal Server Error).
