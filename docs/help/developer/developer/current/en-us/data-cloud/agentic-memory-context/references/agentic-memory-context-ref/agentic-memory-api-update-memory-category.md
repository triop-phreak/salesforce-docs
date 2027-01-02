---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e8409b784206c0134aa3bee62244b537c6f345f2748a2dc7eb699ab9c669b870
title: Update Memory Category
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/agentic-memory-context/references/agentic-memory-context-ref/agentic-memory-api-update-memory-category.md
canonical_url: https://developer.salesforce.com/docs/data/agentic-memory-context/references/agentic-memory-context-api-ref/agentic-memory-api-update-memory-category.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 030c4ff919231d67888702d41cca3c15b0fbb28ee19e5d09c32d8db44a261f34
products:
  - Data 360
---
# Update Memory Category

Update a custom memory category's label and description. Use `PUT`. The endpoint doesn't support `PATCH`.

**URI:** `/services/data/v{version}/ssot/agentic/memory-category/{memoryCategoryName}`

**Format:** `application/json`

**HTTP Method:** `PUT`

**Authentication:** Bearer access token

> **Note:** You can't change `memoryCategoryName`, `lifetime`, or `decayDurationSeconds`. To change them, delete the category and create a new one.

## Path Parameters

| Parameter          | Required | Description               |
| ------------------ | -------- | ------------------------- |
| memoryCategoryName | Yes      | API name of the category. |

## Request Headers

| Header        | Required | Description          |
| ------------- | -------- | -------------------- |
| Authorization | Yes      | Bearer access token. |
| Content-Type  | Yes      | `application/json`.  |

## Request Body Schema

| Field                | Type    | Required | Description                                              |
| -------------------- | ------- | -------- | -------------------------------------------------------- |
| label                | String  | Yes      | Display label. 1–80 characters.                          |
| decayDurationSeconds | Integer | Yes      | Must equal the current value.                            |
| description          | String  | No       | New description. Omit to keep the current description.   |
| lifetime             | String  | No       | If sent, must equal the current value.                   |
| dataspaceName        | String  | No       | If sent, must equal the current value.                   |
| memoryCategoryName   | String  | No       | If sent, must match the `memoryCategoryName` in the URI. |

### Example Request

```json
{
  "label": "Open service commitments (refunds, callbacks, credits)",
  "description": "Every open promise made to the customer, with its due date",
  "lifetime": "DECAYING",
  "decayDurationSeconds": 2592000
}
```

## Response Body Schema

The response is the updated category. See [Memory Category Object](https://developer.salesforce.com/docs/data/agentic-memory-context/references/agentic-memory-context-api-ref/agentic-memory-api-memory-category-apis.md#memory-category-object).

### Example Response

**Status:** `200 OK`

```json
{
  "id": "1r8LT0000000001YAA",
  "memoryCategoryName": "ServiceCommitments",
  "label": "Open service commitments (refunds, callbacks, credits)",
  "description": "Every open promise made to the customer, with its due date",
  "dataspaceName": "default",
  "lifetime": "DECAYING",
  "decayDurationSeconds": 2592000,
  "status": "ACTIVE",
  "type": "EXTERNAL",
  "createdBy": { "name": "005LT00000ChThNYAV" },
  "createdDate": "2026-10-05T09:03:39.000Z",
  "lastModifiedBy": { "name": "005LT00000ChThNYAV" },
  "lastModifiedDate": "2026-10-06T11:20:12.000Z"
}
```

## Error Codes

| Status Code | Error Code           | Description                                                                                           |
| ----------- | -------------------- | ----------------------------------------------------------------------------------------------------- |
| 400         | `INVALID_API_INPUT`  | Missing `label` or `decayDurationSeconds`, or `memoryCategoryName` in the body doesn't match the URI. |
| 400         | `JSON_PARSER_ERROR`  | Unknown field in the request body, including `status`.                                                |
| 401         |                      | Unauthorized. Invalid or missing access token.                                                        |
| 404         | `NOT_FOUND`          | The category doesn't exist.                                                                           |
| 405         | `METHOD_NOT_ALLOWED` | The request used `PATCH`. Use `PUT`.                                                                  |
| 500         | `INTERNAL_ERROR`     | A label longer than 80 characters, or a change to `lifetime` or `decayDurationSeconds`.               |
