---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 417b7b36d79164f4954bf97a3b858ad88de2b7d07f3530bba7d3acb81b7ba875
title: Streaming Ingestion Walkthrough
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-int/references/ingestionapi/c360-a-api-streaming-insert-example.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-int/references/data-cloud-ingestionapi-ref/c360-a-api-streaming-insert-example.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c0d973c00ba29b86b1e49a678b9f5430749bfeb7a2501af461c5bb8ce35ab87b
products:
  - Data 360
---
# Streaming Ingestion Walkthrough

Use this walkthrough to understand the steps for loading records using streaming ingestion.

Complete these prerequisites before you start using the Ingestion API:

- Set up an [Ingestion API Connector](https://help.salesforce.com/s/articleView?id=c360_a_connect_an_ingestion_source.htm&type=5) to define the endpoints and object payload to ingest data.
- Download the object endpoints from the configured Ingestion API connector. For streaming calls, the connector name is the `name` path parameter and the configured object name is the `object-name` path parameter.
- To configure ingestion jobs and expose the API for external consumption create an [Ingestion API Data Stream](https://help.salesforce.com/s/articleView?id=c360_a_create_ingestion_data_stream.htm&type=5).

1.  Create a collection of JSON objects that matches the schema of the source objects you defined in your Ingestion API data stream. Wrap the collection in a data envelope and save it as orders.json. The payload must be less than 200 KB.

    ```nolang
    {
           "data": [{
           "id": 1,
           "contact_name": "Joe Smith",
           "created_date": "2021-07-22T08:57:08.118Z",
           "tax_exempt": false,
           "ship_address": "9818 Main",
           "total": 77506,
           "tax_rate": 84,
           "modified_date": "2021-07-05T09:31:44.457Z"
           },
           {
           "id": 2,
           "contact_name": "Tina Smith",
           "created_date": "2021-07-08T22:57:02.008Z",
           "tax_exempt": false,
           "ship_address": "245 Main",
           "total": 16986,
           "tax_rate": 61,
           "modified_date": "2021-07-03T06:20:52.886Z"
           }
    ]
    }

    ```

2.  Request a Data 360 access token. For more information, refer to [Authentication](https://developer.salesforce.com/docs/data/data-cloud-int/references/data-cloud-ingestionapi-ref/c360-a-api-get-started.md). The _access_token_ property in the token exchange response contains the bearer token to use for the authorization header. The _instance_url_ is the Data 360 instance where the Ingestion API is hosted.

3.  Use [Synchronous Record Validation](https://developer.salesforce.com/docs/data/data-cloud-int/references/data-cloud-ingestionapi-ref/c360-a-api-synchronous-record-validation.md) to check that your request payload conforms to the configured object schema. The endpoint validates the payload but doesn’t ingest the records. If validation fails, use the response report to identify and fix the errors, then resubmit until the endpoint returns `202 Accepted`.

    Here's a sample request.

    ```nolang
    curl --location --request POST 'https://{instance_url}/api/v1/ingest/sources/ecomm/Order/actions/test' \
    --header 'Authorization: Bearer {access_token}' \
    --header 'Content-Type: application/json' \
    --data @orders.json

    ```

    `ecomm` is the name of the Ingestion API connector and `Order` is the object configured in the Ingestion API connector for payload.

4.  After you’re confident that the integration is properly configured, upload your JSON data via the Ingestion API. You must receive a 202 Accepted response indicating your data has been accepted for processing.

    ```nolang
    curl --location --request POST 'https://{instance_url}/api/v1/ingest/sources/ecomm/Order' \
    --header 'Authorization: Bearer {access_token}' \
    --header 'Content-Type: application/json' \
    --data @orders.json

    ```
