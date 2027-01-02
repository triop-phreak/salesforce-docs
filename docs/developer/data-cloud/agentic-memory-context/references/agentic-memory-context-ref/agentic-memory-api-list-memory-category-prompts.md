---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 128f0437cb1d085fe19b758ce2ed61f912c405b4a326649cc248520f3e5b628c
title: List Memory Category Prompts
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/agentic-memory-context/references/agentic-memory-context-ref/agentic-memory-api-list-memory-category-prompts.md
canonical_url: https://developer.salesforce.com/docs/data/agentic-memory-context/references/agentic-memory-context-api-ref/agentic-memory-api-list-memory-category-prompts.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 244d5baf59c6dc6f0bf5d329ef1d332c4d2ad5772c2e107f8fa3c5c1d772ab97
products:
  - Data 360
---
# List Memory Category Prompts

Retrieve all custom memory category prompts in your org.

**URI:** `/services/data/v{version}/ssot/agentic/memory-category/prompts`

**HTTP Method:** `GET`

**Authentication:** Bearer access token

## Request Headers

| Header        | Required | Description          |
| ------------- | -------- | -------------------- |
| Authorization | Yes      | Bearer access token. |

## Response Body Schema

| Field     | Type    | Description                                                                                    |
| --------- | ------- | ---------------------------------------------------------------------------------------------- |
| prompts   | Array   | Prompts. See [Prompt Object](https://developer.salesforce.com/docs/data/agentic-memory-context/references/agentic-memory-context-api-ref/agentic-memory-api-memory-category-prompt-apis.md#prompt-object). |
| totalSize | Integer | Number of prompts returned.                                                                    |

### Example Response

**Status:** `200 OK`

```json
{
  "prompts": [
    {
      "id": "1saLT00000018BdYAI",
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
  ],
  "totalSize": 1
}
```

## Error Codes

| Status Code | Description                                    |
| ----------- | ---------------------------------------------- |
| 401         | Unauthorized. Invalid or missing access token. |
| 500         | Internal Server Error.                         |
