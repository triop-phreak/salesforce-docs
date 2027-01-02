---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: df232df5846356665e23d47d79f12574d10f09b9e4eb96760bc2d37ddd2435c7
title: Get Memory Category
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/agentic-memory-context/references/agentic-memory-context-ref/agentic-memory-api-get-memory-category.md
canonical_url: https://developer.salesforce.com/docs/data/agentic-memory-context/references/agentic-memory-context-api-ref/agentic-memory-api-get-memory-category.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 80bc0f2a63bff648e6df40030c368866b136f84f36ae093bb37e21737b3e9356
products:
  - Data 360
---
# Get Memory Category

Retrieve a custom memory category by its API name.

**URI:** `/services/data/v{version}/ssot/agentic/memory-category/{memoryCategoryName}`

**HTTP Method:** `GET`

**Authentication:** Bearer access token

## Path Parameters

| Parameter          | Required | Description                                                                                  |
| ------------------ | -------- | -------------------------------------------------------------------------------------------- |
| memoryCategoryName | Yes      | API name of the category, such as `ServiceCommitments`. Passing the record ID returns `404`. |

## Request Headers

| Header        | Required | Description          |
| ------------- | -------- | -------------------- |
| Authorization | Yes      | Bearer access token. |

## Response Body Schema

The response uses the same envelope as [List Memory Categories](https://developer.salesforce.com/docs/data/agentic-memory-context/references/agentic-memory-context-api-ref/agentic-memory-api-list-memory-categories.md), with a single entry in `categoriesList`.

| Field          | Type    | Description                                                                                                              |
| -------------- | ------- | ------------------------------------------------------------------------------------------------------------------------ |
| categoriesList | Array   | The requested category. See [Memory Category Object](https://developer.salesforce.com/docs/data/agentic-memory-context/references/agentic-memory-context-api-ref/agentic-memory-api-memory-category-apis.md#memory-category-object). |
| limit          | Integer | Value: `1`.                                                                                                              |
| offset         | Integer | Value: `0`.                                                                                                              |
| totalSize      | Integer | Value: `1`.                                                                                                              |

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
  "limit": 1,
  "offset": 0,
  "totalSize": 1
}
```

## Error Codes

| Status Code | Description                                                                                    |
| ----------- | ---------------------------------------------------------------------------------------------- |
| 401         | Unauthorized. Invalid or missing access token.                                                 |
| 404         | Not Found. The category doesn't exist. Also returned for `sys_` categories and for record IDs. |
| 500         | Internal Server Error.                                                                         |
