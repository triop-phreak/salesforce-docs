---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fe0b32a24c6fbf73c25a6f3167c366ecb4c295911f27a982402226310581180d
title: Update Memory Category Prompt
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/agentic-memory-context/references/agentic-memory-context-ref/agentic-memory-api-update-memory-category-prompt.md
canonical_url: https://developer.salesforce.com/docs/data/agentic-memory-context/references/agentic-memory-context-api-ref/agentic-memory-api-update-memory-category-prompt.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 782d16e923a160c3a8ee3ffdf8902e4d7855f7e60144bf2aed0ab1c11a625634
products:
  - Data 360
---
# Update Memory Category Prompt

Update a custom memory category prompt, associate it with a category, or activate it. Send only the fields that you want to change. To start curation into a category, set `memoryCategory` to the category and `isActive` to `true`.

**URI:** `/services/data/v{version}/ssot/agentic/memory-category/prompts/{promptId}`

**Format:** `application/json`

**HTTP Method:** `PATCH`

**Authentication:** Bearer access token

## Path Parameters

| Parameter | Required | Description       |
| --------- | -------- | ----------------- |
| promptId  | Yes      | Prompt record ID. |

## Request Headers

| Header        | Required | Description          |
| ------------- | -------- | -------------------- |
| Authorization | Yes      | Bearer access token. |
| Content-Type  | Yes      | `application/json`.  |

## Request Body Schema

| Field          | Type    | Required | Description                                                                         |
| -------------- | ------- | -------- | ----------------------------------------------------------------------------------- |
| promptContent  | String  | No       | Curation instructions for the extraction pipeline.                                  |
| memoryCategory | Object  | No       | Category to associate with the prompt. Shape: `{ "name": "<memoryCategoryName>" }`. |
| isActive       | Boolean | No       | Whether the extraction pipeline uses the prompt. Set to `false` to pause curation.  |

### Example Request: Associate and Activate a Prompt

```json
{
  "memoryCategory": { "name": "ServiceCommitments" },
  "isActive": true
}
```

### Example Request: Update Content and Associate a Prompt

```json
{
  "promptContent": "From the conversation, extract every commitment the agent or company made to the customer (callbacks, refunds, replacements, escalations, credits), each with its promised resolution date and open/fulfilled status.",
  "memoryCategory": { "name": "ServiceCommitments" },
  "isActive": true
}
```

## Response Body Schema

The response is the updated prompt. See [Prompt Object](https://developer.salesforce.com/docs/data/agentic-memory-context/references/agentic-memory-context-api-ref/agentic-memory-api-memory-category-prompt-apis.md#prompt-object).

**Status:** `200 OK`

## Error Codes

| Status Code | Description                                      |
| ----------- | ------------------------------------------------ |
| 400         | Bad Request. Invalid request format.             |
| 401         | Unauthorized. Invalid or missing access token.   |
| 404         | Not Found. The prompt or category doesn't exist. |
| 500         | Internal Server Error.                           |
