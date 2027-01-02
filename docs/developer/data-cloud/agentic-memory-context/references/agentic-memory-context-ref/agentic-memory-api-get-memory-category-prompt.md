---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 80dfddda4e78200c0dc266dec4e54d75c407a32b26772ed0429ae9148504e8f6
title: Get Memory Category Prompt
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/agentic-memory-context/references/agentic-memory-context-ref/agentic-memory-api-get-memory-category-prompt.md
canonical_url: https://developer.salesforce.com/docs/data/agentic-memory-context/references/agentic-memory-context-api-ref/agentic-memory-api-get-memory-category-prompt.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 16b22177ebde6d2642285e3ff8992126a7c4d5d2ffdc2fa88a77ed4d8dad88e5
products:
  - Data 360
---
# Get Memory Category Prompt

Retrieve a custom memory category prompt by its record ID.

**URI:** `/services/data/v{version}/ssot/agentic/memory-category/prompts/{promptId}`

**HTTP Method:** `GET`

**Authentication:** Bearer access token

## Path Parameters

| Parameter | Required | Description                                     |
| --------- | -------- | ----------------------------------------------- |
| promptId  | Yes      | Prompt record ID, such as `1saxx000000006TAAQ`. |

## Request Headers

| Header        | Required | Description          |
| ------------- | -------- | -------------------- |
| Authorization | Yes      | Bearer access token. |

## Response Body Schema

The response is the requested prompt. See [Prompt Object](https://developer.salesforce.com/docs/data/agentic-memory-context/references/agentic-memory-context-api-ref/agentic-memory-api-memory-category-prompt-apis.md#prompt-object).

### Example Response

**Status:** `200 OK`

```json
{
  "id": "1saxx000000006TAAQ",
  "name": "ServiceCommitmentExtractor",
  "label": "ServiceCommitmentExtractor",
  "promptContent": "From the conversation, extract every commitment the agent or company made to the customer ...",
  "isActive": true,
  "memoryCategory": {
    "id": "1r5LT000000F8enYAC",
    "name": "ServiceCommitments",
    "label": "Open service commitments"
  },
  "promptDef": { "id": "1seLT00000008s1YAA" },
  "createdBy": { "name": "005LT00000ChThNYAV" },
  "createdDate": "2026-10-05T09:05:39.000Z",
  "lastModifiedBy": { "name": "005LT00000ChThNYAV" },
  "lastModifiedDate": "2026-10-05T09:05:41.000Z"
}
```

## Error Codes

| Status Code | Description                                    |
| ----------- | ---------------------------------------------- |
| 401         | Unauthorized. Invalid or missing access token. |
| 404         | Not Found. The prompt doesn't exist.           |
| 500         | Internal Server Error.                         |
