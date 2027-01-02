---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5ff30594fd694d0ac70c93a915239e79c73e0387272f24d7ec05d6bfa20e3daf
title: List Memory Categories
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/agentic-memory-context/references/agentic-memory-context-ref/agentic-memory-api-list-memory-categories.md
canonical_url: https://developer.salesforce.com/docs/data/agentic-memory-context/references/agentic-memory-context-api-ref/agentic-memory-api-list-memory-categories.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ad175722b94fc6230b497502482c46eb7ff78e7c4749ad861afdb9a3d0cbc2dc
products:
  - Data 360
---
# List Memory Categories

Retrieve the custom memory categories in your org. Results are paginated.

**URI:** `/services/data/v{version}/ssot/agentic/memory-category`

**HTTP Method:** `GET`

**Authentication:** Bearer access token

## Query Parameters

| Parameter | Type    | Required | Description                      |
| --------- | ------- | -------- | -------------------------------- |
| limit     | Integer | No       | Page size. Default: `20`.        |
| offset    | Integer | No       | Zero-based offset. Default: `0`. |

## Request Headers

| Header        | Required | Description          |
| ------------- | -------- | -------------------- |
| Authorization | Yes      | Bearer access token. |

## Response Body Schema

| Field          | Type    | Description                                                                                                         |
| -------------- | ------- | ------------------------------------------------------------------------------------------------------------------- |
| categoriesList | Array   | Memory categories. See [Memory Category Object](https://developer.salesforce.com/docs/data/agentic-memory-context/references/agentic-memory-context-api-ref/agentic-memory-api-memory-category-apis.md#memory-category-object). |
| limit          | Integer | Page size used for the request.                                                                                     |
| offset         | Integer | Offset used for the request.                                                                                        |
| totalSize      | Integer | Number of records in the returned page.                                                                             |

### Example Response

**Status:** `200 OK`

```json
{
  "categoriesList": [
    {
      "id": "1r8LT0000000001YAA",
      "memoryCategoryName": "ServiceCommitments",
      "label": "Open service commitments",
      "description": "Callbacks, refunds, replacements and credits promised to the customer",
      "lifetime": "DECAYING",
      "decayDurationSeconds": 2592000,
      "status": "ACTIVE",
      "type": "EXTERNAL",
      "createdBy": { "name": "005LT00000ChThNYAV" },
      "createdDate": "2026-10-05T09:03:39.000Z",
      "lastModifiedBy": { "name": "005LT00000ChThNYAV" },
      "lastModifiedDate": "2026-10-05T09:03:39.000Z"
    }
  ],
  "limit": 20,
  "offset": 0,
  "totalSize": 1
}
```

## Error Codes

| Status Code | Description                                    |
| ----------- | ---------------------------------------------- |
| 401         | Unauthorized. Invalid or missing access token. |
| 500         | Internal Server Error.                         |
