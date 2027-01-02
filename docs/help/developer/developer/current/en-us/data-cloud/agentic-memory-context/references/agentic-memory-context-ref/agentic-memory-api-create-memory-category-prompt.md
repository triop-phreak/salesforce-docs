---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ba6582b3626a36f773302a5d34cc6d11729e539b1babea70ce48175a102869bd
title: Create Memory Category Prompt
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/agentic-memory-context/references/agentic-memory-context-ref/agentic-memory-api-create-memory-category-prompt.md
canonical_url: https://developer.salesforce.com/docs/data/agentic-memory-context/references/agentic-memory-context-api-ref/agentic-memory-api-create-memory-category-prompt.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ac290999520aa3f15afa63d612500b877b8ef089194ed0ceab1d441d2709890f
products:
  - Data 360
---
# Create Memory Category Prompt

Create a curation prompt for a custom memory category. New prompts are inactive and aren't associated with a category. To start curation, associate the prompt with a category and activate it with [Update Memory Category Prompt](https://developer.salesforce.com/docs/data/agentic-memory-context/references/agentic-memory-context-api-ref/agentic-memory-api-update-memory-category-prompt.md).

**URI:** `/services/data/v{version}/ssot/agentic/memory-category/prompts`

**Format:** `application/json`

**HTTP Method:** `POST`

**Authentication:** Bearer access token

## Request Headers

| Header        | Required | Description          |
| ------------- | -------- | -------------------- |
| Authorization | Yes      | Bearer access token. |
| Content-Type  | Yes      | `application/json`.  |

## Request Body Schema

| Field         | Type   | Required | Description                                                                       |
| ------------- | ------ | -------- | --------------------------------------------------------------------------------- |
| label         | String | Yes      | Prompt label. Can't contain spaces. Data 360 derives the API name from the label. |
| dataspaceName | String | Yes      | Target data space, such as `default`.                                             |
| promptContent | String | Yes      | Curation instructions for the extraction pipeline.                                |

### Example Request

```json
{
  "label": "Service_Commitment_Extractor",
  "dataspaceName": "default",
  "promptContent": "From the conversation, extract every commitment the agent or company made to the customer: callbacks, refunds, replacements, escalations, or credits. For each, capture (1) what was promised, (2) the promised resolution date or timeframe, and (3) whether it is still open or was fulfilled in this conversation. Record each as an OPEN commitment until it is confirmed done. Ignore general product opinions and small talk."
}
```

## Response Body Schema

The response is the created prompt, with `isActive` set to `false`. See [Prompt Object](https://developer.salesforce.com/docs/data/agentic-memory-context/references/agentic-memory-context-api-ref/agentic-memory-api-memory-category-prompt-apis.md#prompt-object).

**Status:** `200 OK`

## Error Codes

| Status Code | Description                                                     |
| ----------- | --------------------------------------------------------------- |
| 400         | Bad Request. Invalid request format or missing required fields. |
| 401         | Unauthorized. Invalid or missing access token.                  |
| 500         | Internal Server Error.                                          |
