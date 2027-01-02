---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bcaabf159cbfd0ba7473a0da498f43dfaca5c8109b1e928b831cb7d86c9c4d3e
title: Delete Memory Category Prompt
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/agentic-memory-context/references/agentic-memory-context-ref/agentic-memory-api-delete-memory-category-prompt.md
canonical_url: https://developer.salesforce.com/docs/data/agentic-memory-context/references/agentic-memory-context-api-ref/agentic-memory-api-delete-memory-category-prompt.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 67f62e873cf7efd60e6139d2ff8b7d8b006e82d59c531a60e6d133d3e3048aab
products:
  - Data 360
---
# Delete Memory Category Prompt

Delete a custom memory category prompt. Delete a category's prompt before you delete the category.

**URI:** `/services/data/v{version}/ssot/agentic/memory-category/prompts/{promptId}`

**HTTP Method:** `DELETE`

**Authentication:** Bearer access token

> **Note:** To pause curation without deleting the prompt, set `isActive` to `false` with [Update Memory Category Prompt](https://developer.salesforce.com/docs/data/agentic-memory-context/references/agentic-memory-context-api-ref/agentic-memory-api-update-memory-category-prompt.md).

## Path Parameters

| Parameter | Required | Description       |
| --------- | -------- | ----------------- |
| promptId  | Yes      | Prompt record ID. |

## Request Headers

| Header        | Required | Description          |
| ------------- | -------- | -------------------- |
| Authorization | Yes      | Bearer access token. |

## Request Body

No request body required.

## Response

**Status:** `200 OK`

## Error Codes

| Status Code | Description                                    |
| ----------- | ---------------------------------------------- |
| 401         | Unauthorized. Invalid or missing access token. |
| 404         | Not Found. The prompt doesn't exist.           |
| 500         | Internal Server Error.                         |
