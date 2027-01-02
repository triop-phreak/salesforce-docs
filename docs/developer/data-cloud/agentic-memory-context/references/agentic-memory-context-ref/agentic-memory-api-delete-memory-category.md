---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f9e3f47636de8613284637843ab26e245ba3df8f292d984e016847dd5f185726
title: Delete Memory Category
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/agentic-memory-context/references/agentic-memory-context-ref/agentic-memory-api-delete-memory-category.md
canonical_url: https://developer.salesforce.com/docs/data/agentic-memory-context/references/agentic-memory-context-api-ref/agentic-memory-api-delete-memory-category.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 19fe1ac8d16009c7ca87dff4f3b0f77ece059c39c4627712300c81427b7e975c
products:
  - Data 360
---
# Delete Memory Category

Delete a custom memory category. Before you delete a category, delete the prompt that's associated with it.

**URI:** `/services/data/v{version}/ssot/agentic/memory-category/{memoryCategoryName}`

**HTTP Method:** `DELETE`

**Authentication:** Bearer access token

> **Note:** You can't delete a category that a prompt still references. See [Delete Memory Category Prompt](https://developer.salesforce.com/docs/data/agentic-memory-context/references/agentic-memory-context-api-ref/agentic-memory-api-delete-memory-category-prompt.md).

## Path Parameters

| Parameter          | Required | Description               |
| ------------------ | -------- | ------------------------- |
| memoryCategoryName | Yes      | API name of the category. |

## Request Headers

| Header        | Required | Description          |
| ------------- | -------- | -------------------- |
| Authorization | Yes      | Bearer access token. |

## Request Body

No request body required.

## Response

**Status:** `204 No Content`

## Error Codes

| Status Code | Error Code       | Description                                    |
| ----------- | ---------------- | ---------------------------------------------- |
| 401         |                  | Unauthorized. Invalid or missing access token. |
| 404         | `NOT_FOUND`      | The category doesn't exist.                    |
| 500         | `INTERNAL_ERROR` | A prompt still references the category.        |
