---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d7d0f0f0e16e2ddcf6d037656d4f0ecece7855335c445aed52e34a3144527d9f
title: Create Memory Category
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/agentic-memory-context/references/agentic-memory-context-ref/agentic-memory-api-create-memory-category.md
canonical_url: https://developer.salesforce.com/docs/data/agentic-memory-context/references/agentic-memory-context-api-ref/agentic-memory-api-create-memory-category.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2ce13e9b9bedfaeb41dc5787488499e8ceb16cddf704fe930d1603f5eebebac0
products:
  - Data 360
---
# Create Memory Category

Create a custom memory category. New categories become active after Data 360 provisions them.

**URI:** `/services/data/v{version}/ssot/agentic/memory-category`

**Format:** `application/json`

**HTTP Method:** `POST`

**Authentication:** Bearer access token

## Request Headers

| Header        | Required | Description          |
| ------------- | -------- | -------------------- |
| Authorization | Yes      | Bearer access token. |
| Content-Type  | Yes      | `application/json`.  |

## Request Body Schema

| Field                | Type    | Required | Description                                                                                                                                                                          |
| -------------------- | ------- | -------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| memoryCategoryName   | String  | Yes      | Unique API name. Contains only letters, numbers, and underscores. Must start with a letter. Can't end with an underscore, contain two consecutive underscores, or start with `sys_`. |
| label                | String  | Yes      | Display label. 1–80 characters.                                                                                                                                                      |
| decayDurationSeconds | Integer | Yes      | Decay window for memories in seconds. Must be 0 or greater. Send `0` for `DURABLE` categories.                                                                                       |
| lifetime             | String  | No       | Memory lifetime. Values: `DECAYING`, `DURABLE`. Default: `DECAYING`.                                                                                                                 |
| dataspaceName        | String  | No       | Target data space. Default: `default`.                                                                                                                                               |
| description          | String  | No       | Description of what the category holds.                                                                                                                                              |

> **Note:** You can't change `memoryCategoryName`, `lifetime`, or `decayDurationSeconds` after you create the category. Don't send `status`. The request fails with `400 JSON_PARSER_ERROR`.

### Example Request: Decaying Category

This category keeps memories for 30 days (2,592,000 seconds).

```json
{
  "memoryCategoryName": "ServiceCommitments",
  "label": "Open service commitments",
  "dataspaceName": "default",
  "description": "Callbacks, refunds, replacements and credits promised to the customer",
  "lifetime": "DECAYING",
  "decayDurationSeconds": 2592000
}
```

### Example Request: Durable Category

```json
{
  "memoryCategoryName": "AccessibilityNeeds",
  "label": "Accessibility and communication needs",
  "dataspaceName": "default",
  "description": "Standing accommodations the customer has asked for (large print, TTY, interpreter language)",
  "lifetime": "DURABLE",
  "decayDurationSeconds": 0
}
```

## Response Body Schema

The response is the created category, not wrapped in `categoriesList`. See [Memory Category Object](https://developer.salesforce.com/docs/data/agentic-memory-context/references/agentic-memory-context-api-ref/agentic-memory-api-memory-category-apis.md#memory-category-object).

### Example Response

**Status:** `201 Created`

```json
{
  "id": "1r8LT0000000001YAA",
  "memoryCategoryName": "ServiceCommitments",
  "label": "Open service commitments",
  "description": "Callbacks, refunds, replacements and credits promised to the customer",
  "dataspaceName": "default",
  "lifetime": "DECAYING",
  "decayDurationSeconds": 2592000,
  "status": "ACTIVE",
  "type": "EXTERNAL",
  "createdBy": { "name": "005LT00000ChThNYAV" },
  "createdDate": "2026-10-05T09:03:39.000Z",
  "lastModifiedBy": { "name": "005LT00000ChThNYAV" },
  "lastModifiedDate": "2026-10-05T09:03:39.000Z"
}
```

## Error Codes

| Status Code | Error Code          | Description                                                                                                                              |
| ----------- | ------------------- | ---------------------------------------------------------------------------------------------------------------------------------------- |
| 400         | `INVALID_API_INPUT` | Missing `label` or `decayDurationSeconds`, or invalid `lifetime` value.                                                                  |
| 400         | `JSON_PARSER_ERROR` | Unknown field in the request body, including `status`.                                                                                   |
| 401         |                     | Unauthorized. Invalid or missing access token.                                                                                           |
| 409         | `INVALID_API_INPUT` | A category with this `memoryCategoryName` already exists in the org.                                                                     |
| 500         | `INTERNAL_ERROR`    | Invalid characters in the name, a name that starts with `sys_`, a label longer than 80 characters, or a negative `decayDurationSeconds`. |
